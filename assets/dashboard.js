/* Citi Homes dashboard — scoped presentation, existing permissions and live records. */
(() => {
  'use strict';
  const esc = v => String(v ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const today = () => new Intl.DateTimeFormat('en-CA',{timeZone:'Asia/Dubai',year:'numeric',month:'2-digit',day:'2-digit'}).format(new Date());
  let month = today().slice(0,7), payload = {}, generation = 0;
  const monthName = m => new Date(m+'-02T12:00:00Z').toLocaleDateString('en-GB',{month:'long',year:'numeric',timeZone:'Asia/Dubai'});
  const previous = m => {const d=new Date(m+'-02T12:00:00Z'); d.setUTCMonth(d.getUTCMonth()-1); return d.toISOString().slice(0,7);};
  const iso = v => /^\d{4}-\d{2}-\d{2}$/.test(String(v||'')) ? String(v) : '';
  const norm = v => String(v||'').trim().toLowerCase().replace(/\s+/g,' ');
  const factory = e => /factory|team member/i.test(e.employee_category||'');
  const permitted = table => Boolean(state.session && canViewTable(table));
  const visible = (t,rows) => (rows||[]).filter(r=>rowVisibleByHierarchy(t,r));
  const pageAllowed = key => {const p=pages.find(p=>p.key===key);return p&&canViewPage(p);};
  const icons = {
    dashboard:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    employees:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M21 21v-3a6 6 0 0 0-4-5"/>',
    attendance:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    leave_management:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5 3 3 5-5"/>',
    documents:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
    payroll:'<rect x="3" y="5" width="18" height="15" rx="3"/><path d="M3 10h18m-5 5h2m-11 0h4"/>',
    tasks:'<rect x="4" y="4" width="16" height="17" rx="3"/><path d="M8 3v3m8-3v3M8 12l2 2 5-5m-7 9h8"/>',
    access_control:'<path d="m12 3 8 3v6c0 5-8 9-8 9s-8-4-8-9V6zM9 12l2 2 4-4"/>',
    plus:'<path d="M12 5v14M5 12h14"/>', join:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3m4-14v6m-3-3h6"/>', arrow:'<path d="m9 5 7 7-7 7"/>', check:'<path d="m5 12 4 4L19 6"/>', alert:'<path d="m12 3 10 18H2zM12 9v4m0 4h.01"/>'
  };
  const icon = k => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${icons[k]||icons.documents}</svg>`;
  const link = (key,label,cls='') => pageAllowed(key)?`<button class="dh-link ${cls}" data-dh-page="${key}">${esc(label)}${icon('arrow')}</button>`:'';
  const baseShell = renderShell;
  renderShell = function(){
    baseShell();
    const active=Boolean(state.session&&state.page==='dashboard');
    document.body.classList.toggle('dashboard-mode',active);
    document.querySelector('#dhProfile')?.remove();
    if(!active)return;
    document.querySelectorAll('#navList [data-page]').forEach(b=>{b.insertAdjacentHTML('afterbegin',icon(b.dataset.page));});
    const name=document.querySelector('#roleLabel')?.textContent||'Team Member';
    document.querySelector('.sidebar')?.insertAdjacentHTML('beforeend',`<div id="dhProfile"><span class="dh-avatar">${esc(name.split(' ').filter(Boolean).map(x=>x[0]).slice(0,2).join(''))}</span><div><strong>${esc(name)}</strong><small>${isSuperUser()?'Administrator':'Team Member'}</small></div></div>`);
  };
  async function rows(table,select='*',months){
    const result=[];
    for(let offset=0;offset<10000;offset+=500){
      let q=client.from(table).select(select).order('id',{ascending:true}).range(offset,offset+499);
      if(months)q=q.in('month_start',months);
      const {data,error}=await q;if(error)throw error;
      result.push(...(data||[]));if((data||[]).length<500)return result;
    }
    throw new Error('Too many dashboard records. Narrow the reporting period.');
  }
  loadDashboardData = async function(){
    const ticket=++generation, user=state.session?.user?.id;
    const next={errors:[],payrollError:false};
    const jobs=['employees','leave_management','documents','tasks'].filter(permitted).map(async t=>{
      try{next[t]=await rows(t);}catch{next.errors.push(t);next[t]=[];}
    });
    if(pageAllowed('payroll')){
      const months=[previous(month)+'-01',month+'-01'];
      jobs.push(Promise.all([
        rows('factory_payroll_calculations','id,month_start,created_at,snapshot->totals',months),
        rows('factory_payroll_payout_sheets','id,month_start,created_at,source_calculation_id,source_attendance_id',months),
        rows('factory_attendance_batches','id,month_start,created_at',months)
      ]).then(([calcs,payouts,batches])=>Object.assign(next,{calcs,payouts,batches})).catch(()=>{next.payrollError=true;}));
    }
    await Promise.all(jobs);
    if(ticket!==generation||user!==state.session?.user?.id)return;
    if(permitted('employees'))state.rows.employees=next.employees||[];
    for(const t of ['employees','leave_management','documents','tasks'])if(next[t])next[t]=visible(t,next[t]);
    payload=next;
  };
  const latest = (list,m) => (list||[]).filter(r=>r.month_start===m+'-01').sort((a,b)=>String(b.created_at||'').localeCompare(String(a.created_at||''))||String(b.id).localeCompare(String(a.id)))[0];
  function payrollCard(m,current){
    const c=latest(payload.calcs,m),p=latest(payload.payouts,m),b=latest(payload.batches,m);
    const complete=!payload.payrollError&&c&&p&&b&&Number(c.totals?.pending)===0&&Number(c.totals?.calculated)>0&&p.source_calculation_id===c.id&&p.source_attendance_id===b.id;
    const status=payload.payrollError?'Unavailable':complete?'Completed':'Pending';
    return `<button class="dh-payroll-card ${complete?'is-complete':'is-pending'}" data-dh-page="payroll"><span class="dh-icon">${icon(complete?'check':'payroll')}</span><span><small>${current?'Current month':'Previous month'}</small><strong>${monthName(m)}</strong><span class="dh-status">${icon(complete?'check':'attendance')}${status}</span></span>${icon('arrow')}</button>`;
  }
  function employeeFor(value,emps){
    const text=String(value||'');const name=text.includes(' - ')?text.split(' - ').slice(1).join(' - '):text;
    return emps.find(e=>norm(e.name)===norm(name))||emps.find(e=>norm(e.employee_id)===norm(text.split(' - ')[0]));
  }
  function leavePanel(title,leaves){
    const categories=title==='Internal Staff'?['Annual','Sick','Other']:['Annual','Emergency','Other'];
    const bucket=l=>categories.slice(0,2).find(c=>norm(l.leave_type).includes(norm(c)))||'Other';
    return `<div class="dh-leave-group"><div class="dh-group-title"><span class="dh-icon">${icon('employees')}</span><h4>${title}</h4><span class="dh-count">${leaves.length}</span></div><div class="dh-chips">${categories.map(c=>`<span>${c}<b>${leaves.filter(l=>bucket(l)===c).length}</b></span>`).join('')}</div>${leaves.length?`<div class="dh-table-scroll"><table><thead><tr><th>Employee</th><th>Category</th><th>Dates</th><th>Days</th></tr></thead><tbody>${leaves.map(l=>`<tr><td>${esc(l.displayName)}</td><td>${esc(l.leave_type)}</td><td>${esc(new Date(l.start_date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short'}))} – ${esc(new Date(l.end_date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short'}))}</td><td>${esc(l.requested_days??Math.round((new Date(l.end_date)-new Date(l.start_date))/86400000)+1)}</td></tr>`).join('')}</tbody></table></div>`:`<div class="dh-empty">${icon('leave_management')}<p>No approved upcoming leave this month.</p></div>`}</div>`;
  }
  renderDashboard = function(){
    if(state.page!=='dashboard'||!state.session)return;
    renderShell();
    $('#dashboard').hidden=false;$('#tablePage').hidden=true;$('#pageTitle').textContent='Dashboard';
    const now=today(), horizon=new Date(now+'T12:00:00Z');horizon.setUTCDate(horizon.getUTCDate()+30);const limit=horizon.toISOString().slice(0,10);
    const emps=permitted('employees')?(payload.employees||[]):[];
    const active=emps.filter(e=>!/inactive|terminated|resigned|cancelled/i.test(e.status||'')&&(!iso(e.joining_date)||e.joining_date<=now));
    const staff=active.filter(e=>norm(e.employee_category)==='internal staff'), team=active.filter(factory),joiners=active.filter(e=>(e.joining_date||'').slice(0,7)===month);
    const probation=active.filter(e=>iso(e.probation_completion_date)&&e.probation_completion_date>=now&&e.probation_completion_date<=limit).sort((a,b)=>a.probation_completion_date.localeCompare(b.probation_completion_date));
    const allLeaves=permitted('leave_management')?(payload.leave_management||[]):[];
    const pending=allLeaves.filter(l=>/pending|submitted|requested/i.test(l.approval_status||''));
    const end=new Date(Number(month.slice(0,4)),Number(month.slice(5)),0).getDate();const cutoff=month===now.slice(0,7)?now:month+'-01';
    const upcoming=allLeaves.filter(l=>/^approved$/i.test(l.approval_status||'')&&iso(l.start_date)&&iso(l.end_date)&&l.end_date>=cutoff&&l.start_date<=month+'-'+end).map(l=>{const e=employeeFor(l.employee,emps);return {...l,isFactory:e?factory(e):null,displayName:e?.name||l.employee};});
    const docs=new Set();
    const addDoc=(employee,type,date)=>{if(iso(date)&&date<=limit)docs.add(norm(employee)+'|'+norm(type)+'|'+date);};
    if(permitted('documents')){emps.forEach(e=>{addDoc(e.name,'passport',e.passport_expiry);addDoc(e.name,'emirates id',e.emirates_id_expiry);});(payload.documents||[]).forEach(d=>addDoc(employeeFor(d.employee,emps)?.name||d.employee,d.document,d.expiry_date));}
    const overdue=(payload.tasks||[]).filter(t=>{
      if(/completed|done|cancelled|closed/i.test(t.status||''))return false;
      let due=iso(t.due_date);if(!due){const ordinal=String(t.due_date||'').match(/^(\d{1,2})(?:st|nd|rd|th)\s+of\s+every\s+month$/i);if(ordinal)due=now.slice(0,7)+'-'+ordinal[1].padStart(2,'0');}return due&&due<now;
    });
    const name=$('#roleLabel')?.textContent||'Team Member';
    const metrics=[['Total Employees',active.length,'employees'],['Internal Staff',staff.length,'employees'],['Factory Workers',team.length,'employees'],[month===now.slice(0,7)?'New Joiners This Month':'New Joiners · '+monthName(month),joiners.length,'join']];
    const issue=(key,count,label)=>pageAllowed(key)?`<button class="dh-attention-row" data-dh-page="${key}"><span class="dh-small-icon">${icon(key)}</span><span><b>${count}</b> ${esc(label)}</span>${icon('arrow')}</button>`:'';
    $('#dashboard').innerHTML=`<div class="dh-dashboard"><div class="dh-heading"><div><p class="dh-eyebrow">PEOPLE & CULTURE</p><h1>Welcome, ${esc(name.split(' ')[0])}</h1><p>Your people and operations at a glance.</p></div><div class="dh-period"><span>${new Date(now+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span><label for="dhMonth">Reporting month<select id="dhMonth">${Array.from({length:16},(_,i)=>{const d=new Date(now.slice(0,7)+'-02T12:00:00Z');d.setUTCMonth(d.getUTCMonth()+3-i);const m=d.toISOString().slice(0,7);return `<option value="${m}" ${m===month?'selected':''}>${monthName(m)}</option>`;}).join('')}</select></label></div></div>
    ${payload.errors?.length||payload.payrollError?'<p class="dh-notice" role="status">Some dashboard information could not be loaded. Refresh to try again; unavailable counts show —.</p>':''}
    ${permitted('employees')?`<div class="dh-metrics">${metrics.map(([label,count,k])=>`<div class="dh-glass dh-metric"><span class="dh-icon">${icon(k)}</span><span>${esc(label)}</span><strong>${payload.errors?.includes('employees')?'—':count}</strong></div>`).join('')}</div>`:''}
    ${pageAllowed('payroll')?`<section class="dh-section"><div class="dh-section-heading"><h3>Payroll Overview</h3>${link('payroll','Open Payroll')}</div><div class="dh-payroll-grid">${payrollCard(previous(month),false)}${payrollCard(month,true)}</div></section>`:''}
    ${permitted('leave_management')?`<section class="dh-glass dh-leave"><div class="dh-section-heading"><div><h3>Upcoming Leave</h3><p>${esc(monthName(month))} · Approved leave</p></div>${link('leave_management','View Leave Management')}</div>${payload.errors?.includes('leave_management')?'<p class="dh-notice">Leave information unavailable.</p>':`<div class="dh-leave-grid">${leavePanel('Internal Staff',upcoming.filter(l=>l.isFactory===false))}${leavePanel('Factory Team Members',upcoming.filter(l=>l.isFactory===true))}</div>${upcoming.some(l=>l.isFactory===null)?'<p class="dh-footnote">Some leave records need an employee category. View Leave Management for all records.</p>':''}`}</section>`:''}
    <div class="dh-bottom-grid"><section class="dh-glass dh-attention"><div class="dh-section-heading"><h3>Attention Required</h3><span class="dh-subtle">As of today</span></div>${issue('documents',payload.errors?.includes('documents')?'—':docs.size,'documents expired or expiring within 30 days')}${issue('leave_management',payload.errors?.includes('leave_management')?'—':pending.length,'leave requests awaiting approval')}${issue('employees',payload.errors?.includes('employees')?'—':probation.length,'probation reviews in the next 30 days')}${issue('tasks',payload.errors?.includes('tasks')?'—':overdue.length,'overdue P&C tasks')}</section>
    ${permitted('employees')?`<section class="dh-glass dh-overview"><div class="dh-section-heading"><h3>Employee Overview</h3>${link('employees','View All')}</div><div class="dh-distribution"><div class="dh-donut" role="img" aria-label="${staff.length} Internal Staff, ${team.length} Factory Workers, ${active.length} total" style="--staff:${active.length?staff.length/active.length*100:0}%;--team:${active.length?(staff.length+team.length)/active.length*100:0}%"><span><strong>${payload.errors?.includes('employees')?'—':active.length}</strong><small>Employees</small></span></div><div class="dh-legend"><span><i></i>Internal Staff<b>${staff.length}</b></span><span><i></i>Factory Workers<b>${team.length}</b></span>${active.length-staff.length-team.length>0?`<span><i></i>Other / unassigned<b>${active.length-staff.length-team.length}</b></span>`:''}</div></div><div class="dh-probation"><h4>Upcoming Probation Reviews</h4>${probation.length?probation.slice(0,3).map(e=>`<p><span>${esc(e.name)}</span><time>${new Date(e.probation_completion_date+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short'})}</time></p>`).join(''):'<p>No reviews due in the next 30 days.</p>'}${probation.length>3?`<small>+${probation.length-3} more in Employee Master</small>`:''}</div></section>`:''}</div>
    <section class="dh-quick"><h3>Quick Actions</h3><div>${pageAllowed('employees')&&canEditTable('employees')?`<button class="dh-add" data-dh-add>${icon('plus')}Add Employee</button>`:''}${link('employees','Employee Master')}${link('leave_management','Leave Management')}${link('tasks','P&C Task Calendar')}<button class="dh-link" data-dh-refresh>${icon('attendance')}Refresh Dashboard</button></div></section><p class="dh-footnote">Payroll “Completed” means a saved calculation and matching payout sheet are ready.</p></div>`;
  };
  document.addEventListener('change',async e=>{if(e.target.id!=='dhMonth')return;month=e.target.value;await loadDashboardData();renderDashboard();});
  document.addEventListener('click',async e=>{
    const route=e.target.closest('[data-dh-page]');if(route){await showPage(route.dataset.dhPage);return;}
    if(e.target.closest('[data-dh-add]')){await showPage('employees');document.querySelector('[data-add-employee]')?.click();}
    if(e.target.closest('[data-dh-refresh]')){const b=e.target.closest('button');b.disabled=true;b.textContent='Refreshing…';await loadDashboardData();renderDashboard();}
  });
  window.addEventListener('factory-payroll-saved',()=>{if(state.page==='dashboard')loadDashboardData().then(renderDashboard);});
  if(state.session&&state.page==='dashboard')loadDashboardData().then(renderDashboard);
})();

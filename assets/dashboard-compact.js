(()=>{const style=document.createElement("style");style.id="citi-dashboard-compact-style";style.textContent=".dh-leave-entry{display:grid;gap:2px;margin-top:10px;color:#365342;font-size:14px;line-height:1.4}\n.dh-leave-entry strong{font-size:14px;overflow-wrap:anywhere}.dh-leave-entry span,.dh-leave-entry small{font-size:13px;color:#45604f}\n.dh-probation{display:flex;align-items:center;flex-wrap:wrap;gap:7px 12px}.dh-probation h4{margin:0}.dh-probation p{padding:0;gap:5px}.dh-probation>.dh-link{margin-left:auto}\n@media(min-width:1000px){\n body.dashboard-mode #appView{grid-template-columns:228px minmax(0,1fr);gap:18px;padding:12px;max-width:1920px;min-height:100dvh}\n body.dashboard-mode .sidebar{top:12px;height:calc(100dvh - 24px);gap:12px;padding:17px 12px;min-height:0}\n body.dashboard-mode .sidebar .brand-lockup.compact{padding:0 3px 14px;gap:9px}\n body.dashboard-mode .compact .brand-mark{width:39px;height:42px;font-size:14px}\n body.dashboard-mode .brand-lockup .eyebrow{font-size:13px;letter-spacing:.08em}\n body.dashboard-mode .brand-lockup strong{font-size:13px}\n body.dashboard-mode .nav-list{gap:4px;flex:initial;grid-auto-rows:auto;overflow:visible}\n body.dashboard-mode .nav-item{min-height:43px;padding:10px;gap:9px;font-size:14px}\n body.dashboard-mode .nav-item svg{width:19px;height:19px}\n body.dashboard-mode #dhProfile{margin-top:auto;padding-top:12px;font-size:14px}\n body.dashboard-mode #dhProfile strong{font-size:14px}body.dashboard-mode #dhProfile small{font-size:13px}\n body.dashboard-mode .topbar{min-height:32px!important;padding:0!important;margin:0 0 10px;border:0!important}\n body.dashboard-mode .topbar h2{font-size:19px!important}\n body.dashboard-mode #refreshButton{min-height:32px;padding:4px 12px;font-size:14px}\n .dh-dashboard{display:grid;grid-template-columns:minmax(0,.92fr) minmax(0,1.18fr);gap:8px 14px;align-items:stretch;font-size:14px;line-height:1.4}\n .dh-heading,.dh-metrics,.dh-bottom-grid,.dh-quick,.dh-dashboard>.dh-footnote,.dh-notice{grid-column:1/-1}\n .dh-heading{display:flex;flex-direction:row;align-items:center;gap:14px;min-height:45px}\n .dh-eyebrow,.dh-heading p:not(.dh-eyebrow){display:none}\n .dh-dashboard h1{font-size:27px!important}.dh-dashboard h3{font-size:18px!important}.dh-dashboard h4{font-size:15px}\n .dh-period{display:flex;align-items:center;justify-content:flex-end;gap:18px;width:auto;flex-shrink:1;font-size:13px;text-align:right}\n .dh-period label{font-size:0;gap:0}.dh-period select{min-height:35px;font-size:14px;padding:6px 10px}\n .dh-metrics{grid-template-columns:repeat(4,minmax(0,1fr));gap:12px}\n .dh-metric{grid-template-columns:minmax(0,1fr) 30px;grid-template-rows:1fr;align-items:center;gap:4px 10px;min-height:82px;padding:12px 16px;border-radius:15px}\n .dh-metric .dh-icon{grid-column:2;grid-row:1;width:28px;height:28px;align-self:center}\n .dh-metric .dh-icon svg{width:18px;height:18px}\n .dh-metric>span:not(.dh-icon){grid-column:1;grid-row:1;align-self:start;font-size:14px;line-height:1.3;padding:0;max-width:95%}\n .dh-metric strong{grid-column:1;grid-row:1;align-self:end;font-size:31px;line-height:1;margin-top:25px}\n .dh-section{min-width:0;align-self:stretch;padding:12px 14px;border:1px solid #fff;border-radius:17px;background:linear-gradient(135deg,#ffffffc9,#ffffff8c);box-shadow:0 8px 20px #3454420b;backdrop-filter:blur(22px)}\n .dh-section-heading{gap:8px;min-height:28px;margin-bottom:8px;flex-wrap:nowrap;align-items:center}\n .dh-section-heading p{display:none}.dh-section-heading .dh-link{font-size:13px!important;min-height:26px!important;white-space:nowrap}\n .dh-payroll-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:10px;height:calc(100% - 36px)}\n body.dashboard-mode .dh-dashboard .dh-payroll-card{min-height:106px;padding:13px 12px;gap:5px;border-radius:13px;position:relative;align-items:center}\n .dh-payroll-card>.dh-icon{display:none}.dh-payroll-card>svg{width:14px;height:14px;position:absolute;right:9px;top:12px}\n .dh-payroll-card>span:nth-child(2){gap:8px;padding-right:4px}.dh-payroll-card strong{font-size:21px;line-height:1.3}\n .dh-payroll-card small{font-size:13px}.dh-status{font-size:14px}.dh-status svg{width:15px;height:15px}\n .dh-leave,.dh-attention,.dh-overview{padding:12px 14px;border-radius:17px;min-width:0}\n .dh-leave-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px;align-items:start}\n .dh-leave-group+.dh-leave-group{border-top:0;border-left:1px solid #355e4326;padding-top:0;padding-left:14px}\n .dh-group-title{gap:6px;min-height:36px;align-items:center}.dh-group-title h4{font-size:14px;line-height:1.3}.dh-group-title .dh-icon{display:none}.dh-count{font-size:13px;min-width:24px;padding:2px 6px}\n .dh-chips{margin-top:6px;gap:5px}.dh-chips>span{font-size:13px;gap:6px;padding:3px 6px;border-radius:6px}.dh-chips b{font-size:13px}\n .dh-empty{min-height:43px;padding:8px 0;gap:6px;font-size:14px;line-height:1.35}.dh-empty>svg{width:18px;height:18px}\n .dh-leave-entry{margin-top:7px;font-size:14px}.dh-leave-entry strong{font-size:14px}.dh-leave-entry span,.dh-leave-entry small{font-size:13px}\n body.dashboard-mode .dh-dashboard .dh-leave-more{min-height:20px;font-size:13px;padding:2px 0}\n .dh-bottom-grid{grid-template-columns:repeat(2,minmax(0,1fr));gap:14px}\n .dh-subtle{font-size:13px}.dh-attention .dh-section-heading,.dh-overview .dh-section-heading{margin-bottom:5px}\n body.dashboard-mode .dh-dashboard .dh-attention-row{min-height:31px;padding:3px 0;gap:9px;font-size:14px;line-height:1.4}\n .dh-small-icon{width:24px;height:24px;border-radius:7px}.dh-small-icon svg{width:15px;height:15px}.dh-attention-row>svg{width:14px;height:14px}\n .dh-distribution{padding:4px 0 9px;gap:22px;min-height:81px}.dh-donut{width:78px;height:78px;padding:10px}.dh-donut strong{font-size:25px}.dh-donut small{font-size:10px}\n .dh-legend{gap:9px;max-width:none}.dh-legend>span{font-size:14px;gap:8px}.dh-legend b{font-size:17px}\n .dh-probation{padding-top:7px;gap:4px 8px;min-height:30px}.dh-probation h4{font-size:13px;white-space:nowrap}.dh-probation p{font-size:13px;color:#3f604c;line-height:1.3}.dh-probation>.dh-link{font-size:13px!important;min-height:22px!important;padding:0!important}\n .dh-quick{display:flex;align-items:center;gap:14px;min-width:0}.dh-quick h3{font-size:16px!important;white-space:nowrap}.dh-quick>div{display:flex;flex-wrap:nowrap;gap:8px;margin:0;flex:1}\n body.dashboard-mode .dh-dashboard .dh-quick .dh-link,body.dashboard-mode .dh-dashboard .dh-add{min-height:36px;padding:7px 10px;font-size:13px;border-radius:9px;gap:5px;white-space:nowrap}\n .dh-quick .dh-link svg,.dh-add svg{width:15px;height:15px}.dh-footnote{font-size:12px;line-height:1.3}\n}\n@media(min-width:1000px) and (max-width:1190px){\n body.dashboard-mode #appView{grid-template-columns:208px minmax(0,1fr);gap:14px}\n .dh-period>span{max-width:160px}.dh-quick{gap:8px}.dh-quick>div{gap:5px}.dh-quick h3{display:none}\n body.dashboard-mode .dh-dashboard .dh-quick .dh-link,body.dashboard-mode .dh-dashboard .dh-add{padding:7px 8px}\n .dh-payroll-card strong{font-size:19px}.dh-leave-grid{gap:9px}.dh-leave-group+.dh-leave-group{padding-left:9px}.dh-chips{gap:4px}.dh-chips>span{padding:3px 4px;gap:4px}\n}\n";document.head.appendChild(style);})();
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
    const signedIn = Boolean(state.session);
    const active = signedIn && ['dashboard', 'payroll'].includes(state.page);
    document.body.classList.toggle('payroll-mode', signedIn && state.page === 'payroll');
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
    return `<button title="Completed means the saved calculation and matching payout sheet are ready." class="dh-payroll-card ${complete?'is-complete':'is-pending'}" data-dh-page="payroll"><span class="dh-icon">${icon(complete?'check':'payroll')}</span><span><small>${current?'Current month':'Previous month'}</small><strong>${monthName(m)}</strong><span class="dh-status">${icon(complete?'check':'attendance')}${status}</span></span>${icon('arrow')}</button>`;
  }
  function employeeFor(value,emps){
    const text=String(value||'');const name=text.includes(' - ')?text.split(' - ').slice(1).join(' - '):text;
    return emps.find(e=>norm(e.name)===norm(name))||emps.find(e=>norm(e.employee_id)===norm(text.split(' - ')[0]));
  }
  function leavePanel(title,leaves){
    const categories=title==='Internal Staff'?['Annual','Sick','Other']:['Annual','Emergency','Other'];
    const bucket=l=>categories.slice(0,2).find(c=>norm(l.leave_type).includes(norm(c)))||'Other';
    const sorted=[...leaves].sort((a,b)=>a.start_date.localeCompare(b.start_date)||String(a.displayName).localeCompare(String(b.displayName)));
    const l=sorted[0], date=v=>new Date(v+'T12:00:00Z').toLocaleDateString('en-GB',{day:'numeric',month:'short'});
    return '<div class="dh-leave-group"><div class="dh-group-title"><span class="dh-icon">'+icon('employees')+'</span><h4>'+title+'</h4><span class="dh-count">'+leaves.length+'</span></div><div class="dh-chips">'+categories.map(c=>'<span>'+c+'<b>'+leaves.filter(l=>bucket(l)===c).length+'</b></span>').join('')+'</div>'+(l?'<div class="dh-leave-entry"><strong>'+esc(l.displayName)+'</strong><span>'+esc(l.leave_type)+' · '+esc(l.requested_days??Math.round((new Date(l.end_date)-new Date(l.start_date))/86400000)+1)+' day(s)</span><small>'+date(l.start_date)+' – '+date(l.end_date)+'</small></div>':'<div class="dh-empty">'+icon('leave_management')+'<p>No upcoming approved leave.</p></div>')+'</div>';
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
    <div class="dh-bottom-grid"><section class="dh-glass dh-attention"><div class="dh-section-heading"><h3>Attention Required</h3><span class="dh-subtle">As of today</span></div>${issue('documents',payload.errors?.includes('documents')?'—':docs.size,'documents due / expired')}${issue('leave_management',payload.errors?.includes('leave_management')?'—':pending.length,'pending leave requests')}${issue('employees',payload.errors?.includes('employees')?'—':probation.length,'probation reviews · 30 days')}${issue('tasks',payload.errors?.includes('tasks')?'—':overdue.length,'overdue P&C tasks')}</section>
    ${permitted('employees')?`<section class="dh-glass dh-overview"><div class="dh-section-heading"><h3>Employee Overview</h3>${link('employees','View All')}</div><div class="dh-distribution"><div class="dh-donut" role="img" aria-label="${staff.length} Internal Staff, ${team.length} Factory Workers, ${active.length} total" style="--staff:${active.length?staff.length/active.length*100:0}%;--team:${active.length?(staff.length+team.length)/active.length*100:0}%"><span><strong>${payload.errors?.includes('employees')?'—':active.length}</strong><small>Employees</small></span></div><div class="dh-legend"><span><i></i>Internal Staff<b>${staff.length}</b></span><span><i></i>Factory Workers<b>${team.length}</b></span>${active.length-staff.length-team.length>0?`<span><i></i>Other / unassigned<b>${active.length-staff.length-team.length}</b></span>`:''}</div></div><div class="dh-probation"><h4>Probation Reviews</h4><p><strong>${payload.errors?.includes('employees')?'—':probation.length}</strong> due in the next 30 days</p>${link('employees','Review')}</div></section>`:''}</div>
    <section class="dh-quick"><h3>Quick Actions</h3><div>${pageAllowed('employees')&&canEditTable('employees')?`<button class="dh-add" data-dh-add>${icon('plus')}Add Employee</button>`:''}${link('employees','Employee Master')}${link('leave_management','Leave Management')}${link('tasks','P&C Task Calendar')}<button class="dh-link" data-dh-refresh>${icon('attendance')}Refresh Dashboard</button></div></section></div>`;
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

document.head.appendChild(Object.assign(document.createElement("style"), { id: "citi-payroll-theme", textContent: "/* Payroll shares the dashboard shell and uses its green and frosted white palette. */\nbody.payroll-mode {\n  --payroll-ink: #263f32;\n  --payroll-muted: #50645c;\n  --payroll-green: #326a57;\n  --payroll-active: linear-gradient(125deg, #326a57, #4b826e);\n  --payroll-glass: linear-gradient(135deg, #ffffffdc, #ffffffa3);\n  --payroll-line: #34534626;\n}\n\nbody.payroll-mode .pa-tabs {\n  gap: 8px;\n  margin: 0 0 14px;\n  padding: 3px 0;\n}\n\nbody.payroll-mode :is(.pa-tabs, .pa-hub, .ps-hub, .salary-master) button {\n  font-family: inherit !important;\n  font-size: 14px;\n  font-weight: 600;\n  box-shadow: 0 5px 15px #3553440a;\n}\n\nbody.payroll-mode .pa-tabs button,\nbody.payroll-mode :is(.pa-secondary, .ps-secondary, .sm-secondary) {\n  background: var(--payroll-glass) !important;\n  border: 1px solid #fff !important;\n  color: var(--payroll-green) !important;\n}\n\nbody.payroll-mode .pa-tabs button[aria-selected=\"true\"],\nbody.payroll-mode :is(.pa-primary, .ps-primary, .sm-primary) {\n  background: var(--payroll-active) !important;\n  border: 1px solid #ffffffc0 !important;\n  color: #fff !important;\n  box-shadow: inset 0 1px 0 #ffffff60, 0 7px 16px #2f654524;\n}\n\nbody.payroll-mode .salary-master .sm-primary.sm-saved {\n  background: #287a3e !important;\n  border-color: #287a3e !important;\n}\n\nbody.payroll-mode :is(.pa-hub, .ps-hub, .salary-master) {\n  color: var(--payroll-ink);\n  gap: 14px;\n}\n\nbody.payroll-mode :is(.pa-card, .ps-card, .salary-master .sm-card) {\n  background: var(--payroll-glass);\n  border: 1px solid #fff;\n  border-radius: 17px;\n  box-shadow: inset 0 1px 0 #fff, inset 0 -1px 0 #ffffff80, 0 12px 32px #34544210;\n  backdrop-filter: blur(22px) saturate(155%);\n}\n\nbody.payroll-mode :is(.pa-note, .ps-help, .sm-muted, .sm-eyebrow) {\n  color: var(--payroll-muted);\n}\n\nbody.payroll-mode :is(.pa-hub, .ps-hub, .salary-master) :is(input:not([type=\"checkbox\"]), select) {\n  background: #ffffffbf;\n  border-color: var(--payroll-line);\n  color: var(--payroll-ink);\n  font-family: inherit !important;\n}\n\nbody.payroll-mode .sm-dialog { background: #f3f7f4; }\nbody.payroll-mode .salary-master input[type=\"checkbox\"] { accent-color: var(--payroll-green); }\nbody.payroll-mode .ps-preview-scroll { background: #e6efeb; }\n\n/* Keep global employee-table widths and alignment out of the printed slip preview. */\nbody.payroll-mode .ps-paper .ps-pay-table :is(th, td) {\n  width: auto !important;\n  min-width: 0 !important;\n  max-width: none !important;\n  text-transform: none;\n  letter-spacing: normal;\n}\n\nbody.payroll-mode .ps-paper .ps-pay-table :is(th, td):first-child { text-align: left !important; }\nbody.payroll-mode .ps-paper .ps-pay-table :is(th, td):not(:first-child) { text-align: right !important; }\nbody.payroll-mode .ps-paper .ps-pay-table :is(th, td):last-child { width: 116px !important; }\n\n@media (min-width: 1000px) {\n  body.dashboard-mode .dh-dashboard .dh-section { display: flex; flex-direction: column; }\n  body.dashboard-mode .dh-payroll-grid { height: auto; flex: 1; }\n}\n" }));

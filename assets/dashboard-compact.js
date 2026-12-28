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
  const viewerMode = () => Boolean(state.session && !isSuperUser() && isViewer());
  let viewerHeadcount = null;
  let viewerHeadcountOwner = null;
  const permitted = table => Boolean(state.session && canViewTable(table));
  const visible = (t,rows) => (rows||[]).filter(r=>rowVisibleByHierarchy(t,r));
  const pageAllowed = key => {const p=pages.find(p=>p.key===key);return p&&canViewPage(p);};
  const icons = {
    dashboard:'<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    employees:'<circle cx="9" cy="8" r="3"/><path d="M3 21v-3a6 6 0 0 1 12 0v3M16 5a3 3 0 0 1 0 6M21 21v-3a6 6 0 0 0-4-5"/>',
    attendance:'<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    leave_management:'<rect x="3" y="5" width="18" height="16" rx="3"/><path d="M7 3v4m10-4v4M3 11h18m-13 5 3 3 5-5"/>',
    documents:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
    factory_salary_slips:'<path d="M6 3h8l4 4v14H6zM14 3v5h4M9 12h6m-6 4h6"/>',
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
    if (viewerHeadcountOwner !== state.session?.user?.id) viewerHeadcount = null;
    document.body.classList.toggle('payroll-mode', signedIn && ['payroll', 'factory_salary_slips', 'monthly_timesheet'].includes(state.page));
    document.body.classList.toggle('access-control-mode', signedIn && state.page === 'access_control');
    if (state.page !== 'access_control' || !signedIn) {
      const tableWrap = document.getElementById('dataTable')?.closest('.table-wrap');
      if (tableWrap?.getAttribute('aria-label') === 'Access profiles') {
        tableWrap.removeAttribute('aria-label');
        tableWrap.removeAttribute('tabindex');
        const panel = document.getElementById('addRecordPanel');
        panel.querySelector('summary').textContent = 'Add new record';
      }
    }
    document.body.classList.toggle('dashboard-mode', signedIn);
    document.querySelector('#dhProfile')?.remove();
    if(!signedIn)return;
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
    if (viewerMode()) jobs.push(client.rpc('get_hrms_viewer_headcount', {p_month:month+'-01'}).then(({data,error}) => {
      if (error || !data) next.errors.push('headcount');
      else next.headcount = data;
    }).catch(()=>next.errors.push('headcount')));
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
    if (viewerMode()) {
      viewerHeadcountOwner = user;
      viewerHeadcount = next.headcount || null;
    }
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
    const ratioData = (list, getter) => {
      const map = new Map();
      (list || []).forEach(row => {
        const label = getter(row) || 'Not recorded';
        map.set(label, (map.get(label) || 0) + 1);
      });
      const totalRows = (list || []).length;
      return [...map.entries()].sort((a,b) => b[1] - a[1] || a[0].localeCompare(b[0])).map(([label,count]) => ({ label, count, pct: totalRows ? Math.round(count / totalRows * 100) : 0 }));
    };
    const ratioList = (title, rows) => `<div class="dh-ratio-group"><h4>${esc(title)}</h4>${rows.length ? rows.slice(0, 5).map(item => `<div class="dh-ratio-row"><span>${esc(item.label)}</span><b>${item.pct}%</b><small>${item.count}</small></div>`).join('') : '<p class="dh-ratio-empty">No data recorded</p>'}</div>`;
    const joiningYearRatios = ratioData(active, e => iso(e.joining_date) ? e.joining_date.slice(0, 4) : 'Not recorded');
    const religionRatios = ratioData(active, e => String(e.religion || '').trim() || 'Not recorded');
    const counts = viewerMode()
      ? viewerHeadcount || {total:'—',staff:'—',factory:'—',joiners:'—'}
      : {total:active.length,staff:staff.length,factory:team.length,joiners:joiners.length};
    const metrics=[['Total Employees',counts.total,'employees'],['Internal Staff',counts.staff,'employees'],['Factory Workers',counts.factory,'employees'],[month===now.slice(0,7)?'New Joiners This Month':'New Joiners · '+monthName(month),counts.joiners,'join']];
    const total = Number(counts.total) || 0;
    const missingHeadcount = viewerMode() ? !viewerHeadcount : payload.errors?.includes('employees');
    const ownRow = viewerMode() && emps.find(row=>ownsEmployee(row));
    const issue=(key,count,label)=>pageAllowed(key)?`<button class="dh-attention-row" data-dh-page="${key}"><span class="dh-small-icon">${icon(key)}</span><span><b>${count}</b> ${esc(label)}</span>${icon('arrow')}</button>`:'';
    $('#dashboard').innerHTML=`<div class="dh-dashboard"><div class="dh-heading"><div><p class="dh-eyebrow">PEOPLE & CULTURE</p><h1>Welcome, ${esc(name.split(' ')[0])}</h1><p>Your people and operations at a glance.</p></div><div class="dh-period"><span>${new Date(now+'T12:00:00Z').toLocaleDateString('en-GB',{weekday:'long',day:'numeric',month:'long',year:'numeric'})}</span><label for="dhMonth">Reporting month<select id="dhMonth">${Array.from({length:16},(_,i)=>{const d=new Date(now.slice(0,7)+'-02T12:00:00Z');d.setUTCMonth(d.getUTCMonth()+3-i);const m=d.toISOString().slice(0,7);return `<option value="${m}" ${m===month?'selected':''}>${monthName(m)}</option>`;}).join('')}</select></label></div></div>
    ${payload.errors?.length||payload.payrollError?'<p class="dh-notice" role="status">Some dashboard information could not be loaded. Refresh to try again; unavailable counts show —.</p>':''}
    ${(viewerMode()||permitted('employees'))?`<div class="dh-metrics">${metrics.map(([label,count,k])=>`<div class="dh-glass dh-metric"><span class="dh-icon">${icon(k)}</span><span>${esc(label)}</span><strong>${missingHeadcount?'—':count}</strong></div>`).join('')}</div>`:''}
    ${ownRow?`<section class="dh-glass dh-overview"><div class="dh-section-heading"><h3>My Employee Record</h3>${link('employees','Open Employee Master')}</div><p><strong>${esc(ownRow.name)}</strong> · ${esc(ownRow.employee_id)}</p><p>${esc(ownRow.designation||'')}${ownRow.department?' · '+esc(ownRow.department):''}</p></section>`:''}
    ${pageAllowed('payroll')?`<section class="dh-section"><div class="dh-section-heading"><h3>Payroll Overview</h3>${link('payroll','Open Payroll')}</div><div class="dh-payroll-grid">${payrollCard(previous(month),false)}${payrollCard(month,true)}</div></section>`:''}
    ${permitted('leave_management')?`<section class="dh-glass dh-leave"><div class="dh-section-heading"><div><h3>Upcoming Leave</h3><p>${esc(monthName(month))} · Approved leave</p></div>${link('leave_management','View Leave Management')}</div>${payload.errors?.includes('leave_management')?'<p class="dh-notice">Leave information unavailable.</p>':`<div class="dh-leave-grid">${leavePanel('Internal Staff',upcoming.filter(l=>l.isFactory===false))}${leavePanel('Factory Team Members',upcoming.filter(l=>l.isFactory===true))}</div>${upcoming.some(l=>l.isFactory===null)?'<p class="dh-footnote">Some leave records need an employee category. View Leave Management for all records.</p>':''}`}</section>`:''}
    <div class="dh-bottom-grid"><section class="dh-glass dh-attention"><div class="dh-section-heading"><h3>Attention Required</h3><span class="dh-subtle">As of today</span></div>${issue('documents',payload.errors?.includes('documents')?'—':docs.size,'documents due / expired')}${issue('leave_management',payload.errors?.includes('leave_management')?'—':pending.length,'pending leave requests')}${issue('employees',payload.errors?.includes('employees')?'—':probation.length,'probation reviews · 30 days')}${issue('tasks',payload.errors?.includes('tasks')?'—':overdue.length,'overdue P&C tasks')}</section>
    ${permitted('employees')?`<section class="dh-glass dh-overview"><div class="dh-section-heading"><h3>Employee Overview</h3>${link('employees','View All')}</div><div class="dh-distribution"><div class="dh-donut" role="img" aria-label=" ${counts.staff} Internal Staff, ${counts.factory} Factory Workers, ${counts.total} total" style="--staff: ${total?Number(counts.staff)/total*100:0}%;--team:${total?(Number(counts.staff)+Number(counts.factory))/total*100:0}%"><span><strong>${missingHeadcount?'—':counts.total}</strong><small>Employees</small></span></div><div class="dh-legend"><span><i></i>Internal Staff<b>${counts.staff}</b></span><span><i></i>Factory Workers<b>${counts.factory}</b></span>${total-Number(counts.staff)-Number(counts.factory)>0?`<span><i></i>Other / unassigned<b>${total-Number(counts.staff)-Number(counts.factory)}</b></span>`:''}</div></div><div class="dh-ratio-grid">${ratioList('Joining year %', joiningYearRatios)}${ratioList('Religion %', religionRatios)}</div><div class="dh-probation"><h4>Probation Reviews</h4><p><strong>${payload.errors?.includes('employees')?'—':probation.length}</strong> due in the next 30 days</p>${link('employees','Review')}</div></section>`:''}</div>
    <section class="dh-quick"><h3>Quick Actions</h3><div>${pageAllowed('employees')&&canEditTable('employees')?`<button class="dh-add" data-dh-add>${icon('plus')}Add Employee</button>`:''}${link('employees','Employee Master')}${link('leave_management','Leave Management')}${link('tasks','P&C Task Calendar')}<button class="dh-link" data-dh-refresh>${icon('attendance')}Refresh Dashboard</button></div></section></div>`;
  };

  const employeeCode = value => String(value || '').trim().toLowerCase();
  const ownsEmployee = row => Boolean(employeeCode(state.portalUser?.team_member_id)) &&
    employeeCode(row?.employee_id) === employeeCode(state.portalUser.team_member_id);

  const previousVisibility = rowVisibleByHierarchy;
  rowVisibleByHierarchy = function (table, row) {
    if (!viewerMode()) return previousVisibility(table, row);
    if (table === 'employees') return ownsEmployee(row) || row.employee_category === 'Team Members (Factory Workers)';
    if (table === 'documents' || table === 'leave_management') return true; // Supabase supplies only the viewer's own rows.
    return previousVisibility(table, row);
  };

  const previousEmployee = currentUserEmployee;
  currentUserEmployee = function () {
    return viewerMode() ? (state.rows.employees || []).find(ownsEmployee) : previousEmployee();
  };

  const previousViewTable = canViewTable;
  canViewTable = function (table) {
    if (table === 'employees' && viewerMode()) return true;
    return previousViewTable(table);
  };

  const previousTable = renderTablePage;
  renderTablePage = function (page) {
    previousTable(page);
    if (page.table !== 'employees' || !viewerMode()) return;
    const headcount = viewerHeadcount || {total:'—',staff:'—',factory:'—'};
    $('#summaryCards').innerHTML = metric('All Employees', headcount.total) +
      metric('Internal Staff', headcount.staff) + metric('Factory Workers', headcount.factory);
    const ownFilter = $('[data-employee-category="Internal Staff"]');
    if (ownFilter) {
      if ((state.rows.employees || []).some(row => ownsEmployee(row) && row.employee_category === 'Internal Staff')) {
        ownFilter.textContent = 'My Employee Record';
      } else {
        ownFilter.remove();
      }
    }
    const info = document.createElement('span');
    info.className = 'viewer-notice';
    info.textContent = 'Read-only access to your employee record and factory worker records.';
    $('#pageTools').append(info);
  };

  const previousPageData = ensurePageData;
  ensurePageData = async function (page, options) {
    await previousPageData(page, options);
    if (page.table !== 'employees' || !viewerMode() || viewerHeadcount) return;
    const user = state.session?.user?.id;
    try {
      const { data, error } = await client.rpc('get_hrms_viewer_headcount', {p_month:month+'-01'});
      if (!error && data && user === state.session?.user?.id) {
        viewerHeadcountOwner = user;
        viewerHeadcount = data;
      }
    } catch {}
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

(() => {
  const showroomUrl = new URL('furniture-showroom.jpg', document.currentScript.src);
  const style = document.createElement('style');
  style.id = 'citi-hrms-showroom';
  style.textContent = "/* Shared showroom backdrop and glass surfaces for the HRMS. */\nbody.hrms-showroom {\n  --hrms-ink: #203a30;\n  --hrms-muted: #39574a;\n  --hrms-line: #365e4729;\n  --hrms-glass: linear-gradient(140deg,#ffffffed,#f5faf7df);\n  background-color: #e9efeb;\n  color: var(--hrms-ink);\n}\nbody.hrms-showroom::before {\n  background:\n    linear-gradient(115deg,#c6e2dfb8,#edf2e69e 54%,#f4e4c7a6),\n    var(--hrms-showroom-image) center 58% / cover no-repeat,\n    #e9efeb;\n  filter: none;\n  transform: none;\n}\nbody.hrms-showroom::after {\n  background: linear-gradient(180deg,#f8fbf79c,transparent 45%,#e0efea34);\n}\nbody.hrms-showroom .login-panel.glass {\n  background: var(--hrms-glass) !important;\n  border: 1px solid #fff !important;\n  backdrop-filter: blur(20px) saturate(115%);\n  box-shadow: 0 20px 54px #233a3330 !important;\n}\nbody.hrms-showroom .login-brand h1 {\n  color: #203a30;\n  background: none !important;\n  -webkit-text-fill-color: #203a30 !important;\n}\nbody.hrms-showroom .login-subtitle,\nbody.hrms-showroom .login-copy,\nbody.hrms-showroom .login-form label { color: var(--hrms-muted) !important; }\nbody.hrms-showroom .login-brand .brand-mark,\nbody.hrms-showroom .login-form > button[type=submit] {\n  background: linear-gradient(125deg,#326a57,#244c3e) !important;\n  color: #fff !important;\n}\nbody.hrms-showroom .login-form input {\n  background: #ffffffdb !important;\n  border-color: var(--hrms-line) !important;\n  color: var(--hrms-ink) !important;\n}\nbody.hrms-showroom .login-form input:focus-visible {\n  outline: 2px solid #34795e;\n  outline-offset: 2px;\n}\nbody.hrms-showroom.dashboard-mode .topbar {\n  column-gap: 12px;\n}\nbody.hrms-showroom.dashboard-mode .topbar .top-title {\n  flex: 1 1 auto;\n  min-width: 0;\n}\nbody.hrms-showroom.dashboard-mode .topbar .table-search:not([hidden]) {\n  display: block !important;\n  flex: 0 1 17rem;\n  min-width: 0;\n}\nbody.hrms-showroom.dashboard-mode .sidebar {\n  background: linear-gradient(140deg,#ffffffdf,#f5faf7c7);\n}\nbody.hrms-showroom.dashboard-mode:not(.payroll-mode) #tablePage :is(.glass,.metric-card) {\n  background: var(--hrms-glass);\n  border-color: #fff;\n}\nbody.hrms-showroom.dashboard-mode:not(.payroll-mode) #tablePage .glass {\n  box-shadow: 0 10px 24px #2c566318;\n}\nbody.hrms-showroom.dashboard-mode:not(.payroll-mode) #tablePage .metric-card strong {\n  color: #255442;\n}\nbody.hrms-showroom.dashboard-mode:not(.payroll-mode) #tablePage .metric-card span {\n  color: var(--hrms-muted);\n}\nbody.hrms-showroom.dashboard-mode #tablePage #dataTable thead th {\n  background: #e4efea;\n  color: #264738;\n}\n@media (max-width: 640px) {\n  body.hrms-showroom::before { background-position: center, 61% center, center; }\n  body.hrms-showroom.dashboard-mode .topbar { flex-wrap: wrap; }\n  body.hrms-showroom.dashboard-mode .topbar .table-search:not([hidden]) {\n    flex-basis: 100%;\n    order: 1;\n  }\n}\n@media print {\n  body.hrms-showroom::before, body.hrms-showroom::after { display: none; }\n}\n";
  document.head.append(style);
  document.body.style.setProperty('--hrms-showroom-image', 'url("' + showroomUrl.href + '")');
  document.body.classList.add('hrms-showroom');
})();


(() => {
  const style = document.createElement('style');
  style.id = 'citi-access-control-layout';
  style.textContent = "/* Access Control fits the workspace while long profile lists scroll inside their panel. */\nbody.hrms-showroom.access-control-mode #tablePage:not([hidden]) {\n  display: grid;\n  grid-template-rows: auto auto minmax(0, 1fr);\n  grid-template-columns: minmax(0, 1fr);\n  gap: 12px;\n  margin: 0;\n  min-width: 0;\n}\nbody.access-control-mode #summaryCards {\n  display: grid;\n  grid-row: 1;\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px;\n  margin: 0;\n}\nbody.access-control-mode #summaryCards .metric-card {\n  padding: 12px 14px;\n  min-width: 0;\n}\nbody.access-control-mode #summaryCards .metric-card strong {\n  margin-top: 4px;\n  font-size: 25px;\n}\nbody.access-control-mode #pageTools:empty,\nbody.access-control-mode #leavePolicyFooter:empty { display: none; }\nbody.access-control-mode #addRecordPanel {\n  grid-row: 2;\n  min-width: 0;\n  margin: 0;\n  padding: 0;\n  border-radius: 14px;\n}\nbody.access-control-mode #addRecordPanel summary {\n  padding: 11px 14px;\n  color: #255442;\n  font-size: 14px;\n}\nbody.access-control-mode #recordForm {\n  grid-template-columns: repeat(3, minmax(0, 1fr));\n  gap: 10px 14px;\n  margin: 0;\n  padding: 0 14px 14px;\n}\nbody.access-control-mode #recordForm > label { min-width: 0; }\nbody.access-control-mode #recordForm .access-check-grid {\n  grid-column: 1 / -1;\n  grid-template-columns: repeat(auto-fit,minmax(150px,1fr));\n  gap: 5px 9px;\n}\nbody.access-control-mode #recordForm .form-message {\n  grid-column: 1 / -1;\n  margin: 0;\n  min-height: 0;\n}\nbody.access-control-mode #recordForm .form-message:empty { display: none; }\nbody.access-control-mode #recordForm button[type=submit] {\n  justify-self: start;\n  background: #326a57 !important;\n  color: #fff !important;\n}\nbody.access-control-mode #tablePage > .table-wrap {\n  grid-row: 3;\n  min-height: 0;\n  min-width: 0;\n  border-radius: 14px;\n  scrollbar-gutter: stable;\n}\nbody.hrms-showroom.access-control-mode #tablePage .access-control-table {\n  min-width: 1000px !important;\n  width: 100% !important;\n  table-layout: fixed !important;\n}\nbody.access-control-mode #tablePage .access-control-table :is(th,td) {\n  padding: 8px 7px !important;\n  text-align: left !important;\n  white-space: normal !important;\n  overflow-wrap: anywhere;\n  font-size: 13px !important;\n  line-height: 1.35 !important;\n  vertical-align: middle;\n}\nbody.access-control-mode #tablePage .access-control-table th { z-index: 2; font-size: 12px !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(1) { width: 5% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(2) { width: 11% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(3) { width: 16% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(4) { width: 14% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(5) { width: 12% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(6) { width: 25% !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(7) { width: 7% !important; min-width: 0 !important; }\nbody.access-control-mode #tablePage .access-control-table :is(th,td):nth-child(8) { width: 10% !important; min-width: 0 !important; }\nbody.access-control-mode #tablePage .access-control-table :is(.readonly-cell,.table-select,.table-input) {\n  width: 100% !important;\n  min-width: 0 !important;\n  max-width: none !important;\n  padding: 6px !important;\n  font-size: 13px !important;\n  color: #203a30;\n}\nbody.access-control-mode #tablePage .access-control-table .table-access-grid {\n  grid-template-columns: repeat(2,minmax(0,1fr)) !important;\n  gap: 2px 8px !important;\n}\nbody.access-control-mode #tablePage .access-control-table .access-check {\n  display: flex !important;\n  align-items: center;\n  gap: 5px !important;\n  font-size: 12px !important;\n  line-height: 1.25 !important;\n}\nbody.access-control-mode #tablePage .access-control-table .access-check input[type=checkbox] {\n  accent-color: #326a57;\n  flex: 0 0 14px !important;\n  width: 14px !important;\n  height: 14px !important;\n  min-width: 14px !important;\n  min-height: 14px !important;\n  max-width: 14px !important;\n  max-height: 14px !important;\n  margin: 0 !important;\n}\nbody.access-control-mode #tablePage .access-control-table [data-save-access] {\n  min-width: 0 !important;\n  max-width: 100% !important;\n  width: auto !important;\n  height: auto !important;\n  min-height: 34px !important;\n  padding: 6px 8px !important;\n  border-radius: 9px !important;\n  background: #326a57 !important;\n  color: #fff !important;\n  font-size: 12px !important;\n}\n@media (min-width: 1000px) and (min-height: 650px) {\n  body.hrms-showroom.access-control-mode #appView:not([hidden]) { height: 100dvh; }\n  body.hrms-showroom.access-control-mode .workspace {\n    display: flex;\n    flex-direction: column;\n    height: 100%;\n    min-height: 0;\n  }\n  body.hrms-showroom.access-control-mode .workspace > .topbar { flex-shrink: 0; }\n  body.hrms-showroom.access-control-mode #tablePage:not([hidden]) { flex: 1; min-height: 0; }\n  body.access-control-mode #addRecordPanel[open] {\n    max-height: min(45dvh, 340px);\n    overflow: auto;\n  }\n  body.access-control-mode #addRecordPanel[open] summary {\n    position: sticky;\n    top: 0;\n    z-index: 1;\n    background: #f6fbf8;\n  }\n}\n@media (max-width: 999px), (max-height: 649px) {\n  body.access-control-mode #tablePage > .table-wrap { max-height: 65dvh; }\n}\n@media (max-width: 640px) {\n  body.access-control-mode #summaryCards .metric-card { padding: 8px; }\n  body.access-control-mode #summaryCards .metric-card span { font-size: 12px; }\n  body.access-control-mode #recordForm { grid-template-columns: minmax(0,1fr); }\n}\n";
  document.head.append(style);

  const renderAccess = renderAccessControlPage;
  renderAccessControlPage = async function () {
    const panel = document.getElementById('addRecordPanel');
    const table = document.getElementById('dataTable');
    const wasOpen = panel.open && table.closest('.table-wrap').getAttribute('aria-label') === 'Access profiles';

    await renderAccess();
    if (state.page !== 'access_control' || !isSuperUser()) return;

    document.getElementById('summaryCards').className = 'summary-grid';
    document.getElementById('pageTools').replaceChildren();
    document.getElementById('leavePolicyFooter').replaceChildren();
    const tableWrap = table.closest('.table-wrap');
    tableWrap.hidden = false;
    tableWrap.tabIndex = 0;
    tableWrap.setAttribute('aria-label', 'Access profiles');
    panel.querySelector('summary').textContent = 'Add access profile';
    panel.open = wasOpen;
  };
})();

(() => {
  const permissionByPage = {
    employees: 'can_view_employee_master',
    attendance: 'can_view_attendance',
    leave_management: 'can_manage_leave',
    documents: 'can_view_documents',
    tasks: 'can_manage_tasks'
  };
  const roleOnlyPages = new Set(['payroll', 'pc_documentation', 'access_control']);
  const slipPermission = 'can_view_factory_salary_slips';
  const timesheetPermission = 'can_view_monthly_timesheet';
  const timesheetPage = { key: 'monthly_timesheet', label: 'Monthly Timesheet' };
  const slipPage = { key: 'factory_salary_slips', label: 'Factory Worker Salary Slips' };
  pages.splice(Math.max(0, pages.findIndex(page => page.key === 'payroll') + 1), 0, slipPage, timesheetPage);

  const canViewPreviousPage = canViewPage;
  canViewPage = function (page) {
    if (page?.key === timesheetPage.key) {
      return Boolean(state.session && !isSuperUser() && state.portalUser?.is_active && state.portalUser?.[timesheetPermission]);
    }
    if (page?.key === slipPage.key) {
      return Boolean(state.session && !isSuperUser() && state.portalUser?.is_active !== false && state.portalUser?.[slipPermission]);
    }
    return canViewPreviousPage(page);
  };

  const showPreviousPage = showPage;
  const todayForTimesheet = () => new Intl.DateTimeFormat('en-CA', {timeZone:'Asia/Dubai', year:'numeric', month:'2-digit', day:'2-digit'}).format(new Date()).slice(0, 7);
  let slipMonth;
  let timesheetMonth;
  showPage = async function (key) {
    if (key === timesheetPage.key) {
      if (!canViewPage(timesheetPage)) return showPreviousPage('dashboard');
      timesheetMonth ||= todayForTimesheet();
      state.page = key;
      renderShell();
      $('#tablePage').hidden = true;
      $('#dashboard').hidden = false;
      $('#pageTitle').textContent = timesheetPage.label;
      setTopActions();
      window.renderPayrollTimesheet(timesheetMonth, value => {
        timesheetMonth = value;
        return showPage(key);
      });
      return;
    }
    if (key !== slipPage.key) return showPreviousPage(key);
    if (!canViewPage(slipPage)) return showPreviousPage('dashboard');
    if (!slipMonth) {
      const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit' }).format(new Date());
      const month = new Date(today + '-01T12:00:00Z');
      month.setUTCMonth(month.getUTCMonth() - 1);
      slipMonth = month.toISOString().slice(0, 7);
    }
    state.page = key;
    renderShell();
    $('#tablePage').hidden = true;
    const panel = $('#dashboard');
    panel.hidden = false;
    $('#pageTitle').textContent = 'Salary Slips';
    setTopActions();
    await window.CitiSalarySlips.render({
      month: slipMonth,
      readOnly: true,
      drawTabs() {},
      active: () => state.page === key && canViewPage(slipPage),
      onMonth(value) { slipMonth = value; return showPage(key); }
    });
  };
  const profilesByEmail = new Map();
  const showAccess = renderAccessControlPage;
  const buildNewProfile = accessFormPayload;
  const buildExistingProfile = existingAccessPayload;
  const emailKey = value => String(value || '').trim().toLowerCase();
  const activeFields = () => visibleAccessPermissionFields.map(field => field.key);

  fetchAccessProfiles = async function () {
    const { data: profiles, error } = await client.rpc('get_hrms_access_profiles');
    if (error) throw error;
    profilesByEmail.clear();
    profiles.forEach(profile => profilesByEmail.set(emailKey(profile.email), profile));
    return profiles;
  };

  renderAccessControlPage = async function () {
    const currentFields = pages.flatMap(page => {
      const key = page.key === timesheetPage.key ? timesheetPermission : page.key === slipPage.key ? slipPermission : permissionByPage[page.key];
      return key ? [{ key, label: page.label }] : [];
    });
    visibleAccessPermissionFields.splice(0, visibleAccessPermissionFields.length, ...currentFields);
    try {
      await showAccess();
    } catch (error) {
      if (state.page !== 'access_control' || !isSuperUser()) return;
      $('#summaryCards').replaceChildren();
      $('#dataTable').closest('.table-wrap').hidden = true;
      $('#addRecordPanel').hidden = true;
      $('#leavePolicyFooter').replaceChildren();
      const status = document.createElement('p');
      status.setAttribute('role', 'alert');
      status.textContent = 'Could not load access profiles. ' + (error.message || 'Please try again.');
      const retry = document.createElement('button');
      retry.type = 'button';
      retry.textContent = 'Retry';
      retry.addEventListener('click', () => renderAccessControlPage(), { once: true });
      $('#pageTools').replaceChildren(status, retry);
      return;
    }
    if (state.page !== 'access_control' || !isSuperUser()) return;

    const form = $('#recordForm');
    form.querySelector('[data-access-field="password"]')?.closest('label')?.remove();
    const message = $('#accessControlMessage');
    message.setAttribute('role', 'status');
    const note = document.createElement('p');
    note.className = 'form-message';
    note.style.gridColumn = '1 / -1';
    const restricted = pages.filter(page => roleOnlyPages.has(page.key)).map(page => page.label);
    const dashboard = pages.find(page => page.key === 'dashboard')?.label;
    note.textContent = [
      dashboard && dashboard + ' is available to all active profiles.',
      restricted.length && restricted.join(', ') + ' are available to Super Users.'
    ].filter(Boolean).join(' ');
    form.querySelector('.access-check-grid').before(note);
    const requirement = document.createElement('p');
    requirement.className = 'form-message';
    requirement.style.gridColumn = '1 / -1';
    requirement.textContent = 'Enter the team member’s email. HRMS links an existing sign-in or creates one with a unique temporary password.';
    form.prepend(requirement);
    const header = $('#dataTable thead th:nth-child(6)');
    if (header) header.textContent = 'Tab permissions';
  };

  accessFormPayload = function (form) {
    const payload = buildNewProfile(form);
    delete payload.password;
    const role = form.querySelector('[data-access-field="role"]').value;
    payload[slipPermission] = Boolean(form.querySelector('[data-access-permission="' + slipPermission + '"]')?.checked);
    payload[timesheetPermission] = Boolean(form.querySelector('[data-access-permission="' + timesheetPermission + '"]')?.checked);
    const displayed = activeFields();
    for (const field of accessPermissionFields) {
      if (!displayed.includes(field.key)) {
        delete payload[field.key];
        continue;
      }
      const checkbox = form.querySelector('[data-access-permission="' + field.key + '"]');
      payload[field.key] = role === 'Super User' || Boolean(checkbox?.checked);
    }
    return payload;
  };

  existingAccessPayload = function (row) {
    const payload = buildExistingProfile(row);
    payload[slipPermission] = Boolean(row.querySelector('[data-existing-access-permission="' + slipPermission + '"]')?.checked);
    payload[timesheetPermission] = Boolean(row.querySelector('[data-existing-access-permission="' + timesheetPermission + '"]')?.checked);
    const previous = profilesByEmail.get(emailKey(payload.email));
    const displayed = activeFields();
    for (const field of accessPermissionFields) {
      if (!displayed.includes(field.key)) payload[field.key] = Boolean(previous?.[field.key]);
    }
    return payload;
  };

  createAccessProfile = async function (form) {
    const button = form.querySelector('button[type="submit"]');
    if (button.disabled) return;
    if (!isSuperUser()) throw new Error('Only a Super User can create access profiles.');
    if (!client) throw new Error('HRMS could not connect. Refresh the page and try again.');
    const payload = accessFormPayload(form);
    if (!payload.team_member_id || !payload.team_member_name || !payload.email) {
      throw new Error('Enter the team member ID, name, and registered email.');
    }
    if (profilesByEmail.has(emailKey(payload.email))) {
      throw new Error('A profile already exists for this email. Edit it in the profile list.');
    }

    const message = $('#accessControlMessage');
    message.classList.remove('error', 'success');
    message.textContent = 'Saving access profile…';
    button.disabled = true;
    try {
      const { data, error } = await client.functions.invoke('provision-hrms-sign-in', { body: { profile: payload } });
      if (error) {
        const response = error.context instanceof Response ? await error.context.json().catch(() => null) : null;
        throw new Error(response?.error || 'Could not create the sign-in and profile. Try again.');
      }
      if (data?.temporaryPassword) showHrmsTemporaryPassword(payload.email, data.temporaryPassword);
      profilesByEmail.set(emailKey(payload.email), payload);
      form.reset();
      if (state.page === 'access_control') await renderAccessControlPage();
      if (state.page !== 'access_control') return;
      const status = $('#accessControlMessage');
      if (status && !$('#addRecordPanel').hidden) {
        status.textContent = 'Access profile saved for ' + payload.email + '.';
        status.classList.add('success');
      } else {
        const notice = document.createElement('p');
        notice.setAttribute('role', 'status');
        notice.textContent = 'Access profile saved. Retry to refresh the list.';
        $('#pageTools').prepend(notice);
      }
    } finally {
      button.disabled = false;
    }
  };

  updateAccessProfile = async function (row, button) {
    if (button?.disabled) return;
    if (!isSuperUser()) throw new Error('Only a Super User can update access profiles.');
    if (!client) throw new Error('HRMS could not connect. Refresh the page and try again.');
    const payload = existingAccessPayload(row);
    const email = emailKey(payload.email);
    const previous = profilesByEmail.get(email);
    if (!previous) throw new Error('This profile is missing from the current list. Reopen Access Control and try again.');
    const isOwnProfile = email === emailKey(normalizedEmail());
    if (isOwnProfile && (payload.role !== 'Super User' || !payload.is_active)) {
      throw new Error('Your own profile must stay active with Super User access while signed in.');
    }
    const label = button?.textContent || 'Save Access';
    if (button) {
      button.disabled = true;
      button.textContent = 'Saving…';
    }
    let saved = false;
    try {
      const rpcPayload = Object.fromEntries(Object.entries(payload).map(([key, value]) => ['p_' + key, value]));
      const rpc = await client.rpc('update_admin_portal_user_access', rpcPayload);
      if (rpc.error) throw rpc.error;
      profilesByEmail.set(email, { ...previous, ...payload });
      if (isOwnProfile) {
        state.portalUser = { ...state.portalUser, ...payload };
        renderShell();
      }
      if (previous.is_active !== payload.is_active || previous.role !== payload.role) {
        const profiles = [...profilesByEmail.values()];
        const totals = [
          profiles.filter(profile => profile.is_active !== false).length,
          profiles.filter(profile => profile.role === 'Super User').length,
          profiles.filter(profile => profile.role !== 'Super User').length
        ];
        if (state.page === 'access_control') {
          $('#summaryCards').querySelectorAll('.metric-card strong').forEach((value, index) => {
            value.textContent = totals[index];
          });
        }
      }
      saved = true;
      if (button) {
        button.textContent = 'Saved';
        window.setTimeout(() => {
          button.disabled = false;
          button.textContent = label;
        }, 900);
      }
    } finally {
      if (!saved && button) {
        button.disabled = false;
        button.textContent = label;
      }
    }
  };
})();

function openHrmsAccountDialog(title, markup) {
  const dialog = document.createElement('dialog');
  dialog.setAttribute('aria-label', title);
  dialog.style.cssText = 'width:min(460px,calc(100% - 24px));border:1px solid #fff;border-radius:18px;padding:22px;background:#f6fbf8;color:#203a30';
  dialog.innerHTML = markup;
  document.body.append(dialog);
  dialog.addEventListener('close', () => dialog.remove(), { once: true });
  dialog.showModal();
  return dialog;
}

function showHrmsTemporaryPassword(email, password) {
  const dialog = openHrmsAccountDialog('New HRMS sign-in', `
    <h2>New HRMS sign-in</h2>
    <p id="hrmsProvisionedEmail"></p>
    <label>Temporary password
      <input type="text" readonly autocomplete="off" spellcheck="false" id="hrmsTemporaryPassword">
    </label>
    <p>Share this password privately with the team member. They can change it after signing in.</p>
    <form method="dialog"><button type="submit">Done</button></form>
  `);
  dialog.querySelector('#hrmsProvisionedEmail').textContent = email;
  dialog.querySelector('#hrmsTemporaryPassword').value = password;
}

function changeHrmsPassword() {
  const dialog = openHrmsAccountDialog('Change password', `
    <h2>Change password</h2>
    <form class="login-form">
      <label>Current password<input name="current" type="password" autocomplete="current-password" required></label>
      <label>New password<input name="next" type="password" autocomplete="new-password" minlength="8" required></label>
      <label>Confirm new password<input name="confirm" type="password" autocomplete="new-password" minlength="8" required></label>
      <p class="form-message" role="status"></p>
      <button type="submit">Save new password</button>
      <button type="button">Close</button>
    </form>
  `);
  const form = dialog.querySelector('form');
  const status = form.querySelector('[role="status"]');
  const submit = form.querySelector('[type="submit"]');
  form.querySelector('[type="button"]').addEventListener('click', () => dialog.close());
  form.addEventListener('submit', async event => {
    event.preventDefault();
    if (submit.disabled) return;
    const next = form.elements.next.value;
    if (next !== form.elements.confirm.value) {
      status.textContent = 'The new passwords do not match.';
      return;
    }
    status.textContent = 'Saving password…';
    submit.disabled = true;
    try {
      const { error } = await client.auth.updateUser({ password: next, current_password: form.elements.current.value });
      if (error) throw error;
      form.reset();
      status.textContent = 'Password updated.';
    } catch (error) {
      status.textContent = error.message || 'Could not change your password.';
    } finally {
      submit.disabled = false;
    }
  });
}

(() => {
  const actions = document.querySelector('.workspace-actions');
  if (!actions) return;
  const button = document.createElement('button');
  button.type = 'button';
  button.id = 'hrmsChangePassword';
  button.textContent = 'Change password';
  button.style.cssText = 'width:auto;min-height:32px;height:auto;aspect-ratio:auto;border:1px solid #fff;border-radius:11px;padding:5px 10px;background:#ffffffd9;color:#345346;font-size:13px;white-space:nowrap;margin-inline-end:6px';
  button.addEventListener('click', changeHrmsPassword);
  actions.insertBefore(button, document.querySelector('#refreshButton'));
})();




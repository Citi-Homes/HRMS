/* Employee-scoped leave with snapshotted, sequential approvals. */
(() => {
  const samarpan = () => normalizedEmail() === 'samarpan@citihomes.ae';
  let managers = [], choices = [], managerOwner = '', request = 0;
  const own = employee => String(employee?.employee_id || '').trim().toLowerCase() === String(state.portalUser?.team_member_id || '').trim().toLowerCase();
  const findChoice = value => choices.find(e => [e.employee_id,e.name,employeeDisplay(e)].some(v => normalizePerson(v) === normalizePerson(value)));
  const allowedTable = canViewTable;
  canViewTable = table => {
    if (isSuperUser()) return allowedTable(table);
    if (!state.session || !state.portalUser?.is_active) return false;
    if (['employees','leave_management'].includes(table)) return true;
    return samarpan() ? false : allowedTable(table);
  };
  const allowedPage = canViewPage;
  canViewPage = page => !isSuperUser() && samarpan()
    ? ['dashboard','leave_management'].includes(page.key) : allowedPage(page);
  canRequestLeave = () => Boolean(state.session && state.portalUser?.is_active);
  const exportTable = canExportTable;
  canExportTable = table => table === 'leave_management' ? isSuperUser() : exportTable(table);
  const visible = rowVisibleByHierarchy;
  rowVisibleByHierarchy = (table,row) => {
    if (isSuperUser()) return true;
    if (table === 'employees') return own(row);
    if (table === 'leave_management') return true; // Database applies ownership and manager scope.
    if (table === 'documents') {
      const me=(state.rows.employees || []).find(own);
      return me && [me.employee_id,me.name,employeeDisplay(me)].some(v=>normalizePerson(v)===normalizePerson(row.employee));
    }
    return visible(table,row);
  };
  const getRows = fetchRows;
  fetchRows = async table => {
    if (table === 'employees' && isSuperUser()) {
      const result=await client.rpc('get_line_manager_options');
      if (result.error) throw result.error;
      managers=result.data || [];
      managerOwner=normalizedEmail();
    }
    return getRows(table);
  };
  const renderEmployeeTable = renderTablePage;
  renderTablePage = page => {
    if(page.table==='employees' && isSuperUser() && managerOwner!==normalizedEmail()){
      const email=normalizedEmail();
      client.rpc('get_line_manager_options').then(result=>{
        if(state.page!=='employees' || normalizedEmail()!==email) return;
        if(result.error){document.querySelector('#pageTools').textContent=result.error.message;return;}
        managers=result.data || [];managerOwner=email;renderEmployeeTable(page);
      });
      return;
    }
    renderEmployeeTable(page);
  };
  if (!columns.employees.includes('line_manager_email')) columns.employees.splice(columns.employees.indexOf('designation')+1,0,'line_manager_email');
  const control = fieldControl;
  fieldControl = (column,value,editable=canEdit()) => {
    if (column !== 'line_manager_email') return control(column,value,editable);
    if (!editable || !isSuperUser()) return '<span class="readonly-cell">'+escapeHtml(value || 'Direct final approval')+'</span>';
    return '<select data-field="line_manager_email" aria-label="Line manager"><option value="">No line manager — direct final approval</option>'+managers.map(m=>'<option value="'+escapeHtml(m.email)+'"'+(m.email===value?' selected':'')+'>'+escapeHtml(m.name+' · '+m.email)+'</option>').join('')+'</select>';
  };
  const readRow = rowFromElement;
  rowFromElement = element => {
    const row=readRow(element),manager=element.querySelector('[data-field="line_manager_email"]');
    if (manager && isSuperUser()) row.line_manager_email=manager.value || null;
    return row;
  };
  function managerRequired(container) {
    const manager=container?.querySelector('[data-field="line_manager_email"]');
    if (!manager || !isSuperUser()) return;
    const factory=container.querySelector('[data-field="employee_category"]')?.value==='Team Members (Factory Workers)';
    manager.required=factory;
    if (factory && !manager.value) manager.value='samarpan@citihomes.ae';
  }
  const form = renderForm;
  renderForm = page => {form(page); if(page.table==='employees') managerRequired(document.querySelector('#recordForm'));};
  document.addEventListener('change',event=>{
    if(event.target.matches('[data-field="employee_category"]')) managerRequired(event.target.closest('tr,form'));
  });
  const employeeFor = employeeForLeave;
  employeeForLeave = value => (state.page==='leave_management' && findChoice(value)) || employeeFor(value);
  const employeeOptions = visibleEmployeeOptions;
  visibleEmployeeOptions = () => state.page==='leave_management' ? choices.map(employeeDisplay) : employeeOptions();
  const balanceFor = leaveBalanceForEmployee;
  leaveBalanceForEmployee = (value,excludingId,asOfValue=null) => {
    const e=state.page==='leave_management' && findChoice(value);
    if (!e) return balanceFor(value,excludingId,asOfValue);
    const excluded=excludingId && (state.rows.leave_management || []).find(r=>String(r.id)===String(excludingId) && r.approval_status==='Approved' && r.leave_type==='Annual Leave');
    const used=Math.max(0,Number(e.used || 0)-Number(excluded?.requested_days || 0));
    const asOf=asOfValue ? parseAppDate(asOfValue) : null;
    const accrued=asOf && e.joining_date ? annualAccruedDays(e.joining_date,asOf) : Number(e.accrued || 0);
    return {employee:e,accrued,used,remaining:Math.max(0,Number(accrued || 0)-used)};
  };
  const probation = probationInfoForEmployee;
  probationInfoForEmployee = (value,asOfValue=null) => {
    const e=state.page==='leave_management' && findChoice(value);
    if (!e) return probation(value,asOfValue);
    const asOf=asOfValue ? parseAppDate(asOfValue) : parseAppDate(todayIso());
    const completed=e.probation_completion_date ? parseAppDate(e.probation_completion_date)<=asOf : Boolean(e.probation_completed);
    return {record:e,completed,status:completed?'Completed':'Under Probation',completionDate:e.probation_completion_date || null,source:'Employee Master'};
  };
  canApproveLeaveRow = row => row.approval_stage==='manager'
    ? row.line_manager_email===normalizedEmail()
    : row.approval_stage==='final' && isSuperUser() && row.final_approver_email===normalizedEmail();
  updateLeaveApproval = async (id,status) => {
    const row=(state.rows.leave_management || []).find(r=>String(r.id)===String(id));
    if (!row || !canApproveLeaveRow(row)) throw Error('This leave is awaiting another approver.');
    let reason=null;
    if(status==='Rejected'){
      reason=prompt('Reason for rejecting this leave request:');
      if(reason===null) return;
      if(!reason.trim()) throw Error('A rejection reason is required.');
    }
    const result=await client.rpc('decide_leave_request',{p_leave_id:Number(id),p_decision:status,p_reason:reason,p_expected_stage:row.approval_stage});
    if(result.error) throw result.error;
    state.rows.leave_management=await fetchRows('leave_management');
    await showPage('leave_management');
    return result.data;
  };
  const renderLeave = renderLeaveManagementPage;
  renderLeaveManagementPage = async (page,rows) => {
    const serial=++request,email=normalizedEmail();
    document.querySelector('#pageTitle').textContent=page.label;
    document.querySelector('#pageTools').textContent='Loading your leave records…';
    document.querySelector('#dataTable').innerHTML='';
    const result=await client.rpc('get_leave_employee_options_v2');
    if(serial!==request || state.page!=='leave_management' || normalizedEmail()!==email) return;
    if(result.error){document.querySelector('#pageTools').textContent=result.error.message;return;}
    choices=result.data || [];
    renderLeave(page,rows);
    const note=document.createElement('p');note.className='viewer-notice';
    note.textContent=isSuperUser()?'Line manager approval → your final approval → approved leave. Pending requests retain their original approver.':samarpan()?'View your own leave and leave for your assigned team. Your approval forwards a request for final approval.':'Only your own leave records are visible.';
    document.querySelector('#pageTools').append(note);
    const pending=rows.filter(r=>['manager','final'].includes(r.approval_stage)).length;
    const summary=document.querySelector('#summaryCards');
    if(summary.lastElementChild) summary.lastElementChild.innerHTML='<span>Pending Approval</span><strong>'+pending+'</strong>';
    for(const tr of document.querySelectorAll('#dataTable tbody tr[data-id]')){
      const row=rows.find(r=>String(r.id)===tr.dataset.id);if(!row) continue;
      const status=tr.children[9];
      if(status){
        const details=document.createElement('small');details.style.display='block';details.style.marginTop='6px';
        details.textContent=(row.approval_stage==='manager'?'With line manager: '+row.line_manager_email:row.approval_stage==='final'?'With final approver: '+row.final_approver_email:'')+
          (row.manager_approved_by?' · Line manager approved by '+row.manager_approved_by+' on '+new Date(row.manager_approved_at).toLocaleString():'')+
          (row.approved_by?' · '+(row.approval_stage==='rejected'?'Rejected':'Final approved')+' by '+row.approved_by+' on '+new Date(row.approved_at).toLocaleString():'')+
          (row.rejection_reason?' · Reason: '+row.rejection_reason:'');status.append(details);
      }
      const approve=tr.querySelector('[data-approve-leave]');
      if(approve) approve.textContent=row.approval_stage==='manager'?'Approve & forward':'Final approve';
    }
  };
})();

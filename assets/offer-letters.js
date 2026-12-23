/* Citi Homes offer letter production. Word output is edited from the retained template. */
(() => {
  'use strict';
  const api = window.CitiOfferProduction = {};
  const templateVersion = '75001fa0a26fb034290786884741b99a0753ef5ef650120ad71137cbbe686236';
  const scriptBase = new URL('.', document.currentScript.src);
  const category = 'Team Members (Factory Workers)';
  const address = 'Umm Al Quwain, United Arab Emirates';
  const wordType = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const scripts = new Map();
  const html = value => String(value ?? '').replace(/[&<>"']/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[character]));
  const money = value => Number(value).toLocaleString('en-GB', { minimumFractionDigits: 0, maximumFractionDigits: 2 });
  const dateLabel = value => new Date(value + 'T12:00:00Z').toLocaleDateString('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' });
  const today = () => new Intl.DateTimeFormat('en-CA', { timeZone: 'Asia/Dubai', year: 'numeric', month: '2-digit', day: '2-digit' }).format(new Date());
  const allowed = () => Boolean(state.session && isSuperUser());
  let selected = false;
  let showDeleted = false;
  let owner;
  let root;
  let record = null;
  let busy = false;
  let previewRequest = 0;
  let preview = null;
  let dirty = false;
  let templatePromise;
  let values = defaults();

  function addMonth(date) {
    if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) return '';
    const [year, month, day] = date.split('-').map(Number);
    const target = new Date(Date.UTC(year, month, 1));
    const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
    target.setUTCDate(Math.min(day, last));
    return target.toISOString().slice(0, 10);
  }

  function defaults() {
    const issue = today();
    return { full_name: '', category, address, offer_date: issue, joining_date: addMonth(issue), joining_manual: false,
      job_title: '', department: 'Production', reporting_to: 'Manager Operations', gross: '', basic: '', allowance: '',
      post_probation_salary: '', edit_breakdown: false, overtime_eligible: false };
  }

  function active() { return allowed() && root?.isConnected && state.page === 'pc_documentation' && selected; }
  function message(text, error = false) {
    if (!active()) return;
    const target = root.querySelector('#offerStatus');
    target.textContent = text;
    target.classList.toggle('of-error', error);
  }
  function syncOwner() {
    const user = state.session?.user?.id;
    if (owner !== user) {
      owner = user; record = null; values = defaults(); dirty = false; selected = false; showDeleted = false; preview = null;
    }
  }

  api.isSelected = () => { syncOwner(); return selected; };
  api.navigation = host => {
    const nav = document.createElement('div');
    nav.className = 'of-tabs';
    nav.setAttribute('role', 'group');
    nav.setAttribute('aria-label', 'P&C Documentation');
    nav.innerHTML = '<button type="button" data-offer-view="documents" aria-pressed="' + !selected + '">Official Documents</button>' +
      '<button type="button" data-offer-view="offers" aria-pressed="' + selected + '">Offer Letter Production</button>';
    host.prepend(nav);
  };

  function loadScript(name, url, available) {
    if (available()) return Promise.resolve();
    if (!scripts.has(name)) {
      scripts.set(name, new Promise((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url; script.crossOrigin = 'anonymous';
        const timeout = window.setTimeout(() => failed(), 25000);
        const failed = () => {
          window.clearTimeout(timeout); script.remove(); scripts.delete(name);
          reject(new Error('Document tools could not load. Check the connection and try again.'));
        };
        script.onerror = failed;
        script.onload = () => { window.clearTimeout(timeout); available() ? resolve() : failed(); };
        document.head.append(script);
      }));
    }
    return scripts.get(name);
  }

  async function zipTools() {
    await loadScript('zip', 'https://cdn.jsdelivr.net/npm/jszip@3.10.1/dist/jszip.min.js', () => Boolean(window.JSZip));
  }
  async function previewTools() {
    await zipTools();
    await loadScript('preview', 'https://cdn.jsdelivr.net/npm/docx-preview@0.3.7/dist/docx-preview.min.js', () => Boolean(window.docx?.renderAsync));
  }
  async function template() {
    if (!templatePromise) templatePromise = (async () => {
      const response = await fetch(new URL('factory-offer-a4-letterhead.docx', scriptBase));
      if (!response.ok) throw new Error('The offer template could not load. Try again.');
      const bytes = await response.arrayBuffer();
      const digest = await crypto.subtle.digest('SHA-256', bytes);
      const actual = Array.from(new Uint8Array(digest), value => value.toString(16).padStart(2, '0')).join('');
      if (actual !== templateVersion) throw new Error('The offer template version does not match. Reload HRMS.');
      return bytes;
    })().catch(error => { templatePromise = null; throw error; });
    return templatePromise;
  }

  const xmlText = value => String(value).replace(/[&<>]/g, character => ({'&':'&amp;','<':'&lt;','>':'&gt;'}[character]));
  const decodeXml = value => value.replace(/&(#x[0-9a-f]+|#\d+|amp|lt|gt|quot|apos);/gi, (_, entity) => {
    if (entity[0] === '#') return String.fromCodePoint(entity[1].toLowerCase() === 'x' ? parseInt(entity.slice(2), 16) : Number(entity.slice(1)));
    return {amp:'&',lt:'<',gt:'>',quot:'"',apos:"'"}[entity.toLowerCase()];
  });

  function replaceParagraph(xml, needle, replacement, paragraphIndex) {
    let currentParagraph = -1;
    let hits = 0;
    const result = xml.replace(/<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>/g, paragraph => {
      currentParagraph++;
      if (currentParagraph !== paragraphIndex) return paragraph;
      const matches = [...paragraph.matchAll(/(<w:t(?:\s[^>]*)?>)([\s\S]*?)(<\/w:t>)/g)];
      const texts = matches.map(match => decodeXml(match[2]));
      const joined = texts.join('');
      const start = joined.indexOf(needle);
      if (start === -1) return paragraph;
      if (joined.indexOf(needle, start + needle.length) !== -1) throw new Error('Offer template has an ambiguous field.');
      hits++;
      const end = start + needle.length;
      let position = 0;
      const edits = [];
      texts.forEach((text, index) => {
        const last = position + text.length;
        if (last > start && position < end) {
          const before = text.slice(0, Math.max(0, start - position));
          const after = text.slice(Math.min(text.length, end - position));
          const inserted = position <= start && start < last ? replacement : '';
          const match = matches[index];
          edits.push({ start: match.index + match[1].length, end: match.index + match[1].length + match[2].length, text: xmlText(before + inserted + after) });
        }
        position = last;
      });
      for (const edit of edits.reverse()) paragraph = paragraph.slice(0, edit.start) + edit.text + paragraph.slice(edit.end);
      return paragraph;
    });
    if (hits !== 1) throw new Error('The offer template field could not be located once: ' + needle);
    return result;
  }

  function fillXml(xml, offer) {
    const replacements = [
      [1, 'Current Date', dateLabel(offer.offer_date)], [3, 'Mr. Name', offer.full_name],
      [16, 'Title', offer.job_title], [19, 'Production', offer.department],
      [22, 'Date after one month of current date', dateLabel(offer.joining_date)],
      [25, 'Manager Operations', offer.reporting_to],
      [45, 'Manual Update (60% of gross)', money(offer.basic)], [47, 'Manual Update (40% of gross)', money(offer.allowance)],
      [49, 'Manual Gross', money(offer.gross)], [51, 'Amount (Manual Update)', money(offer.post_probation_salary)],
      [54, 'This Sentence require confirmation. ', ''],
      [96, 'Name of the candidate', offer.full_name]
    ];
    // The job title placeholder is its own paragraph. Other words containing "Title" are excluded.
    for (const [index, needle, replacement] of replacements) xml = replaceParagraph(xml, needle, replacement, index);
    if (!offer.overtime_eligible) xml = replaceParagraph(xml, ' (Overtime, if required, will be compensated according to UAE Labor Law.)', '', 54);
    return xml;
  }

  async function buildDocx(bytes, offer) {
    await zipTools();
    const zip = await window.JSZip.loadAsync(bytes);
    const source = await zip.file('word/document.xml').async('string');
    zip.file('word/document.xml', fillXml(source, offer));
    return zip.generateAsync({ type: 'uint8array', compression: 'DEFLATE', mimeType: wordType });
  }

  function readValues() {
    const form = root.querySelector('#offerForm');
    const get = name => form.elements.namedItem(name);
    const result = {
      ...values, full_name: get('full_name').value.trim(), offer_date: get('offer_date').value,
      joining_date: get('joining_date').value, job_title: get('job_title').value.trim(),
      department: get('department').value.trim(), reporting_to: get('reporting_to').value.trim(),
      category, address, overtime_eligible: get('overtime_eligible').checked, edit_breakdown: get('edit_breakdown').checked
    };
    for (const name of ['gross','basic','allowance','post_probation_salary']) {
      const value = get(name).value;
      result[name] = value === '' ? '' : Number(value);
    }
    return result;
  }

  function validate(offer) {
    const form = root.querySelector('#offerForm');
    if (!form.reportValidity()) throw new Error('Complete the required fields.');
    const cents = amount => Math.round(Number(amount) * 100);
    if (cents(offer.basic) + cents(offer.allowance) !== cents(offer.gross)) throw new Error('Basic salary and allowance must equal the total package.');
    if (offer.joining_date < offer.offer_date) throw new Error('Joining date must be on or after the offer date.');
    return offer;
  }

  function applyForm() {
    const form = root.querySelector('#offerForm');
    for (const [name, value] of Object.entries(values)) {
      const field = form.elements.namedItem(name);
      if (!field) continue;
      if (field.type === 'checkbox') field.checked = Boolean(value); else field.value = value;
    }
    const locked = record && record.status !== 'Draft';
    for (const field of form.elements) {
      if (field.type !== 'button' && field.type !== 'submit') field.disabled = Boolean(locked);
    }
    for (const name of ['basic', 'allowance']) form.elements.namedItem(name).readOnly = !values.edit_breakdown;
    root.querySelector('[data-offer-action="save"]').disabled = Boolean(locked);
    root.querySelector('[data-offer-action="issue"]').disabled = Boolean(locked);
    root.querySelector('[data-offer-action="accept"]').hidden = record?.status !== 'Issued';
    root.querySelector('[data-offer-action="employee"]').hidden = record?.status !== 'Accepted';
    root.querySelector('#offerRecord').textContent = record ? reference(record) + ' · ' + record.status : 'New offer · Draft';
  }

  function reference(row) { return 'CH-OFFER-' + String(row.record_number).padStart(5, '0'); }
  function base64(bytes) {
    let binary = '';
    for (let index = 0; index < bytes.length; index += 16384) binary += String.fromCharCode(...bytes.subarray(index, index + 16384));
    return btoa(binary);
  }
  function fromBase64(text) { return Uint8Array.from(atob(text), value => value.charCodeAt(0)); }

  // Word groups matching borders on adjacent paragraphs. The HTML renderer
  // draws each paragraph separately, so collapse those borders for preview
  // and printing only. The native Word package stays untouched.
  function previewLetterheadBorders(xml) {
    const parts = xml.split(/(<w:p(?:\s[^>]*)?>[\s\S]*?<\/w:p>)/g);
    const remove = new Set();
    const border = paragraph => paragraph.match(/<w:pBdr(?:\s[^>]*)?>[\s\S]*?<\/w:pBdr>/)?.[0];
    for (let index = 1; index + 2 < parts.length; index += 2) {
      if (parts[index + 1].trim()) continue;
      const current = border(parts[index]);
      if (!current || current !== border(parts[index + 2])) continue;
      const sides = [...current.matchAll(/<w:(top|bottom|left|right|between|bar)\b/g)].map(match => match[1]);
      if (sides.length !== 1) continue;
      if (sides[0] === 'bottom') remove.add(index);
      if (sides[0] === 'top') remove.add(index + 2);
    }
    for (const index of remove) parts[index] = parts[index].replace(border(parts[index]), '');
    return parts.join('');
  }

  async function previewBytes(bytes) {
    await previewTools();
    const zip = await window.JSZip.loadAsync(bytes);
    for (const name of Object.keys(zip.files).filter(name => /^word\/(header|footer)\d+\.xml$/.test(name))) {
      zip.file(name, previewLetterheadBorders(await zip.file(name).async('string')));
    }
    const image = await fetch(new URL('offer-letterhead-preview.png', scriptBase));
    if (!image.ok) throw new Error('Letterhead preview could not load.');
    zip.file('word/media/image1-preview.png', await image.arrayBuffer());
    for (const name of Object.keys(zip.files).filter(name => /word\/.*\.rels$/.test(name))) {
      const rels = await zip.file(name).async('string');
      if (rels.includes('image1.emf')) zip.file(name, rels.replaceAll('image1.emf', 'image1-preview.png'));
    }
    return zip.generateAsync({ type: 'uint8array' });
  }

  async function renderPreview(bytes, host) {
    const rendered = await previewBytes(bytes);
    const isolated = document.createElement('div');
    const shadow = isolated.attachShadow({ mode: 'open' });
    const content = document.createElement('div');
    content.className = 'of-document-content';
    const body = document.createElement('div');
    const style = document.createElement('div');
    const base = document.createElement('style');
    base.textContent = ':host{all:initial;display:block}@media screen{section.offer-docx{margin:0 auto 16px!important;box-shadow:0 2px 12px #0001}}';
    content.append(base, style, body);
    shadow.append(content);
    isolated.style.visibility = 'hidden';
    host.replaceChildren(isolated);
    const packageZip = await window.JSZip.loadAsync(bytes);
    const pdfLetterhead = packageZip.file('word/media/offer-letterhead-pdf.png');
    await window.docx.renderAsync(rendered, body, style, {
      className: 'offer-docx', inWrapper: false, breakPages: true,
      ignoreWidth: false, ignoreHeight: false, ignoreFonts: false,
      renderHeaders: !pdfLetterhead, renderFooters: !pdfLetterhead, ignoreLastRenderedPageBreak: false,
      useBase64URL: true
    });
    // Keep document-wide fonts and list counters inside the isolated document,
    // including when its contents are copied into the print window.
    style.querySelectorAll('style').forEach(sheet => {
      sheet.textContent = sheet.textContent.replace(/:root\b/g, '.of-document-content');
    });
    if (pdfLetterhead) {
      await document.fonts.ready;
      const background = 'url("data:image/png;base64,' + await pdfLetterhead.async('base64') + '")';
      for (const source of [...body.querySelectorAll('section.offer-docx')]) {
        const blocks = [...source.querySelectorAll(':scope > article')].flatMap(article => [...article.children]);
        let page, article;
        const nextPage = () => {
          page = source.cloneNode(false);
          Object.assign(page.style, {height:source.style.minHeight,maxHeight:source.style.minHeight,boxSizing:'border-box',
            backgroundImage:background,backgroundSize:source.style.width+' '+source.style.minHeight,backgroundRepeat:'no-repeat',
            printColorAdjust:'exact',webkitPrintColorAdjust:'exact'});
          article = document.createElement('article');
          article.style.display = 'flow-root';
          page.append(article);
          source.before(page);
        };
        const overflows = () => article.getBoundingClientRect().bottom > page.getBoundingClientRect().bottom - parseFloat(getComputedStyle(page).paddingBottom) + .5;
        nextPage();
        for (const block of blocks) {
          article.append(block);
          if (overflows() && article.children.length > 1) {
            block.remove(); nextPage(); article.append(block);
          }
          if (overflows()) throw new Error('An offer section is too tall for one page. Please review its content.');
        }
        source.remove();
      }
    }
    isolated.style.visibility = '';
    const firstPage = body.querySelector('section.offer-docx');
    return { node: content, pdfLetterhead: Boolean(pdfLetterhead), paperSize: firstPage ? firstPage.style.width+' '+firstPage.style.minHeight : 'A4' };
  }

  async function showPreview(offer, bytes) {
    const request = ++previewRequest;
    const panel = root;
    message('Preparing the template preview…');
    bytes ||= record?.status !== 'Draft' && record?.docx_base64 ? fromBase64(record.docx_base64) : await buildDocx(await template(), offer);
    if (!active() || panel !== root || request !== previewRequest) return;
    const layout = await renderPreview(bytes, root.querySelector('#offerPreview'));
    if (!active() || panel !== root || request !== previewRequest) return;
    preview = { bytes, signature: JSON.stringify(offer), ...layout };
    message('Preview ready. Review the offer before issuing.');
    return bytes;
  }

  async function save(issue) {
    const offer = validate(readValues());
    let bytes;
    if (issue) {
      if (!preview || preview.signature !== JSON.stringify(offer)) throw new Error('Preview the current offer before issuing.');
      bytes = preview.bytes;
    }
    const { data, error } = await client.rpc('save_hrms_offer_letter', {
      p_id: record?.id || null, p_revision: record?.revision || null,
      p_values: offer, p_issue: issue, p_docx: bytes ? base64(bytes) : null, p_template_version: templateVersion
    });
    if (error) throw error;
    if (!active()) return;
    record = data; values = data.values; dirty = false;
    applyForm();
    message(issue ? reference(data) + ' issued and saved.' : 'Draft saved.');
    await history();
  }

  async function history() {
    const panel = root;
    let query = client.from('hrms_offer_letters')
      .select('id,record_number,status,revision,values,created_at,issued_at,accepted_at')
      .order('created_at', { ascending: false }).order('id', { ascending: false }).limit(100);
    query = showDeleted ? query.not('deleted_at', 'is', null) : query.is('deleted_at', null);
    const { data, error } = await query;
    if (!active() || panel !== root) return;
    const target = root.querySelector('#offerHistory');
    if (error) {
      target.textContent = 'Offer history could not load. ' + error.message;
      return;
    }
    const toggle = '<div class="of-actions"><button type="button" data-offer-action="deleted-view">' + (showDeleted ? 'Back to offer history' : 'Deleted offers') + '</button></div>';
    target.innerHTML = toggle + (data.length ? '<div class="of-table-scroll"><table class="of-history"><thead><tr><th>Reference</th><th>Candidate</th><th>Role</th><th>Offer date</th><th>Status</th><th></th></tr></thead><tbody>' +
      data.map(row => '<tr><td>' + html(reference(row)) + '</td><td>' + html(row.values.full_name) + '</td><td>' + html(row.values.job_title) +
        '</td><td>' + html(dateLabel(row.values.offer_date)) + '</td><td>' + html(row.status) +
        '</td><td><div class="of-row-actions">' + (showDeleted
          ? '<button type="button" data-offer-restore="' + html(row.id) + '" data-offer-revision="' + row.revision + '">Restore</button>'
          : '<button type="button" data-offer-open="' + html(row.id) + '">Open</button><button type="button" class="of-delete" data-offer-delete="' + html(row.id) + '" data-offer-revision="' + row.revision + '">Delete</button>') + '</div></td></tr>').join('') + '</tbody></table></div>'
      : '<p>' + (showDeleted ? 'No deleted offers.' : 'No offers saved yet.') + '</p>');
  }

  async function open(id) {
    if (dirty && !confirm('Discard unsaved changes and open this offer?')) return;
    const { data, error } = await client.from('hrms_offer_letters').select('*').eq('id', id).is('deleted_at', null).single();
    if (error) throw error;
    if (!active()) return;
    record = data; values = data.values; dirty = false; preview = null;
    applyForm();
    root.querySelector('#offerPreview').textContent = 'Preparing saved offer…';
    await showPreview(values);
  }

  async function download() {
    const offer = validate(readValues());
    const bytes = record && record.status !== 'Draft' ? fromBase64(record.docx_base64) : await buildDocx(await template(), offer);
    if (!active()) return;
    const blob = new Blob([bytes], { type: wordType });
    const href = URL.createObjectURL(blob);
    const anchor = document.createElement('a');
    anchor.href = href;
    anchor.download = (record ? reference(record) : 'Draft-Offer') + '-' + offer.full_name.replace(/[^a-z0-9 -]/gi, '').slice(0, 60) + '.docx';
    anchor.click();
    window.setTimeout(() => URL.revokeObjectURL(href), 1000);
  }

  async function print() {
    const offer = validate(readValues());
    if (!preview || preview.signature !== JSON.stringify(offer)) throw new Error('Preview the current offer before printing.');
    const target = window.open('', '_blank');
    if (!target) throw new Error('Allow pop-ups to print or save the offer as PDF.');
    const doc = target.document;
    doc.title = record ? reference(record) : 'Draft Offer Letter';
    doc.head.innerHTML = '<meta charset="utf-8"><style>@page{size:' + preview.paperSize + ';margin:0}html,body{margin:0;padding:0;background:#fff}section.offer-docx{box-shadow:none!important;margin:0!important;break-after:page}section.offer-docx:last-child{break-after:auto}@media print{body{print-color-adjust:exact;-webkit-print-color-adjust:exact}}</style>';
    doc.body.append(doc.importNode(preview.node, true));
    await doc.fonts.ready;
    await Promise.all([...doc.images].map(image => image.complete ? Promise.resolve() : new Promise(resolve => {
      image.addEventListener('load', resolve, {once:true}); image.addEventListener('error', resolve, {once:true});
    })));
    target.focus(); target.print();
  }

  async function prefillEmployee() {
    const offer = record?.values;
    if (record?.status !== 'Accepted') return;
    await showPage('employees');
    document.querySelector('[data-add-employee]')?.click();
    const form = document.getElementById('recordForm');
    const fields = { name: offer.full_name, designation: offer.job_title, joining_date: offer.joining_date, employee_category: category, department: offer.department };
    for (const [name, value] of Object.entries(fields)) {
      const field = form?.querySelector('[data-field="' + name + '"]');
      if (!field) continue;
      if (field.tagName === 'SELECT' && ![...field.options].some(option => option.value === value)) field.add(new Option(value, value));
      field.value = value;
      field.dispatchEvent(new Event('change', { bubbles: true }));
    }
  }

  api.render = async function () {
    syncOwner();
    if (!allowed()) return;
    selected = true;
    document.querySelector('#pageTitle').textContent = 'P&C Documentation';
    setTopActions();
    document.querySelector('#dashboard').hidden = true;
    document.querySelector('#tablePage').hidden = false;
    document.querySelector('#dataTable').closest('.table-wrap').hidden = true;
    document.querySelector('#addRecordPanel').hidden = true;
    document.querySelector('#leavePolicyFooter').replaceChildren();
    document.querySelector('#summaryCards').replaceChildren();
    const host = document.querySelector('#pageTools');
    host.classList.add('of-host');
    host.innerHTML = '<section class="of-layout" id="offerProduction">' +
      '<section class="of-card"><h3>Offer Letter Production</h3><p id="offerRecord">New offer · Draft</p>' +
      '<form id="offerForm"><div class="of-fields">' +
      '<label class="of-wide">Full name<input name="full_name" required minlength="2" maxlength="150" autocomplete="off"></label>' +
      '<p class="of-wide of-address">Umm Al Quwain, United Arab Emirates</p>' +
      '<label>Offer date<input type="date" name="offer_date" required></label>' +
      '<label>Proposed joining date<input type="date" name="joining_date" required></label>' +
      '<label>Job title<input name="job_title" required maxlength="120"></label>' +
      '<label>Department<input name="department" required maxlength="100"></label>' +
      '<label class="of-wide">Reporting to<input name="reporting_to" required maxlength="120"></label>' +
      '<label>Total monthly package (AED)<input name="gross" type="number" min="0.01" max="9999999.99" step="0.01" required></label>' +
      '<label class="of-check"><input name="edit_breakdown" type="checkbox">Edit salary breakdown</label>' +
      '<label>Basic salary (AED)<input name="basic" type="number" min="0.01" max="9999999.99" step="0.01" required></label>' +
      '<label>Other allowance (AED)<input name="allowance" type="number" min="0" max="9999999.99" step="0.01" required></label>' +
      '<label class="of-wide">Post-probation monthly salary (AED)<input name="post_probation_salary" type="number" min="0.01" max="9999999.99" step="0.01" required></label>' +
      '<label class="of-check of-wide"><input name="overtime_eligible" type="checkbox">Overtime eligible</label></div>' +
      '<div class="of-actions"><button type="button" data-offer-action="preview" class="of-primary">Preview offer</button>' +
      '<button type="button" data-offer-action="save">Save draft</button><button type="button" data-offer-action="issue" class="of-primary">Issue offer</button>' +
      '<button type="button" data-offer-action="word">Download Word</button><button type="button" data-offer-action="print">Print / Save PDF</button>' +
      '<button type="button" data-offer-action="accept" hidden>Mark accepted</button><button type="button" data-offer-action="employee" hidden>Add employee</button>' +
      '<button type="button" data-offer-action="new">New offer</button></div></form>' +
      '<p id="offerStatus" role="status" aria-live="polite"></p></section>' +
      '<section class="of-card of-preview-card"><h3>Offer preview</h3><p class="of-note">The Word download uses the original template. Check the print preview before saving a PDF.</p>' +
      '<div id="offerPreview" class="of-preview"><p>Enter the offer details, then select Preview offer.</p></div></section>' +
      '<section class="of-card of-wide"><h3>Offer history</h3><div id="offerHistory">Loading offers…</div></section></section>';
    api.navigation(host);
    root = host.querySelector('#offerProduction');
    applyForm();
    const form = root.querySelector('#offerForm');
    form.addEventListener('submit', event => event.preventDefault());
    form.addEventListener('input', event => {
      if (busy || record?.status && record.status !== 'Draft') return;
      const name = event.target.name;
      if (name === 'joining_date') values.joining_manual = true;
      if (name === 'offer_date' && !values.joining_manual) form.elements.joining_date.value = addMonth(event.target.value);
      if (name === 'gross' || name === 'edit_breakdown') {
        const editable = form.elements.edit_breakdown.checked;
        for (const field of ['basic', 'allowance']) form.elements[field].readOnly = !editable;
        if (!editable) {
          const gross = Math.round(Number(form.elements.gross.value) * 100);
          const basic = Math.round(gross * 0.6);
          form.elements.basic.value = form.elements.gross.value === '' ? '' : (basic / 100).toFixed(2);
          form.elements.allowance.value = form.elements.gross.value === '' ? '' : ((gross - basic) / 100).toFixed(2);
        }
      }
      values = readValues(); dirty = true; previewRequest++;
      message('Changes pending. Preview again to check the updated offer.');
    });
    root.addEventListener('click', async event => {
      const action = event.target.closest('[data-offer-action]')?.dataset.offerAction;
      const id = event.target.closest('[data-offer-open]')?.dataset.offerOpen;
      const deletion = event.target.closest('[data-offer-delete], [data-offer-restore]');
      if ((!action && !id && !deletion) || busy || !active()) return;
      if (deletion?.dataset.offerDelete && !confirm('Delete this offer from history? You can restore it from Deleted offers.')) return;
      if (action === 'new') {
        if (dirty && !confirm('Discard unsaved changes and start a new offer?')) return;
        record = null; values = defaults(); dirty = false; preview = null; previewRequest++;
        applyForm(); root.querySelector('#offerPreview').textContent = 'Enter the offer details, then select Preview offer.'; message('New offer ready.'); return;
      }
      busy = true;
      root.querySelectorAll('button').forEach(button => { button.disabled = true; });
      form.inert = true;
      try {
        if (action === 'deleted-view') { showDeleted = !showDeleted; await history(); }
        if (deletion) {
          const deleted = Boolean(deletion.dataset.offerDelete);
          const offerId = deletion.dataset.offerDelete || deletion.dataset.offerRestore;
          const { error } = await client.rpc('set_hrms_offer_letter_deleted', {p_id:offerId,p_revision:Number(deletion.dataset.offerRevision),p_deleted:deleted});
          if (error) throw error;
          if (!active()) return;
          if (deleted && record?.id === offerId) {
            record = null; values = defaults(); dirty = false; preview = null; previewRequest++;
            root.querySelector('#offerPreview').textContent = 'Enter the offer details, then select Preview offer.';
          }
          message(deleted ? 'Offer deleted. You can restore it from Deleted offers.' : 'Offer restored to history.');
          await history();
        }
        if (id) await open(id);
        if (action === 'preview') { values = validate(readValues()); await showPreview(values); }
        if (action === 'save') await save(false);
        if (action === 'issue') {
          if (confirm('Issue and preserve this offer letter?')) await save(true);
        }
        if (action === 'word') await download();
        if (action === 'print') await print();
        if (action === 'accept' && confirm('Record that the candidate has accepted this offer?')) {
          const {data, error} = await client.rpc('accept_hrms_offer_letter', { p_id: record.id, p_revision: record.revision });
          if (error) throw error;
          if (active()) { record = data; values = data.values; applyForm(); message('Acceptance recorded.'); await history(); }
        }
        if (action === 'employee') await prefillEmployee();
      } catch (error) { message(error.message || 'This action could not be completed.', true); }
      finally {
        busy = false;
        if (active()) {
          root.querySelectorAll('button').forEach(button => { button.disabled = false; });
          form.inert = false;
          applyForm();
        }
      }
    });
    await history();
  };

  document.addEventListener('click', async event => {
    const tab = event.target.closest('[data-offer-view]');
    if (!tab || !allowed() || state.page !== 'pc_documentation' || busy) return;
    if (tab.dataset.offerView === 'documents' && dirty && !confirm('Discard unsaved changes and open Official Documents?')) return;
    values = active() ? readValues() : values;
    selected = tab.dataset.offerView === 'offers';
    if (!selected) { dirty = false; document.querySelector('#pageTools').classList.remove('of-host'); }
    await showPage('pc_documentation');
  });

  api.fillXml = fillXml;
  api.buildDocx = buildDocx;
  api.renderPreview = renderPreview;
  api.previewLetterheadBorders = previewLetterheadBorders;
  api.addMonth = addMonth;
})();


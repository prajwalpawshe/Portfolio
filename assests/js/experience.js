// Client-side experience manager: stores entries in localStorage and renders timeline/documents.
document.addEventListener('DOMContentLoaded', () => {
  const STORAGE_KEY = 'portfolio_experiences_v1';
  const showAdd = document.getElementById('showAdd');
  const addForm = document.getElementById('addForm');
  const cancelAdd = document.getElementById('cancelAdd');
  const expForm = document.getElementById('experienceForm');
  const timelineEl = document.getElementById('timeline');
  const documentsEl = document.getElementById('documents');

  showAdd && showAdd.addEventListener('click', () => { addForm.style.display = 'block'; addForm.scrollIntoView({behavior:'smooth'}); });
  cancelAdd && cancelAdd.addEventListener('click', () => { addForm.style.display = 'none'; expForm.reset(); });

  function readFileAsDataURL(file) {
    return new Promise((res, rej) => {
      if(!file) return res(null);
      const fr = new FileReader();
      fr.onload = () => res(fr.result);
      fr.onerror = () => rej(fr.error);
      fr.readAsDataURL(file);
    });
  }

  function loadEntries(){
    try{
      const raw = localStorage.getItem(STORAGE_KEY);
      return raw ? JSON.parse(raw) : defaultEntries();
    }catch(e){ console.warn(e); return defaultEntries(); }
  }

  function saveEntries(entries){ localStorage.setItem(STORAGE_KEY, JSON.stringify(entries)); }

  function defaultEntries(){
    // Pre-populated with Prajwal's actual experience
    return [
      {
        id: 'e1', company: 'Professional Experience', role: 'Frontend Developer', start: '2024-01', end: '2026-02',
        location: 'Remote/On-site', description: 'Developed responsive web interfaces using HTML5, CSS3, and JavaScript. Implemented modern React components, optimized performance, and collaborated with design teams to deliver pixel-perfect UIs.',
        offer: null, experienceLetter: null
      },
      {
        id: 'e2', company: 'Data Analytics', role: 'Data Analyst', start: '2026-01', end: '2026-06',
        location: 'Mumbai, India', description: 'Analyzed business data using SQL and Power BI. Created interactive dashboards, generated insights from Tableau visualizations, and worked with Excel for advanced data modeling.',
        offer: null, experienceLetter: null
      }
    ];
  }

  function render(){
    const entries = loadEntries();
    renderTimeline(entries);
    renderDocuments(entries);
  }

  function renderTimeline(entries){
    if(!timelineEl) return;
    timelineEl.innerHTML = '';
    entries.slice().reverse().forEach(item => {
      const div = document.createElement('article');
      div.className = 'timeline-item';
      div.innerHTML = `
        <h3>${escapeHtml(item.role)} — ${escapeHtml(item.company)}</h3>
        <time>${escapeHtml(item.start)} — ${escapeHtml(item.end || 'Present')}</time>
        <div class="text-muted small">${escapeHtml(item.location || '')}</div>
        <p>${escapeHtml(item.description || '')}</p>
        <div class="mt-2">
          <button data-id="${item.id}" class="btn btn-sm btn-outline-danger delete-exp">Delete</button>
          <button data-id="${item.id}" data-type="offer" class="btn btn-sm btn-outline-primary ms-2 print-letter">Print Offer</button>
          <button data-id="${item.id}" data-type="experience" class="btn btn-sm btn-outline-secondary ms-2 print-letter">Print Experience</button>
        </div>
      `;
      timelineEl.appendChild(div);
    });
    // bind delete
    timelineEl.querySelectorAll('.delete-exp').forEach(btn => {
      btn.addEventListener('click', (e) => {
        const id = e.currentTarget.dataset.id;
        if(!confirm('Delete this experience?')) return;
        const remaining = loadEntries().filter(x => x.id !== id);
        saveEntries(remaining);
        render();
      });
    });
  }

  function renderDocuments(entries){
    if(!documentsEl) return;
    documentsEl.innerHTML = '';
    entries.forEach(item => {
      const card = document.createElement('a');
      card.className = 'document-card';
      card.href = '#';
      card.innerHTML = `
        <div class="document-body">
          <h3>${escapeHtml(item.role)}</h3>
          <p class="document-meta">${escapeHtml(item.company)} • ${escapeHtml(item.start)} — ${escapeHtml(item.end || 'Present')}</p>
          <div style="display:flex;gap:8px;margin-top:12px">
            ${item.offer ? `<a class="download-button" href="${item.offer}" download="${item.company}-offer.pdf">Offer Letter</a>` : ''}
            ${item.experienceLetter ? `<a class="download-button" href="${item.experienceLetter}" download="${item.company}-experience.pdf">Experience Letter</a>` : ''}
            <button data-id="${item.id}" data-type="offer" class="btn btn-sm btn-outline-light ms-2 print-letter">Print Offer</button>
            <button data-id="${item.id}" data-type="experience" class="btn btn-sm btn-outline-light ms-2 print-letter">Print Experience</button>
          </div>
        </div>
      `;
      documentsEl.appendChild(card);
    });
    // bind print buttons in documents
    documentsEl.querySelectorAll('.print-letter').forEach(btn => {
      btn.addEventListener('click', (e) => {
        e.preventDefault();
        const id = e.currentTarget.dataset.id;
        const type = e.currentTarget.dataset.type;
        const entry = loadEntries().find(x=>x.id===id);
        if(entry) openPrintWindow(entry, type);
      });
    });
  }

  // Bind print buttons from timeline (delegated due to dynamic content)
  document.addEventListener('click', (e)=>{
    const btn = e.target.closest && e.target.closest('.print-letter');
    if(!btn) return;
    const id = btn.dataset.id;
    const type = btn.dataset.type;
    const entry = loadEntries().find(x=>x.id===id);
    if(entry) openPrintWindow(entry, type);
  });

  function openPrintWindow(entry, type){
    const title = type === 'offer' ? 'Offer Letter' : 'Experience Letter';
    const today = new Date().toLocaleDateString();
    const content = `
      <html><head><title>${escapeHtml(title)}</title>
      <style>body{font-family:Arial,Helvetica,sans-serif;padding:40px;color:#111} h1{color:#0077cc} .meta{margin-bottom:20px;color:#333}</style>
      </head><body>
        <h1>${escapeHtml(title)}</h1>
        <div class="meta">Date: ${escapeHtml(today)}</div>
        <p>To whom it may concern,</p>
        <p>This is to ${type==='offer' ? 'offer' : 'certify'} the position of <strong>${escapeHtml(entry.role)}</strong> at <strong>${escapeHtml(entry.company)}</strong>.</p>
        <p>Period: ${escapeHtml(entry.start)} — ${escapeHtml(entry.end || 'Present')}</p>
        <p>Location: ${escapeHtml(entry.location || '')}</p>
        <h3>Responsibilities / summary</h3>
        <p>${escapeHtml(entry.description || '')}</p>
        <p>Sincerely,</p>
        <p><strong>Prajwal Pawshe</strong></p>
      </body></html>
    `;
    const w = window.open('', '_blank');
    w.document.open();
    w.document.write(content);
    w.document.close();
    // give browser a moment to render then call print
    setTimeout(()=>{ try{ w.print(); }catch(e){} }, 500);
  }

  function escapeHtml(s){ if(!s) return ''; return String(s).replace(/[&<>"']/g, function(c){ return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]; }); }

  expForm && expForm.addEventListener('submit', async (ev) => {
    ev.preventDefault();
    const f = new FormData(expForm);
    const company = f.get('company');
    const role = f.get('role');
    const start = f.get('start');
    const end = f.get('end');
    const location = f.get('location');
    const description = f.get('description');
    const offerFile = f.get('offer');
    const expFile = f.get('experienceLetter');

    const offerData = offerFile && offerFile.size ? await readFileAsDataURL(offerFile) : null;
    const expData = expFile && expFile.size ? await readFileAsDataURL(expFile) : null;

    const entries = loadEntries();
    const entry = {
      id: 'e' + Date.now(), company, role, start, end, location, description,
      offer: offerData, experienceLetter: expData
    };
    entries.push(entry);
    saveEntries(entries);
    expForm.reset();
    addForm.style.display = 'none';
    render();
  });

  render();
});

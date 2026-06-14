(function(){
  // Projects are loaded from assests/data/projects.json.
  // To add your own project, edit that JSON file and add a new object with keys:
  // id, title, description, image, tags, link, github, details
  // Example:
  // {
  //   "id": "portfolio-redesign",
  //   "title": "Portfolio Redesign",
  //   "description": "A responsive frontend portfolio with polished visuals and recruiter-focused copy.",
  //   "image": "./assests/images/Portfolio.png",
  //   "tags": ["Frontend", "Responsive", "Portfolio", "UX"],
  //   "link": "./Frontend.html",
  //   "github": "https://github.com/your-repo",
  //   "details": "<ul><li>Clean visual hierarchy</li><li>Responsive mobile design</li></ul>"
  // }
  const DEFAULT_PROJECTS = [
    {
      id: 'logistics-intern',
      title: 'Logistics Data Analyst Project',
      description: 'Project work improving shipment visibility, cleaning logistics data, and delivering operations-ready dashboards.',
      image: './assests/images/Portfolio.png',
      tags: ['Logistics', 'SQL', 'Excel', 'Dashboard'],
      link: './logistics.html',
      github: 'https://github.com'
    },
    {
      id: 'operations-dashboard',
      title: 'Logistics Operations Dashboard',
      description: 'A responsive dashboard for tracking shipment KPIs, on-time delivery, and carrier performance in a logistics environment.',
      image: './assests/images/1.png',
      tags: ['Dashboard', 'UX', 'SQL', 'Data Viz'],
      link: './operations-dashboard.html',
      github: 'https://github.com'
    },
    {
      id: 'codingshirt-frontend-showcase',
      title: 'CodingShirt E-commerce Showcase',
      description: 'A polished frontend store experience designed to improve product discovery, checkout clarity, and mobile-first customer flow.',
      image: './assests/images/Ecommerce.jpeg',
      tags: ['Frontend', 'Responsive', 'UX', 'E-commerce'],
      link: './codingshirt.html',
      github: 'https://github.com'
    },
    {
      id: 'responsive-launch-page',
      title: 'Responsive Product Launch Page',
      description: 'A polished frontend page for a product launch, designed to present value clearly and convert visitors into leads.',
      image: './assests/images/Web Develop.png',
      tags: ['Frontend', 'Responsive', 'UX', 'HTML/CSS'],
      link: './product-launch.html',
      github: 'https://github.com'
    },
    {
      id: 'portfolio-redesign',
      title: 'Portfolio Website Redesign',
      description: 'A recruiter-ready portfolio redesign with polished visuals, strong hierarchy, and mobile-first experience.',
      image: './assests/images/Portfolio.png',
      tags: ['Frontend', 'Responsive', 'Portfolio', 'UX'],
      link: './portfolio-redesign.html',
      github: 'https://github.com'
    }
  ];

  const container = document.getElementById('projectsGrid');
  if(!container) return;
  let lastFocusedTrigger = null;

  async function loadProjects(){
    try{
      const res = await fetch('./assests/data/projects.json');
      if(!res.ok) throw new Error('Projects JSON not found');
      const projects = await res.json();
      renderProjects(projects);
      renderFilters(projects);
    }catch(err){
      console.warn('Failed to load projects, using fallback data:', err);
      renderProjects(DEFAULT_PROJECTS);
      renderFilters(DEFAULT_PROJECTS);
    }
  }

  function renderProjects(projects){
    container.innerHTML = '';
    projects.forEach(p => {
      const col = document.createElement('div');
      col.className = 'col-md-4';

      const card = document.createElement('article');
      card.className = 'card project-card bg-dark border-0 h-100';
      card.setAttribute('tabindex','0');
      card.setAttribute('aria-labelledby', `proj-${p.id}-title`);

      const img = document.createElement('img');
      img.className = 'card-img-top rounded-3';
      img.src = p.image;
      img.alt = p.title + ' screenshot';
      img.loading = 'lazy';
      img.classList.add('card-img-top');
      // fade-in when loaded, fallback on error
      img.addEventListener('load', () => { img.classList.add('loaded'); });
      img.addEventListener('error', () => { img.src = './assests/images/Portfolio.png'; img.classList.add('loaded'); });

      const body = document.createElement('div');
      body.className = 'card-body';

      const title = document.createElement('h3');
      title.id = `proj-${p.id}-title`;
      title.className = 'card-title h5';
      title.textContent = p.title;

      const desc = document.createElement('p');
      desc.className = 'card-text text-muted';
      desc.textContent = p.description;

      const tags = document.createElement('div');
      tags.className = 'project-tags mb-3';
      (p.tags||[]).forEach(t => {
        const span = document.createElement('span');
        span.className = 'badge bg-secondary me-1';
        span.textContent = t;
        tags.appendChild(span);
      });

      const btnsWrapper = document.createElement('div');
      btnsWrapper.className = 'project-buttons d-flex gap-2';
      
      const link = document.createElement('button');
      link.className = 'btn btn-primary btn-sm flex-grow-1';
      link.type = 'button';
      link.textContent = 'Details';
      link.addEventListener('click', (e)=> openProjectModal(p, e.currentTarget));
      link.setAttribute('aria-controls','projectModal');
      link.setAttribute('aria-expanded','false');

      const github = document.createElement('a');
      github.className = 'btn btn-outline-light btn-sm flex-grow-1';
      github.href = p.github || '#';
      github.target = '_blank';
      github.rel = 'noopener';
      github.innerHTML = '<i class="bi bi-github"></i> Code';

      btnsWrapper.appendChild(link);
      btnsWrapper.appendChild(github);

      body.appendChild(title);
      body.appendChild(desc);
      body.appendChild(tags);
      body.appendChild(btnsWrapper);

      card.appendChild(img);
      card.appendChild(body);
      col.appendChild(card);
      container.appendChild(col);
    });
  }

  // Simple project detail modal (injects into document.body)
  function createProjectModal(){
    if(document.getElementById('projectModal')) return;
    const overlay = document.createElement('div');
    overlay.id = 'projectModal';
    overlay.className = 'project-modal';
    overlay.setAttribute('role','dialog');
    overlay.setAttribute('aria-hidden','true');
    overlay.innerHTML = `
      <div class="project-modal-dialog" role="document">
        <button class="project-modal-close" aria-label="Close">&times;</button>
        <div class="project-modal-content p-3">
          <div class="row g-3">
            <div class="col-md-5"><img src="" alt="" class="img-fluid project-modal-image rounded-3"></div>
            <div class="col-md-7">
              <h3 class="project-modal-title"></h3>
              <div class="project-modal-tags mb-2"></div>
              <div class="project-modal-desc text-muted"></div>
              <div class="project-modal-actions d-flex gap-2 mt-3"></div>
            </div>
          </div>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    overlay.addEventListener('click', (e)=>{ if(e.target===overlay) closeProjectModal(); });
    overlay.querySelector('.project-modal-close').addEventListener('click', closeProjectModal);
    document.addEventListener('keydown', (e)=>{ if(e.key==='Escape') closeProjectModal(); });
  }

  function openProjectModal(p){
    createProjectModal();
    const overlay = document.getElementById('projectModal');
    if(!overlay) return;
    // store last focused element to restore on close
    lastFocusedTrigger = arguments[1] || document.activeElement;
    if (lastFocusedTrigger && lastFocusedTrigger.setAttribute) lastFocusedTrigger.setAttribute('aria-expanded','true');

    overlay.setAttribute('aria-hidden','false');
    overlay.classList.add('open');
    overlay.querySelector('.project-modal-image').src = p.image || '';
    overlay.querySelector('.project-modal-image').alt = p.title || '';
    overlay.querySelector('.project-modal-title').textContent = p.title || '';
    const descEl = overlay.querySelector('.project-modal-desc');
    if (p.details) descEl.innerHTML = p.details;
    else descEl.textContent = p.description || '';
    // set ARIA references and focus dialog
    const titleId = 'proj-modal-title';
    const descId = 'proj-modal-desc';
    overlay.querySelector('.project-modal-title').id = titleId;
    descEl.id = descId;
    overlay.setAttribute('aria-labelledby', titleId);
    overlay.setAttribute('aria-describedby', descId);
    const dialog = overlay.querySelector('.project-modal-dialog');
    dialog.setAttribute('tabindex','-1');
    dialog.focus();
    const tagsWrap = overlay.querySelector('.project-modal-tags');
    tagsWrap.innerHTML = '';
    (p.tags||[]).forEach(t=>{ const s=document.createElement('span'); s.className='badge bg-secondary me-1'; s.textContent=t; tagsWrap.appendChild(s); });
    const actions = overlay.querySelector('.project-modal-actions');
    actions.innerHTML = '';
    const live = document.createElement('a');
    live.className='btn btn-primary';
    live.href = p.link || '#';
    live.target = '_blank';
    live.rel = 'noopener';
    live.textContent = 'Open project';
    const code = document.createElement('a');
    code.className='btn btn-outline-light';
    code.href = p.github || '#';
    code.target = '_blank';
    code.rel = 'noopener';
    code.innerHTML = '<i class="bi bi-github"></i> View code';
    actions.appendChild(live);
    actions.appendChild(code);
  }

  function closeProjectModal(){
    const overlay = document.getElementById('projectModal');
    if(!overlay) return;
    overlay.setAttribute('aria-hidden','true');
    overlay.classList.remove('open');
    if (lastFocusedTrigger && lastFocusedTrigger.setAttribute) {
      try{ lastFocusedTrigger.setAttribute('aria-expanded','false'); lastFocusedTrigger.focus(); }catch(e){}
    }
  }

  function renderFilters(projects){
    const allTags = new Set();
    projects.forEach(p => (p.tags||[]).forEach(t => allTags.add(t)));
    if(allTags.size===0) return;

    const wrapper = document.createElement('div');
    wrapper.className = 'project-filters mb-4 text-center';

    const allBtn = document.createElement('button');
    allBtn.className = 'btn btn-sm btn-outline-light me-2 active';
    allBtn.textContent = 'All';
    allBtn.addEventListener('click', ()=>{ filterBy(null); setActive(allBtn); });
    wrapper.appendChild(allBtn);

    allTags.forEach(tag=>{
      const btn = document.createElement('button');
      btn.className = 'btn btn-sm btn-outline-light me-2';
      btn.textContent = tag;
      btn.addEventListener('click', ()=>{ filterBy(tag); setActive(btn); });
      wrapper.appendChild(btn);
    });

    container.parentNode.insertBefore(wrapper, container);

    function setActive(activeBtn){
      wrapper.querySelectorAll('button').forEach(b=>b.classList.remove('active'));
      activeBtn.classList.add('active');
    }
  }

  function filterBy(tag){
    const cols = Array.from(container.children);
    cols.forEach(col=>{
      if(!tag) { col.style.display = ''; return; }
      const badges = col.querySelectorAll('.project-tags .badge');
      const texts = Array.from(badges).map(b=>b.textContent);
      col.style.display = texts.includes(tag) ? '' : 'none';
    });
  }

  loadProjects();
})();

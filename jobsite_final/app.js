/* App interactions: 20 jobs, IA toggle, detail pane, apply/register simulation (localStorage) */
(() => {
  const jobs = [
    {id:1,title:"Operador de Medios", company:"Grupo Superior", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Junior", desc:"Operar medios tecnológicos y monitoreo. Requiere atención al detalle."},
    {id:2,title:"Auxiliar de Enfermería", company:"Concentrix Salud", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Mid", desc:"Soporte en procedimientos básicos, coordinación de citas y atención al paciente."},
    {id:3,title:"Analista de Calidad", company:"RetailCorp", loc:"Medellín, CO", tags:["fulltime"], level:"Mid", desc:"Control de calidad, auditorías internas y mejora continua."},
    {id:4,title:"Desarrollador Frontend", company:"Acme Labs", loc:"Bogotá, D.C.", tags:["remote"], level:"Mid", desc:"Construcción de interfaces con React/Vue y mejor experiencia de usuario."},
    {id:5,title:"Ingeniero Backend", company:"NodeCore", loc:"Medellín, CO", tags:["fulltime"], level:"Senior", desc:"Diseño de APIs, bases de datos y arquitectura de servicios."},
    {id:6,title:"Analista de Datos", company:"Insight Co", loc:"Remoto", tags:["remote"], level:"Junior", desc:"Análisis de datos, SQL y creación de reportes."},
    {id:7,title:"UX Designer", company:"Studio Nova", loc:"Cali, CO", tags:["fulltime"], level:"Mid", desc:"Diseño de prototipos, pruebas de usuario y mejoras en la experiencia."},
    {id:8,title:"DevOps Engineer", company:"CloudWay", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Senior", desc:"Automatización de infraestructuras, CI/CD y monitorización."},
    {id:9,title:"Soporte Técnico", company:"HelpDesk SA", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Junior", desc:"Atención a usuarios, resolución de incidencias y soporte remoto."},
    {id:10,title:"Community Manager", company:"Media Studio", loc:"Remoto", tags:["remote"], level:"Junior", desc:"Gestión de redes sociales, creación de contenido y métricas."},
    {id:11,title:"Contador", company:"Finanzas y Co", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Mid", desc:"Registro contable, conciliaciones y manejo de impuestos."},
    {id:12,title:"Técnico en Mantenimiento", company:"Industrias Sol", loc:"Cali, CO", tags:["fulltime"], level:"Mid", desc:"Mantenimiento preventivo y correctivo de maquinaria."},
    {id:13,title:"Especialista SEO", company:"Optimize", loc:"Remoto", tags:["remote"], level:"Mid", desc:"Optimización de sitios web, análisis y estrategias de tráfico."},
    {id:14,title:"Electromecánico", company:"Energía Plus", loc:"Medellín, CO", tags:["fulltime"], level:"Senior", desc:"Mantenimiento de sistemas electromecánicos y supervisión técnica."},
    {id:15,title:"Vendedor Retail", company:"RetailCorp", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Junior", desc:"Atención al cliente, ventas y manejo de caja."},
    {id:16,title:"Ingeniero de Calidad", company:"Manufactura X", loc:"Cali, CO", tags:["fulltime"], level:"Senior", desc:"Liderazgo en procesos de calidad y certificaciones."},
    {id:17,title:"Auxiliar Administrativo", company:"Servicios y Co", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Junior", desc:"Soporte administrativo, gestión documental y atención telefónica."},
    {id:18,title:"Product Manager", company:"TechNova", loc:"Bogotá, D.C.", tags:["fulltime"], level:"Senior", desc:"Gestión de producto, roadmaps y coordinación de equipos."},
    {id:19,title:"Auditor Interno", company:"Finanzas y Co", loc:"Medellín, CO", tags:["fulltime"], level:"Mid", desc:"Revisión de procesos, cumplimiento y controles internos."},
    {id:20,title:"Diseñador Gráfico", company:"Creative Lab", loc:"Remoto", tags:["remote"], level:"Mid", desc:"Diseño de piezas gráficas, branding y material digital."}
  ];

  // simple IA heuristic: map keywords to suggested roles and tips
  function generateIARecommendations(job, profile) {
    const title = (job.title || '').toLowerCase();
    const rec = {suggestedRoles: [], tips: []};
    if(title.includes('front') || title.includes('diseñ')) {
      rec.suggestedRoles = ['Frontend Developer','UI Designer','QA Frontend'];
      rec.tips = ['Mejora tu portfolio con proyectos reales','Incluye enlaces a repositorios (GitHub)'];
    } else if(title.includes('back')|| title.includes('devops')) {
      rec.suggestedRoles = ['Backend Engineer','DevOps Engineer','Site Reliability'];
      rec.tips = ['Destaca experiencia en APIs y despliegues','Menciona herramientas CI/CD que manejes'];
    } else if(title.includes('data')|| title.includes('analista')) {
      rec.suggestedRoles = ['Data Analyst','BI Analyst','Junior Data Engineer'];
      rec.tips = ['Incluye proyectos con SQL y visualización','Añade ejemplos de dashboards o reportes'];
    } else if(title.includes('ux') || title.includes('community') || title.includes('diseñador')) {
      rec.suggestedRoles = ['UX/UI','Content Creator','Graphic Designer'];
      rec.tips = ['Muestra casos de estudio','Incluye métricas de impacto de tus diseños'];
    } else if(title.includes('auxiliar')|| title.includes('soporte')|| title.includes('vendedor')) {
      rec.suggestedRoles = ['Customer Support','Sales Associate','Administrative Assistant'];
      rec.tips = ['Resalta habilidades blandas y atención al cliente','Menciona experiencia en manejo de caja o CRM'];
    } else if(title.includes('cont')|| title.includes('auditor')) {
      rec.suggestedRoles = ['Accountant','Internal Auditor','Finance Analyst'];
      rec.tips = ['Incluye certificaciones y manejo de software contable','Detalla experiencia en conciliaciones'];
    } else {
      rec.suggestedRoles = [job.title];
      rec.tips = ['Presenta una carta breve explicando por qué eres apto','Adjunta CV y referencias si es posible'];
    }

    // personalize with user profile if available (very simple)
    if(profile && profile.skills) {
      const skills = profile.skills.toLowerCase();
      if(skills.includes('react') && rec.suggestedRoles.includes('Frontend Developer')) {
        rec.tips.unshift('Tu experiencia en React es relevante — destácala primero en el CV');
      }
      if(skills.includes('sql') && rec.suggestedRoles.includes('Data Analyst')) {
        rec.tips.unshift('Tu manejo de SQL te hace un candidato fuerte para análisis de datos');
      }
    }

    return rec;
  }

  const $ = sel => document.querySelector(sel);
  const $$ = sel => Array.from(document.querySelectorAll(sel));

  function renderJobs(filterQ) {
    const container = document.getElementById('jobsList');
    container.innerHTML = '';
    const q = (filterQ || '').toLowerCase();
    const list = jobs.filter(j => (j.title + ' ' + j.company + ' ' + j.loc).toLowerCase().includes(q));
    list.forEach(j => {
      const el = document.createElement('div');
      el.className = 'job-item';
      el.tabIndex = 0;
      el.innerHTML = `<div>
        <strong>${escapeHtml(j.title)}</strong>
        <div class="job-meta">${escapeHtml(j.company)} · ${escapeHtml(j.loc)}</div>
      </div>
      <div style="text-align:right">
        <div class="badge">${escapeHtml(j.level)}</div>
      </div>`;
      el.addEventListener('click', ()=> showDetail(j));
      el.addEventListener('keypress', (e)=> { if(e.key==='Enter') showDetail(j); });
      container.appendChild(el);
    });
  }

  function showDetail(job){
    const pane = document.getElementById('detailPane');
    const content = document.getElementById('detailContent');
    const iaOn = document.getElementById('iaToggle')?.checked;
    const profile = JSON.parse(localStorage.getItem('profile') || 'null');
    const rec = iaOn ? generateIARecommendations(job, profile) : null;
    let recHtml = '';
    if(rec) {
      recHtml = `<div class="ia-card"><strong>Asesoría IA (visual)</strong>
        <p class="muted">Roles sugeridos: ${escapeHtml(rec.suggestedRoles.join(', '))}</p>
        <ul class="muted"><li>${rec.tips.join('</li><li>')}</li></ul>
      </div>`;
    } else {
      recHtml = `<div class="ia-card"><strong>Asesoría IA (visual)</strong><p class="muted">Activa la casilla "Asesoría IA" para ver recomendaciones relacionadas al puesto.</p></div>`;
    }

    content.innerHTML = `<h3>${escapeHtml(job.title)}</h3>
      <div class="job-meta">${escapeHtml(job.company)} · ${escapeHtml(job.loc)}</div>
      <p style="margin-top:10px">${escapeHtml(job.desc)}</p>
      ${recHtml}
      <div style="margin-top:12px" class="actions">
        <button class="btn btn-primary" id="applyNow">Postularme</button>
        <button class="btn btn-ghost" id="saveJob">Guardar</button>
      </div>`;
    pane.removeAttribute('aria-hidden');

    // bind buttons
    setTimeout(()=> {
      const applyBtn = document.getElementById('applyNow');
      if(applyBtn) applyBtn.addEventListener('click', ()=> openApplyModal(job));
      const saveBtn = document.getElementById('saveJob');
      if(saveBtn) saveBtn.addEventListener('click', ()=> {
        saveFavorite(job);
        showToast('Oferta guardada (local)');
      });
    }, 30);
  }

  function openApplyModal(job){
    const modal = document.getElementById('applyModal');
    modal.setAttribute('aria-hidden','false');
    const form = document.getElementById('applyForm');

    function onSubmit(e){
      e.preventDefault();
      const fd = new FormData(form);
      const app = {
        jobId: job.id,
        jobTitle: job.title,
        company: job.company,
        name: fd.get('name'),
        email: fd.get('email'),
        phone: fd.get('phone'),
        message: fd.get('message'),
        cvName: fd.get('cv') && fd.get('cv').name ? fd.get('cv').name : ''
      };
      const apps = JSON.parse(localStorage.getItem('applications') || '[]');
      apps.push(Object.assign({sentAt: new Date().toISOString()}, app));
      localStorage.setItem('applications', JSON.stringify(apps));
      form.reset();
      modal.setAttribute('aria-hidden','true');
      showToast('Solicitud enviada (simulación)');
      form.removeEventListener('submit', onSubmit);
    }

    form.removeEventListener('submit', onSubmit);
    form.addEventListener('submit', onSubmit);

    const cancel = document.getElementById('cancelApply');
    if(cancel) cancel.addEventListener('click', ()=> { modal.setAttribute('aria-hidden','true'); form.removeEventListener('submit', onSubmit); });
    const close = document.getElementById('closeApply');
    if(close) close.addEventListener('click', ()=> { modal.setAttribute('aria-hidden','true'); form.removeEventListener('submit', onSubmit); });
  }

  function saveFavorite(job){
    const fav = JSON.parse(localStorage.getItem('favorites') || '[]');
    if(!fav.find(f=>f.id === job.id)) {
      fav.push(job);
      localStorage.setItem('favorites', JSON.stringify(fav));
    }
  }

  function showToast(msg){
    const t = document.createElement('div');
    t.className = 'toast';
    t.textContent = msg;
    document.body.appendChild(t);
    setTimeout(()=> t.classList.add('visible'), 10);
    setTimeout(()=> t.classList.remove('visible'), 2000);
    setTimeout(()=> t.remove(), 2600);
  }

  function escapeHtml(s){ return (''+s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;'); }

  // search and IA toggle
  document.addEventListener('DOMContentLoaded', ()=>{
    renderJobs('');
    const search = document.getElementById('searchBox');
    if(search) {
      search.addEventListener('input', ()=> renderJobs(search.value));
    }
    const closeDetail = document.getElementById('closeDetail');
    if(closeDetail) closeDetail.addEventListener('click', ()=> document.getElementById('detailPane').setAttribute('aria-hidden','true'));

    // register form logic
    const regForm = document.getElementById('registerForm');
    if(regForm){
      regForm.addEventListener('submit', (e)=>{
        e.preventDefault();
        const fd = new FormData(regForm);
        const profile = {
          name: fd.get('name'),
          email: fd.get('email'),
          phone: fd.get('phone'),
          city: fd.get('city'),
          skills: fd.get('skills') || ''
        };
        localStorage.setItem('profile', JSON.stringify(profile));
        showToast('Perfil guardado (simulado)');
        // show preview if on register page
        const preview = document.getElementById('profilePreview');
        if(preview) {
          preview.removeAttribute('aria-hidden');
          document.getElementById('profileContent').innerHTML = `<strong>${escapeHtml(profile.name)}</strong><p class="muted">${escapeHtml(profile.email)} · ${escapeHtml(profile.city)}</p><pre class="muted">${escapeHtml(profile.skills)}</pre>`;
          regForm.style.display = 'none';
        }
      });
    }
    // show profile preview on load
    const profile = JSON.parse(localStorage.getItem('profile') || 'null');
    if(profile){
      const preview = document.getElementById('profilePreview');
      if(preview){
        preview.removeAttribute('aria-hidden');
        document.getElementById('profileContent').innerHTML = `<strong>${escapeHtml(profile.name)}</strong><p class="muted">${escapeHtml(profile.email)} · ${escapeHtml(profile.city)}</p><pre class="muted">${escapeHtml(profile.skills)}</pre>`;
        if(document.getElementById('registerForm')) document.getElementById('registerForm').style.display = 'none';
      }
    }
  });
})();
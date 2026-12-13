(() => {
  const key = 'crimivex-deploy-projects-v1';
  const list = document.getElementById('projectList');
  const count = document.getElementById('projectCount');
  const projectDialog = document.getElementById('projectDialog');
  const githubDialog = document.getElementById('githubDialog');
  const form = document.getElementById('projectForm');
  const safe = (value) => String(value ?? '').replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const read = () => { try { const v = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(v) ? v : []; } catch { return []; } };
  const render = () => {
    const projects = read();
    count.textContent = String(projects.length);
    if (!projects.length) {
      list.innerHTML = '<div class="empty"><div class="empty-icon">▣</div><h3>No projects yet</h3><p>Add your first application to start organising deployments.</p><button class="primary" id="emptyAddBtn">Create your first project</button></div>';
      document.getElementById('emptyAddBtn').addEventListener('click', () => projectDialog.showModal());
      return;
    }
    list.innerHTML = projects.map(p => '<article class="project-card"><div class="project-icon">▣</div><div class="project-info"><b>'+safe(p.name)+'</b><small>'+safe(p.repo || 'Repository not connected')+'</small><small>Branch: '+safe(p.branch)+' · '+safe(p.framework)+'</small></div><div class="project-meta">Registered<br><span>Not deployed</span></div></article>').join('');
  };
  ['newProjectBtn','addProjectBtn','emptyAddBtn'].forEach(id => document.getElementById(id)?.addEventListener('click', () => projectDialog.showModal()));
  document.getElementById('githubBtn').addEventListener('click', () => githubDialog.showModal());
  form.addEventListener('submit', event => {
    event.preventDefault();
    const data = new FormData(form);
    const name = String(data.get('name') || '').trim();
    const repo = String(data.get('repo') || '').trim();
    if (!name) return;
    if (repo && !/^https:\/\/(github\.com|gitlab\.com|bitbucket\.org)\/[\w.-]+\/[\w.-]+\/?$/.test(repo)) {
      alert('Enter a valid GitHub, GitLab or Bitbucket repository URL.');
      return;
    }
    const projects = read();
    projects.unshift({id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),name,repo,framework:data.get('framework'),branch:String(data.get('branch') || 'main').trim() || 'main',createdAt:new Date().toISOString()});
    localStorage.setItem(key, JSON.stringify(projects));
    form.reset();
    projectDialog.close();
    render();
  });
  render();
})();
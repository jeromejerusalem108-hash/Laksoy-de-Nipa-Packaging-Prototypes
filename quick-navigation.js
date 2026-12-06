/* PROJECT L.A.K.A.S. shared quick navigation */
(() => {
  if (document.getElementById('lakas-quicknav')) return;
  const pages = [
    ['prototype-a-v1-sleek-laksoy.html','S1 · Sleek Laksoy','Prototype A · Version 1'],
    ['prototype-b-v1-classic-laksoy.html','S2 · Classic Laksoy','Prototype B · Version 1'],
    ['prototype-c-laksoy-x-sake.html','S3 · Laksoy × Sake','Prototype C'],
    ['prototype-a-v2-nipa-heritage.html','S4 · Nipa Heritage','Prototype A · Version 2'],
    ['prototype-b-v2-habi-ng-nipa.html','S5 · Habi ng Nipa','Prototype B · Version 2']
  ];
  const current = location.pathname.split('/').pop();
  const root = document.createElement('nav');
  root.id = 'lakas-quicknav';
  root.setAttribute('aria-label','Quick navigation');
  const toggle = document.createElement('button');
  toggle.className = 'lakas-nav-toggle';
  toggle.type = 'button';
  toggle.setAttribute('aria-expanded','false');
  toggle.setAttribute('aria-controls','lakas-nav-panel');
  toggle.setAttribute('aria-label','Open quick navigation');
  toggle.innerHTML = '<span aria-hidden="true">☰</span>';
  const panel = document.createElement('div');
  panel.className = 'lakas-nav-panel';
  panel.id = 'lakas-nav-panel';
  const heading = document.createElement('div');
  heading.className = 'lakas-nav-heading';
  heading.textContent = 'PROJECT L.A.K.A.S. · NAVIGATION';
  const links = document.createElement('div');
  links.className = 'lakas-nav-links';
  const addLink = (href,title,sub,isCurrent) => {
    const a = document.createElement('a');
    a.href = href;
    if (isCurrent) a.setAttribute('aria-current','page');
    const strong = document.createElement('span');
    strong.textContent = title;
    const small = document.createElement('small');
    small.textContent = sub;
    a.append(strong,small);
    links.append(a);
  };
  addLink('index.html','⌂  Main landing page','Explore all five designs',false);
  pages.forEach(([href,title,sub]) => addLink(href,title,sub,current===href));
  panel.append(heading,links);
  root.append(toggle,panel);
  document.body.append(root);
  const setOpen = open => {
    root.classList.toggle('is-open',open);
    toggle.setAttribute('aria-expanded',String(open));
    toggle.setAttribute('aria-label',open?'Close quick navigation':'Open quick navigation');
    toggle.innerHTML = open ? '<span aria-hidden="true">×</span>' : '<span aria-hidden="true">☰</span>';
  };
  toggle.addEventListener('click',()=>setOpen(!root.classList.contains('is-open')));
  document.addEventListener('keydown',e=>{if(e.key==='Escape')setOpen(false)});
  document.addEventListener('click',e=>{if(!root.contains(e.target))setOpen(false)});
})();

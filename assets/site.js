// Shared by all pages. Everything here is an enhancement: pages read fine without it.
(function(){
const $=id=>document.getElementById(id);
if($('yr'))$('yr').textContent=new Date().getFullYear();

// email button (address is assembled on click to limit scraping)
const mail=$('mailbtn');
if(mail)mail.addEventListener('click',e=>{e.preventDefault();location.href='mail'+'to:'+mail.dataset.u+'@'+mail.dataset.d});

// phone menu
const nav=$('nav'),burger=$('burger');
if(nav&&burger){
  const set=o=>{nav.classList.toggle('open',o);burger.setAttribute('aria-expanded',o);burger.setAttribute('aria-label',o?'Close menu':'Open menu')};
  burger.addEventListener('click',()=>set(!nav.classList.contains('open')));
  document.addEventListener('click',e=>{if(!nav.contains(e.target)||e.target.closest('#nav a'))set(false)});
  document.addEventListener('keydown',e=>{if(e.key==='Escape'&&nav.classList.contains('open')){set(false);burger.focus()}});
}

// light/dark and colour palette (choices are remembered and shared by all pages)
const root=document.documentElement,theme=$('theme'),palette=$('palette'),meta=document.querySelector('meta[name=theme-color]');
const save=(k,v)=>{try{localStorage.setItem(k,v)}catch(e){}};
if(theme&&palette){
  const sync=()=>{const d=root.dataset.theme==='dark',n=root.dataset.palette==='navy';
    theme.setAttribute('aria-label',d?'Switch to light theme':'Switch to dark theme');
    palette.title=n?'Switch to green colours':'Switch to navy and gold colours';palette.setAttribute('aria-label',palette.title);
    meta.content=getComputedStyle(root).getPropertyValue('--bg').trim()};
  theme.addEventListener('click',()=>{root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';save('theme',root.dataset.theme);sync()});
  palette.addEventListener('click',()=>{root.dataset.palette=root.dataset.palette==='navy'?'green':'navy';save('palette',root.dataset.palette);sync()});
  sync();
}

// highlight the section being read (home page)
const links=[...document.querySelectorAll('#nav ul a[href^="#"]')];
if(links.length){
  const io=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)links.forEach(a=>a.classList.toggle('on',a.getAttribute('href')==='#'+e.target.id))}),{rootMargin:'-45% 0px -50% 0px'});
  document.querySelectorAll('header[id],section[id]').forEach(x=>io.observe(x));
}

// work page: filters
const filters=$('filters'),rows=[...document.querySelectorAll('#work details')];
const show=g=>{rows.forEach(r=>r.hidden=g!=='all'&&r.dataset.g!==g);filters.querySelectorAll('button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.f===g))};
if(filters){
  filters.hidden=false;
  filters.addEventListener('click',e=>{const b=e.target.closest('button');if(b)show(b.dataset.f)});
}

// open the row named in the address, e.g. work.html#ai-literacy
const openHash=()=>{const r=rows.find(r=>'#'+r.id===location.hash);if(r){if(filters)show('all');r.open=true;r.scrollIntoView()}};
addEventListener('hashchange',openHash);openHash();
})();

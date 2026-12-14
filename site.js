const $ = s => document.querySelector(s);
const nav = $('nav'), menu = $('#menu'), extra = $('#others'), expand = $('#expand');
const label = $('#expand span').textContent;
function menuOpen(open) {
  nav.classList.toggle('open',open);
  menu.setAttribute('aria-expanded',String(open));
}
menu.onclick = () => menuOpen(!nav.classList.contains('open'));
document.addEventListener('click', e => {if(!menu.contains(e.target)) menuOpen(false)});
document.addEventListener('keydown', e => {if(e.key==='Escape') menuOpen(false)});
const items = [...nav.querySelectorAll('a')];
function highlight() {
  const end = window.scrollY+innerHeight >= document.documentElement.scrollHeight-3;
  const target = items.find(a=>a.hash===location.hash && $(a.hash).getBoundingClientRect().top>=85);
  const current = end ? (target||items.at(-1)) : items.filter(a=>$(a.hash).getBoundingClientRect().top<=145).at(-1)||items[0];
  items.forEach(a=> a===current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
}
const filters = [...document.querySelectorAll('[data-all]')];
function showAll(all) {
  extra.hidden=!all;
  expand.setAttribute('aria-expanded',String(all));
  $('#expand span').textContent=all?expand.dataset.less:label;
  filters.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.all===String(all))));
  highlight();
}
filters.forEach(b=>b.onclick=()=>showAll(b.dataset.all==='true'));
expand.onclick=()=>{
  const open=extra.hidden;
  showAll(open);
  (open?extra:$('#publications')).scrollIntoView();
};
showAll(new URLSearchParams(location.search).get('papers')==='all');
const language = $('.lang'), target=language.getAttribute('href');
language.onclick=()=>{
  const active=$('nav [aria-current]').hash;
  language.href=target+(extra.hidden?'':'?papers=all')+(active==='#about'?'':active);
};
const modal=$('dialog');
document.querySelectorAll('.figure').forEach(button=>{
  button.onclick=()=>{
    const image=button.querySelector('img');
    $('dialog img').src=image.src;
    $('dialog img').alt=image.alt;
    $('dialog p').textContent=image.alt;
    modal.showModal();
  };
});
modal.onclick=e=>{if(e.target===modal||e.target.closest('button'))modal.close()};
addEventListener('scroll',highlight,{passive:true});
addEventListener('load',highlight);
addEventListener('hashchange',highlight);
function wave() {
  const cv=$('#wave'), w=cv.clientWidth, h=cv.clientHeight, ratio=Math.min(devicePixelRatio,2);
  cv.width=w*ratio;cv.height=h*ratio;
  const c=cv.getContext('2d');
  c.scale(ratio,ratio);
  for(let row=0;row<36;row++){
    let t=row/35;
    for(let x=0;x<w;x+=5){
      let f=x/w;
      let y=h*(.24+t*.25+.14*Math.sin(7*f+3*t)+.09*Math.sin(4*f+1.2*t)-.1*f);
      c.fillStyle='rgba(61,129,238,'+(.44*f*f*(1-t*.52))+')';
      c.beginPath(); c.arc(x,y,.9,0,Math.PI*2); c.fill();
    }
  }
}
wave();
addEventListener('resize',()=>{highlight();wave()});

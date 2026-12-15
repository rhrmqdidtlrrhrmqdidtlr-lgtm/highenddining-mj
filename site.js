(function(){
var d=document,$=function(s,c){return(c||d).querySelector(s)},$$=function(s,c){return[].slice.call((c||d).querySelectorAll(s))};
var reduce=window.matchMedia&&matchMedia('(prefers-reduced-motion: reduce)').matches;
// hero slider
var slides=$$('.slide'),bar=$('.bar i'),cur=0,timer;
function show(n){cur=(n+slides.length)%slides.length;slides.forEach(function(s,i){s.classList.toggle('on',i===cur)});if(bar)bar.style.left=(cur*50)+'%';}
function auto(){clearInterval(timer);if(!reduce)timer=setInterval(function(){show(cur+1)},6000);}
var p=$('.prev'),n=$('.next');if(p)p.onclick=function(){show(cur-1);auto()};if(n)n.onclick=function(){show(cur+1);auto()};auto();
// mobile object-position
// drawer
var dr=$('#drawer'),mb=$('.menu-btn');
function setDr(o){dr.classList.toggle('open',o);dr.setAttribute('aria-hidden',!o);mb.setAttribute('aria-expanded',o);d.body.style.overflow=o?'hidden':'';if(o)$('.drawer-close').focus();else mb.focus();}
mb.onclick=function(){setDr(true)};$('.drawer-close').onclick=function(){setDr(false)};
$$('#drawer nav a').forEach(function(a){a.addEventListener('click',function(){if(a.getAttribute('href').charAt(0)==='#'){dr.classList.remove('open');dr.setAttribute('aria-hidden',true);mb.setAttribute('aria-expanded',false);d.body.style.overflow='';}})});
// lightbox
var lb=$('#lb'),li=$('#lb img');
function setLb(o){if(o&&!li.src)li.src=li.dataset.src;lb.classList.toggle('open',o);d.body.style.overflow=o?'hidden':'';if(o)$('.lb-close').focus();}
$$('[data-lb]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();setLb(true)})});
$('.lb-close').onclick=function(){setLb(false)};lb.addEventListener('click',function(e){if(e.target===lb||e.target.classList.contains('lb-body'))setLb(false)});
d.addEventListener('keydown',function(e){if(e.key==='Escape'){if(lb.classList.contains('open'))setLb(false);if(dr.classList.contains('open'))setDr(false);}});
// top
$('.top-btn').onclick=function(e){e.preventDefault();scrollTo({top:0,behavior:reduce?'auto':'smooth'})};
})();
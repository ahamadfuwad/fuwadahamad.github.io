var lb=document.getElementById('lb');
if(lb){document.addEventListener('click',function(e){var i=e.target.closest('.pg img');if(i){lb.querySelector('img').src=i.src;lb.classList.add('open')}else if(e.target.closest('#lb')){lb.classList.remove('open')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')})}
var hv=document.querySelector('.hv');
if(hv&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){
hv.addEventListener('error',function(){var f=document.createElement('iframe');f.className='hv';f.src='https://www.youtube-nocookie.com/embed/2NMigEzXZcY?autoplay=1&mute=1&loop=1&playlist=2NMigEzXZcY&controls=0&playsinline=1&modestbranding=1&rel=0';f.allow='autoplay';f.tabIndex=-1;f.setAttribute('aria-hidden','true');hv.replaceWith(f)});
var pt=window.matchMedia('(max-width:700px) and (orientation:portrait)').matches;hv.src=pt?hv.dataset.v:hv.dataset.h;hv.muted=true;var pl=hv.play();if(pl&&pl.catch)pl.catch(function(){})}
var L=window.LOOP,st=document.querySelector('.stage');
if(L&&st){var im=st.querySelectorAll('img'),c=0,t=0,tm,bad=0,lp=st.parentNode,rm=window.matchMedia('(prefers-reduced-motion:reduce)').matches;
function show(n){c=(n+L.length)%L.length;var p=new Image();p.onload=function(){bad=0;var o=im[t];t=1-t;im[t].src=p.src;im[t].classList.add('on');o.classList.remove('on')};p.onerror=function(){if(++bad<L.length)show(c+1)};p.src=L[c]}
function run(){clearInterval(tm);if(!rm)tm=setInterval(function(){show(c+1)},4500)}
lp.querySelector('.nx').onclick=function(){show(c+1);run()};lp.querySelector('.pv').onclick=function(){show(c-1);run()};
lp.addEventListener('mouseenter',function(){clearInterval(tm)});lp.addEventListener('mouseleave',run);
show(0);run()}

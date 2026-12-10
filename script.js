var lb=document.getElementById('lb');
if(lb){document.addEventListener('click',function(e){var i=e.target.closest('.pg img');if(i){lb.querySelector('img').src=i.src;lb.classList.add('open')}else if(e.target.closest('#lb')){lb.classList.remove('open')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')})}
var hv=document.querySelector('.hv');
if(hv&&!window.matchMedia('(prefers-reduced-motion:reduce)').matches){var pt=window.matchMedia('(max-width:700px) and (orientation:portrait)').matches;hv.src=pt?hv.dataset.v:hv.dataset.h;hv.muted=true;var pl=hv.play();if(pl&&pl.catch)pl.catch(function(){})}

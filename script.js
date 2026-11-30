var lb=document.getElementById('lb');
if(lb){document.addEventListener('click',function(e){var i=e.target.closest('.pg img');if(i){lb.querySelector('img').src=i.src;lb.classList.add('open')}else if(e.target.closest('#lb')){lb.classList.remove('open')}});
document.addEventListener('keydown',function(e){if(e.key==='Escape')lb.classList.remove('open')})}


(function(){var H=document.documentElement;if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&location.search.indexOf('still')<0)H.classList.add('mo');
document.addEventListener('DOMContentLoaded',function(){
var t=document.querySelectorAll('[data-r],.print');
if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})},{rootMargin:'0px 0px -15% 0px'});t.forEach(function(x){io.observe(x)})}else t.forEach(function(x){x.classList.add('in')});
var ly=scrollY,k=false;addEventListener('scroll',function(){if(k)return;k=true;requestAnimationFrame(function(){var y=scrollY;H.classList.toggle('hide-hd',y>ly&&y>300);ly=y;k=false})},{passive:true});
var n=0,b=document.querySelector('.bag');document.querySelectorAll('[data-add]').forEach(function(a){a.addEventListener('click',function(e){e.preventDefault();n++;b.textContent='Bag ('+n+')';a.textContent='Added';setTimeout(function(){a.textContent='Add to bag'},1400)})});
var v=document.querySelector('.film video'),s=document.querySelector('.film .snd');if(v&&s)s.addEventListener('click',function(){v.muted=!v.muted;s.textContent=v.muted?'Sound on':'Sound off';if(!v.muted){v.currentTime=0;v.play()}});
})})();

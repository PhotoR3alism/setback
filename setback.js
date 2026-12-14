{
// Footage: load each clip only when it nears the screen, pause it when it leaves.
const still=matchMedia('(prefers-reduced-motion: reduce)').matches||(navigator.connection&&navigator.connection.saveData);
const vids=[...document.querySelectorAll('video[data-src]')];
const play=v=>{if(!v.src){v.src=v.dataset.src;v.addEventListener('playing',()=>v.classList.add('live'),{once:true})}const p=v.play();if(p)p.catch(()=>{})};
if(!still&&vids.length){
 const vio=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting)play(e.target);else if(e.target.src)e.target.pause()}),{rootMargin:'300px 0px'});
 vids.forEach(v=>vio.observe(v));
}
// Range inputs: fill the track up to the thumb.
const fill=r=>r.style.setProperty('--v',((r.value-r.min)/(r.max-r.min)*100)+'%');
document.querySelectorAll('input[type=range]').forEach(r=>{fill(r);r.addEventListener('input',()=>fill(r))});
}

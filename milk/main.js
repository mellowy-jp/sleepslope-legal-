const $=s=>document.querySelector(s);
$('footer').before($('.download').cloneNode(true));
document.querySelectorAll('.qr').forEach(b=>b.onclick=()=>$('dialog').showModal());
const video=$('video'),play=$('#play');
let auto=!matchMedia('(prefers-reduced-motion: reduce)').matches;
function start(){video.muted=true;video.play().catch(()=>{play.textContent='再生'})}
video.onplay=()=>play.textContent='一時停止';
video.onpause=()=>play.textContent='再生';
play.onclick=()=>{auto=video.paused;if(auto)start();else video.pause()};
$('#replay').onclick=()=>{auto=true;video.currentTime=0;start()};
new IntersectionObserver(([entry])=>{if(entry.intersectionRatio>=.35){if(auto)start()}else if(!entry.isIntersecting){video.pause();video.currentTime=0}},{threshold:[0,.35]}).observe(video);

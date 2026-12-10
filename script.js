const target = new Date("2027-01-15T10:30:00+05:30").getTime();
function tick(){
 const now=Date.now(), diff=Math.max(0,target-now);
 const vals={days:Math.floor(diff/86400000),hours:Math.floor(diff%86400000/3600000),minutes:Math.floor(diff%3600000/60000),seconds:Math.floor(diff%60000/1000)};
 for(const [id,v] of Object.entries(vals)){const el=document.getElementById(id);if(el)el.textContent=String(v).padStart(2,"0");}
}
tick();setInterval(tick,1000);
const observer=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.classList.add("visible");observer.unobserve(e.target)}}),{threshold:.12});
document.querySelectorAll(".reveal").forEach(el=>observer.observe(el));
document.getElementById("openInvite").addEventListener("click",()=>document.getElementById("invitation").scrollIntoView({behavior:"smooth"}));
const audio=document.getElementById("bgMusic"),btn=document.getElementById("musicToggle");
btn.addEventListener("click",async()=>{if(audio.paused){try{await audio.play();btn.classList.add("playing");btn.innerHTML="♫ <span>Playing</span>"}catch(e){btn.innerHTML="♫ <span>Add music file</span>"}}else{audio.pause();btn.classList.remove("playing");btn.innerHTML="♫ <span>Music</span>"}});

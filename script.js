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
function setMusicState(playing){
  btn.classList.toggle("playing",playing);
  btn.innerHTML=playing ? '♫ <span>Playing</span>' : '♫ <span>Music</span>';
  btn.setAttribute("aria-label",playing ? "Pause background music" : "Play background music");
}
async function startMusic(){
  try{
    await audio.play();
    setMusicState(true);
    return true;
  }catch(error){
    // Browsers commonly block sound until the visitor interacts with the page.
    setMusicState(false);
    return false;
  }
}
// Try to start as soon as the invitation opens. If autoplay is blocked,
// start at the first visitor interaction (including the invitation-opening tap).
window.addEventListener("load",()=>{ startMusic(); });
let musicGestureHandled=false;
async function startAfterGesture(){
  if(musicGestureHandled || !audio.paused) return;
  musicGestureHandled=true;
  await startMusic();
}
["pointerdown","touchstart","keydown"].forEach(eventName=>{
  document.addEventListener(eventName,startAfterGesture,{once:true,passive:true});
});
btn.addEventListener("click",async()=>{
  if(audio.paused){ await startMusic(); }
  else{ audio.pause(); setMusicState(false); }
});

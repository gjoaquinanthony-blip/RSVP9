
document.addEventListener("DOMContentLoaded", () => {
  const audioEl = document.getElementById("bg-music");
  const curtains = document.querySelectorAll(".curtain");
  const petalsRoot = document.querySelector(".petals");

  // Entrance elements
  const entrance = document.getElementById("entrance");

  // Petals
  if (petalsRoot) {
    for (let i = 0; i < 36; i++) {
      const petal = document.createElement("div");
      petal.className = "petal";
      petal.style.left = Math.random()*100 + "vw";
      petal.style.animationDuration = (8 + Math.random()*6) + "s";
      petal.style.animationDelay = (Math.random()*4) + "s";
      petalsRoot.appendChild(petal);
    }
  }

  // Fade-in helper
  function fadeInAudio(el, target=1.0, step=0.04, interval=150){
    try { el.volume = 0.0; } catch(e){}
    const t = setInterval(() => {
      try {
        el.volume = Math.min(target, el.volume + step);
        if (el.volume >= target - 1e-3) clearInterval(t);
      } catch(e){ clearInterval(t); }
    }, interval);
  }

  // Entrance burst (pink & gold hearts & flowers)
  function entranceBurst(){
    const burstLayer = document.querySelector(".burst-layer") || (()=>{
      const bl = document.createElement("div"); bl.className = "burst-layer"; document.body.appendChild(bl); return bl;
    })();
    const symbols = ["💖","💗","🌸","🌷","✨","💞","💝"];
    const count = 60;
    const vw = Math.max(document.documentElement.clientWidth || 0, window.innerWidth || 0);
    for(let i=0;i<count;i++){
      const el = document.createElement("div");
      el.className = "burst-item";
      el.textContent = symbols[Math.floor(Math.random()*symbols.length)];
      const left = Math.random()*vw;
      el.style.left = left + "px";
      el.style.bottom = (Math.random()*20 - 10) + "px";
      el.style.animationDelay = (Math.random()*0.9) + "s";
      el.style.fontSize = (14 + Math.random()*18) + "px";
      el.style.transform = `translateX(${(Math.random()*40-20)}px)`;
      burstLayer.appendChild(el);
      setTimeout(()=> el.remove(), 3200);
    }
  }

  // Open curtains + start burst + start audio
  function revealAfterEntrance(){
    // 5s curtain open (handled in CSS); trigger class
    curtains.forEach(c => c.classList.add("open"));
    entranceBurst();
    // Audio: try autoplay; if blocked, play on first interaction
    const p = audioEl ? audioEl.play() : null;
    if (p && Promise.resolve(p)) {
      p.then(()=> fadeInAudio(audioEl)).catch(()=>{
        ["click","touchstart","keydown"].forEach(evt => {
          const once = () => { audioEl.play().then(()=>fadeInAudio(audioEl)); window.removeEventListener(evt, once); };
          window.addEventListener(evt, once, {once:true, passive:true});
        });
      });
    } else if (audioEl) {
      try { audioEl.play(); fadeInAudio(audioEl); } catch(e){}
    }
  }

  // Run entrance: fade in (CSS default), hold ~3s, fade out, then reveal
  function runEntrance(){
    if (!entrance) { revealAfterEntrance(); return; }
    entrance.style.opacity = "1";
    setTimeout(() => {
      entrance.classList.add("hide");
      setTimeout(() => {
        revealAfterEntrance();
        // remove entrance from DOM after animation
        setTimeout(()=> entrance.remove(), 1000);
      }, 900); // match fadeOut duration
    }, 3000); // visible duration
  }

  // Countdown to Nov 8, 2025 13:00 Asia/Manila
  const target = new Date("2025-11-08T13:00:00+08:00").getTime();
  const elD = document.querySelector(".cd-days");
  const elH = document.querySelector(".cd-hours");
  const elM = document.querySelector(".cd-mins");
  const elS = document.querySelector(".cd-secs");
  function tick(){
    const now = Date.now();
    let diff = Math.max(0, target - now);
    const d = Math.floor(diff / (1000*60*60*24));
    diff -= d*(1000*60*60*24);
    const h = Math.floor(diff / (1000*60*60));
    diff -= h*(1000*60*60);
    const m = Math.floor(diff / (1000*60));
    diff -= m*(1000*60);
    const s = Math.floor(diff / 1000);
    if(elD) elD.textContent = String(d).padStart(2,"0");
    if(elH) elH.textContent = String(h).padStart(2,"0");
    if(elM) elM.textContent = String(m).padStart(2,"0");
    if(elS) elS.textContent = String(s).padStart(2,"0");
  }
  tick(); setInterval(tick, 1000);

  // Go!
  runEntrance();
});

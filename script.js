

const ideas = [
  "Build your own 3D game 🎮",
  "Create an AI chatbot 🤖",
  "Design a futuristic city 🌆",
  "Learn JavaScript 💻",
  "Create a music playlist 🎧",
  "Start a YouTube channel 📹",
  "Explore the universe 🌌",
  "Build your own website 🚀",
  "Create digital art 🎨"
];

const quotes = [
  "Dream big. Start small. Act now.",
  "Your future is created by what you do today.",
  "Never stop learning.",
  "Great things take time.",
  "Believe in your own journey."
];

const $ = id => document.getElementById(id);

function updateClock() {
  $("clock").textContent = new Date().toLocaleTimeString("en-IN", {
    timeZone: "Asia/Kolkata",
    hour12: true
  });
}

function generateIdea() {
  $("result").textContent =
    ideas[Math.floor(Math.random() * ideas.length)];
}

function newQuote() {
  $("quote").textContent =
    '"' + quotes[Math.floor(Math.random() * quotes.length)] + '"';
}

$("generateBtn").addEventListener("click", generateIdea);
$("quoteBtn").addEventListener("click", newQuote);

updateClock();
setInterval(updateClock, 1000);

// ===============================
// NEONVERSE 5-MINUTE SPACE CINEMA
// ===============================

const canvas = $("spaceCanvas");
const ctx = canvas.getContext("2d");

let width, height;
let stars = [];
let particles = [];
let planets = [];

const TOTAL = 300;
let elapsed = 0;
let playing = false;
let lastFrame = 0;
let animationId = null;
let audioContext = null;
let musicEnabled = false;
let musicOscillator = null;

const scenes = [
  {time:0, title:"WELCOME TO NEONVERSE", sub:"THE UNIVERSE IS WAITING FOR YOU"},
  {time:35, title:"THE COSMIC JOURNEY", sub:"EVERY STAR HAS A STORY"},
  {time:75, title:"BEYOND THE STARS", sub:"EXPLORE THE UNKNOWN"},
  {time:115, title:"THE PURPLE NEBULA", sub:"BEAUTY BEYOND IMAGINATION"},
  {time:155, title:"INFINITE GALAXIES", sub:"THERE ARE NO LIMITS"},
  {time:195, title:"THE BLUE PLANET", sub:"A WORLD OF POSSIBILITIES"},
  {time:235, title:"THE FINAL FRONTIER", sub:"KEEP DREAMING"},
  {time:275, title:"THANK YOU FOR EXPLORING", sub:"WELCOME TO YOUR UNIVERSE"}
];

function resize() {
  const rect = canvas.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);

  width = rect.width;
  height = rect.height;

  canvas.width = width * dpr;
  canvas.height = height * dpr;

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

  createStars();
  createPlanets();
}

function createStars() {
  stars = Array.from({length:180}, () => ({
    x:Math.random()*width,
    y:Math.random()*height,
    size:Math.random()*1.8+.3,
    speed:Math.random()*1.2+.2,
    alpha:Math.random()
  }));
}

function createPlanets() {
  planets = [
    {x:width*.18,y:height*.25,r:28,color:"#8655ff"},
    {x:width*.78,y:height*.75,r:45,color:"#2379cc"},
    {x:width*.53,y:height*.13,r:12,color:"#f3a5ff"}
  ];
}

function drawBackground() {
  const bg = ctx.createLinearGradient(0,0,width,height);
  bg.addColorStop(0,"#08051c");
  bg.addColorStop(.5,"#101039");
  bg.addColorStop(1,"#030512");

  ctx.fillStyle = bg;
  ctx.fillRect(0,0,width,height);
}

function drawStars(delta) {
  stars.forEach(s => {
    s.y += s.speed * delta * .035;

    if(s.y > height) {
      s.y = 0;
      s.x = Math.random()*width;
    }

    s.alpha += (Math.random()-.5)*.05;
    s.alpha = Math.max(.2,Math.min(1,s.alpha));

    ctx.fillStyle = `rgba(255,255,255,${s.alpha})`;
    ctx.beginPath();
    ctx.arc(s.x,s.y,s.size,0,Math.PI*2);
    ctx.fill();
  });
}

function drawPlanets(time) {
  planets.forEach((p,i) => {
    const x = p.x + Math.sin(time*.0003+i)*12;
    const y = p.y + Math.cos(time*.0004+i)*8;

    const glow = ctx.createRadialGradient(
      x,y,2,x,y,p.r*2.7
    );

    glow.addColorStop(0,p.color);
    glow.addColorStop(1,"transparent");

    ctx.fillStyle = glow;
    ctx.beginPath();
    ctx.arc(x,y,p.r*2.7,0,Math.PI*2);
    ctx.fill();

    const planet = ctx.createRadialGradient(
      x-p.r*.3,y-p.r*.4,2,x,y,p.r
    );

    planet.addColorStop(0,"#ffffff");
    planet.addColorStop(.2,p.color);
    planet.addColorStop(1,"#08051c");

    ctx.fillStyle = planet;
    ctx.beginPath();
    ctx.arc(x,y,p.r,0,Math.PI*2);
    ctx.fill();
  });
}

function drawNebula(time) {
  const x = width*.5 + Math.sin(time*.0005)*width*.2;
  const y = height*.5 + Math.cos(time*.0004)*height*.2;

  const gradient = ctx.createRadialGradient(
    x,y,0,x,y,width*.5
  );

  gradient.addColorStop(0,"#803bff35");
  gradient.addColorStop(.5,"#1355aa15");
  gradient.addColorStop(1,"transparent");

  ctx.fillStyle = gradient;
  ctx.fillRect(0,0,width,height);
}

function drawShootingStar() {
  if(Math.random() < .025) {
    particles.push({
      x:Math.random()*width,
      y:Math.random()*height*.6,
      vx:8+Math.random()*5,
      vy:4+Math.random()*3,
      life:1
    });
  }

  particles.forEach(p => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= .018;

    ctx.strokeStyle = `rgba(150,210,255,${Math.max(0,p.life)})`;
    ctx.lineWidth = 2;

    ctx.beginPath();
    ctx.moveTo(p.x,p.y);
    ctx.lineTo(p.x-p.vx*4,p.y-p.vy*4);
    ctx.stroke();
  });

  particles = particles.filter(p => p.life>0);
}

function render(time) {
  const delta = Math.min(time-lastFrame || 16,50);
  lastFrame = time;

  drawBackground();
  drawNebula(time);
  drawStars(delta);
  drawPlanets(time);
  drawShootingStar();

  if(playing) {
    elapsed += delta/1000;
    updateCinema();
  }

  animationId = requestAnimationFrame(render);
}

function updateCinema() {
  const remaining = Math.max(0,TOTAL-elapsed);
  const mins = Math.floor(remaining/60);
  const secs = Math.floor(remaining%60);

  $("timer").textContent =
    `${String(mins).padStart(2,"0")}:${String(secs).padStart(2,"0")}`;

  $("progress").style.width =
    `${Math.min(100,elapsed/TOTAL*100)}%`;

  const current = [...scenes].reverse()
    .find(s => elapsed >= s.time) || scenes[0];

  $("sceneTitle").textContent = current.title;
  $("sceneSubtitle").textContent = current.sub;

  if(elapsed >= TOTAL) {
    elapsed = TOTAL;
    playing = false;
    stopMusic();
    $("playBtn").textContent = "↻ REPLAY EXPERIENCE";
    $("status").textContent = "JOURNEY COMPLETED ✨";
  }
}

function startExperience() {
  if(elapsed >= TOTAL) elapsed = 0;

  playing = true;
  $("playBtn").textContent = "Ⅱ PAUSE";
  $("status").textContent = "EXPLORING THE UNIVERSE...";
}

function pauseExperience() {
  playing = false;
  $("playBtn").textContent = "▶ RESUME";
  $("status").textContent = "EXPERIENCE PAUSED";
}

$("playBtn").addEventListener("click", () => {
  if(playing) pauseExperience();
  else startExperience();
});

$("restartBtn").addEventListener("click", () => {
  elapsed = 0;
  playing = false;
  particles = [];
  stopMusic();

  $("playBtn").textContent = "▶ PLAY EXPERIENCE";
  $("status").textContent = "READY TO EXPLORE";

  updateCinema();
});

function stopMusic() {
  if(musicOscillator) {
    try { musicOscillator.stop(); } catch(e) {}
    musicOscillator = null;
  }
  musicEnabled = false;
  $("musicBtn").textContent = "♫ MUSIC OFF";
}

$("musicBtn").addEventListener("click", async () => {
  if(musicEnabled) {
    stopMusic();
    return;
  }

  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    audioContext = audioContext || new AudioCtx();
    await audioContext.resume();

    musicOscillator = audioContext.createOscillator();
    const gain = audioContext.createGain();

    musicOscillator.type = "sine";
    musicOscillator.frequency.value = 110;
    gain.gain.value = 0.035;

    musicOscillator.connect(gain);
    gain.connect(audioContext.destination);
    musicOscillator.start();

    musicEnabled = true;
    $("musicBtn").textContent = "♫ MUSIC ON";
  } catch(e) {
    $("status").textContent = "AUDIO NOT AVAILABLE";
  }
});

window.addEventListener("resize",resize);

resize();
updateCinema();
render(0);

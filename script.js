/* 🎵 MUSIC */
const music = document.getElementById("bgMusic");
document.getElementById("startBtn").onclick = () => {
  music.play();
  document.getElementById("startBtn").style.display = "none";
  startExplosionTimer();
};

/* 🌌 GALAXY */
const galaxy = document.getElementById("galaxy");
const ctx = galaxy.getContext("2d");
galaxy.width = innerWidth;
galaxy.height = innerHeight;

const stars = [];
for (let i = 0; i < 500; i++) {
  stars.push({
    x: Math.random() * galaxy.width,
    y: Math.random() * galaxy.height,
    r: Math.random() * 1.5,
    s: Math.random() * 0.6
  });
}

function drawGalaxy() {
  ctx.clearRect(0,0,galaxy.width,galaxy.height);
  ctx.fillStyle = "white";
  stars.forEach(star => {
    ctx.beginPath();
    ctx.arc(star.x, star.y, star.r, 0, Math.PI*2);
    ctx.fill();
    star.y += star.s;
    if (star.y > galaxy.height) star.y = 0;
  });
  requestAnimationFrame(drawGalaxy);
}
drawGalaxy();

/* 🌀 FUNNEL PHOTOS */
const photos = [
  "img1.jpeg",
  "img2.jpeg",
  "img3.jpeg",
  "img4.jpeg",
  "img5.jpeg",
  "img6.jpeg",
  "img7.jpeg",
  "img8.jpeg"
];

const funnel = document.getElementById("photoFunnel");
const photoEls = [];

photos.forEach((src, i) => {
  const img = document.createElement("img");
  img.src = src;
  img.className = "funnel-photo";

  const angle = (i / photos.length) * Math.PI * 2;
  const depth = i * 140;

  img.style.transform = `
    rotateY(${angle}rad)
    translateZ(${depth}px)
  `;

  funnel.appendChild(img);
  photoEls.push(img);
});

/* 💥 FINAL EXPLOSION */
function startExplosionTimer() {
  setTimeout(explode, 12000); // after 12 sec
}

function explode() {
  funnel.style.animation = "none";

  photoEls.forEach(img => {
    const x = (Math.random() - 0.5) * 2000;
    const y = (Math.random() - 0.5) * 2000;
    const z = (Math.random() - 0.5) * 2000;

    img.style.transition = "1.2s ease-out";
    img.style.transform = `
      translate3d(${x}px, ${y}px, ${z}px)
      rotate(${Math.random()*720}deg)
      scale(0)
    `;
  });

  document.body.style.animation = "flash 0.3s ease 3";

  setTimeout(() => {
    document.getElementById("finalText").classList.add("show");
  }, 1200);
}

/* 🌠 FLASH EFFECT */
const style = document.createElement("style");
style.innerHTML = `
@keyframes flash {
  0% { background: white; }
  100% { background: black; }
}`;
document.head.appendChild(style);

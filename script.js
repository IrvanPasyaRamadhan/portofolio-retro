/* ============================================
   RETRO 80s PORTFOLIO — SCRIPT.JS
   ============================================ */

/* =====================
   1. CUSTOM CURSOR + TRAIL
   ===================== */
const canvas = document.getElementById("trailCanvas");
const ctx = canvas.getContext("2d");
let mouse = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
let particles = [];

function resizeCanvas() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

// Move cursor follower
document.addEventListener("mousemove", (e) => {
  mouse.x = e.clientX;
  mouse.y = e.clientY;
  document.body.style.setProperty("--cx", mouse.x + "px");
  document.body.style.setProperty("--cy", mouse.y + "px");

  // Spawn particle
  for (let i = 0; i < 3; i++) {
    particles.push({
      x: mouse.x,
      y: mouse.y,
      vx: (Math.random() - 0.5) * 2,
      vy: (Math.random() - 0.5) * 2 - 1,
      life: 1,
      decay: 0.03 + Math.random() * 0.03,
      size: 3 + Math.random() * 5,
      color: ["#00f5ff", "#ff2d78", "#39ff14", "#ffe600", "#bf00ff"][Math.floor(Math.random() * 5)],
    });
  }
});

function animateTrail() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  particles = particles.filter((p) => p.life > 0);
  particles.forEach((p) => {
    p.x += p.vx;
    p.y += p.vy;
    p.life -= p.decay;
    ctx.save();
    ctx.globalAlpha = p.life;
    ctx.shadowBlur = 10;
    ctx.shadowColor = p.color;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    // Pixel square particles
    ctx.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    ctx.restore();
  });
  requestAnimationFrame(animateTrail);
}
animateTrail();

/* =====================
   2. TYPEWRITER EFFECT
   ===================== */
const phrases = ["BACKEND AND FRONTEND", "LARAVEL ENJOYER", "COFFEE ADDICT", "BANGUN - NGODING - TIDUR", "Batam, Indonesia 🇮🇩"];
let phraseIdx = 0,
  charIdx = 0,
  deleting = false;
const typeEl = document.getElementById("typewriter");

function typeLoop() {
  const current = phrases[phraseIdx];
  if (!deleting) {
    typeEl.textContent = current.slice(0, ++charIdx);
    if (charIdx === current.length) {
      deleting = true;
      setTimeout(typeLoop, 1800);
      return;
    }
  } else {
    typeEl.textContent = current.slice(0, --charIdx);
    if (charIdx === 0) {
      deleting = false;
      phraseIdx = (phraseIdx + 1) % phrases.length;
    }
  }
  setTimeout(typeLoop, deleting ? 40 : 80);
}
typeLoop();

/* =====================
   3. SKILL BAR ANIMATION (IntersectionObserver)
   ===================== */
const skillFills = document.querySelectorAll(".skill-fill");

const skillObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const width = el.getAttribute("data-width") + "%";
        setTimeout(() => {
          el.style.width = width;
        }, 200);
        skillObserver.unobserve(el);
      }
    });
  },
  { threshold: 0.3 },
);

skillFills.forEach((el) => skillObserver.observe(el));

/* =====================
   4. DOT NAV — ACTIVE ON SCROLL
   ===================== */
const sections = document.querySelectorAll(".section");
const dots = document.querySelectorAll(".dot-nav .dot");

const navObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        const id = entry.target.id;
        dots.forEach((d) => d.classList.remove("active"));
        const active = document.querySelector(`.dot-nav a[href="#${id}"]`);
        if (active) active.classList.add("active");
      }
    });
  },
  { threshold: 0.4 },
);

sections.forEach((s) => navObserver.observe(s));

/* =====================
   5. CARD HOVER SOUND (Web Audio API) — subtle click
   ===================== */
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

function playPixelClick(freq = 440, type = "square") {
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.type = type;
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.07, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.0001, audioCtx.currentTime + 0.12);
  osc.start();
  osc.stop(audioCtx.currentTime + 0.12);
}

document.querySelectorAll(".card, .contact-card").forEach((card) => {
  card.addEventListener("mouseenter", () => playPixelClick(880, "square"));
});
document.querySelectorAll(".project-link").forEach((link) => {
  link.addEventListener("mouseenter", () => playPixelClick(660, "sine"));
});

/* =====================
   6. STAR FIELD IN HERO
   ===================== */
(function createStars() {
  const hero = document.querySelector(".hero");
  for (let i = 0; i < 80; i++) {
    const star = document.createElement("div");
    const size = Math.random() * 3 + 1;
    Object.assign(star.style, {
      position: "absolute",
      width: size + "px",
      height: size + "px",
      background: Math.random() > 0.5 ? "#fff" : "#00f5ff",
      left: Math.random() * 100 + "%",
      top: Math.random() * 100 + "%",
      borderRadius: "50%",
      opacity: Math.random() * 0.8 + 0.2,
      zIndex: 0,
      animation: `twinkle ${1.5 + Math.random() * 3}s ease-in-out infinite alternate`,
      animationDelay: Math.random() * 3 + "s",
    });
    hero.appendChild(star);
  }

  // Inject twinkle keyframe
  const style = document.createElement("style");
  style.textContent = `
    @keyframes twinkle {
      from { opacity: .15; transform: scale(.8); }
      to   { opacity: 1;   transform: scale(1.3); }
    }
  `;
  document.head.appendChild(style);
})();

/* =====================
   7. KONAMI CODE EASTER EGG
   ===================== */
const KONAMI = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];
let konamiIdx = 0;
const konamiMsg = document.getElementById("konamiMsg");

document.addEventListener("keydown", (e) => {
  if (e.key === KONAMI[konamiIdx]) {
    konamiIdx++;
    if (konamiIdx === KONAMI.length) {
      konamiMsg.classList.add("show");
      playPixelClick(220, "square");
      setTimeout(() => {
        playPixelClick(330, "square");
      }, 100);
      setTimeout(() => {
        playPixelClick(440, "square");
      }, 200);
      setTimeout(() => {
        playPixelClick(660, "sine");
      }, 300);
      setTimeout(() => {
        konamiMsg.classList.remove("show");
      }, 3000);
      konamiIdx = 0;
    }
  } else {
    konamiIdx = 0;
  }
});

/* =====================
   8. CARD ENTRANCE ANIMATION (fade-up on scroll)
   ===================== */
const style = document.createElement("style");
style.textContent = `
  [data-aos] {
    opacity: 0;
    transform: translateY(30px);
    transition: opacity .7s ease, transform .7s ease;
  }
  [data-aos].aos-visible {
    opacity: 1;
    transform: translateY(0);
  }
`;
document.head.appendChild(style);

const aosItems = document.querySelectorAll("[data-aos]");
const aosObserver = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry, i) => {
      if (entry.isIntersecting) {
        setTimeout(() => {
          entry.target.classList.add("aos-visible");
        }, i * 120);
        aosObserver.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.15 },
);
aosItems.forEach((el) => aosObserver.observe(el));

/* =====================
   9. PROJECT CARDS — RANDOM GLITCH ON HOVER
   ===================== */
document.querySelectorAll(".project-card").forEach((card) => {
  card.addEventListener("mouseenter", () => {
    card.style.animation = "cardGlitch .3s steps(2) 1";
    setTimeout(() => {
      card.style.animation = "";
    }, 300);
  });
});
const glitchStyle = document.createElement("style");
glitchStyle.textContent = `
  @keyframes cardGlitch {
    0%   { transform: translate(0,0); }
    25%  { transform: translate(-3px, 2px); filter: hue-rotate(30deg); }
    50%  { transform: translate(3px,-2px); filter: hue-rotate(-30deg); }
    75%  { transform: translate(-2px, 1px); }
    100% { transform: translate(0,0); filter: none; }
  }
`;
document.head.appendChild(glitchStyle);

/* =====================
   10. FOOTER RAINBOW BAR SPEED UP ON HOVER
   ===================== */
const footerBar = document.querySelector(".footer-bar");
if (footerBar) {
  footerBar.addEventListener("mouseenter", () => {
    footerBar.style.animationDuration = ".6s";
  });
  footerBar.addEventListener("mouseleave", () => {
    footerBar.style.animationDuration = "3s";
  });
}

/* =====================
   11. SCROLL PROGRESS BAR
   ===================== */
const progressBar = document.createElement("div");
Object.assign(progressBar.style, {
  position: "fixed",
  top: "0",
  left: "0",
  height: "3px",
  width: "0%",
  background: "linear-gradient(90deg, var(--cyan), var(--pink), var(--yellow))",
  zIndex: "9999",
  transition: "width .1s linear",
});
document.body.appendChild(progressBar);

window.addEventListener("scroll", () => {
  const scrollTop = window.scrollY;
  const docHeight = document.documentElement.scrollHeight - window.innerHeight;
  progressBar.style.width = (scrollTop / docHeight) * 100 + "%";
});

/* =====================
   12. CONSOLE WELCOME MESSAGE
   ===================== */
console.log(
  "%c\n██████╗ ███████╗████████╗██████╗  ██████╗ \n██╔══██╗██╔════╝╚══██╔══╝██╔══██╗██╔═══██╗\n██████╔╝█████╗     ██║   ██████╔╝██║   ██║\n██╔══██╗██╔══╝     ██║   ██╔══██╗██║   ██║\n██║  ██║███████╗   ██║   ██║  ██║╚██████╔╝\n╚═╝  ╚═╝╚══════╝   ╚═╝   ╚═╝  ╚═╝ ╚═════╝ \n\n🎮 RETRO PORTFOLIO v1.0 — ALEX SANTOSO\n📧 alexsantoso@email.com\n🐙 github.com/alexsantoso\n🕹️ Try the Konami Code: ↑↑↓↓←→←→BA\n",
  "color:#00f5ff; font-family:monospace; font-size:11px;",
);

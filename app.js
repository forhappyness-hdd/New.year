const cfg = window.CARD_CONFIG;
const deck = document.getElementById("deck");
const navBar = document.getElementById("navBar");
const prevBtn = document.getElementById("prevBtn");
const nextBtn = document.getElementById("nextBtn");
const audioBtn = document.getElementById("audioBtn");
const bgMusic = document.getElementById("bgMusic");

bgMusic.src = cfg.musicFile;

const targetTime = new Date(cfg.targetDateIST).getTime();
let isUnlocked = Date.now() >= targetTime;

const screensData = [{ type: "countdown", ...cfg.lockScreen }, ...cfg.screens];
let current = 0;
let touchStartX = 0;

function renderDeck() {
  deck.innerHTML = "";

  screensData.forEach((s, idx) => {
    const el = document.createElement("section");
    el.className = `screen ${idx === current ? "active" : ""}`;

    if (s.type === "countdown") {
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <h1 class="title">${s.title}</h1>
        <p class="subtitle">${s.subtitle}</p>
        <div class="countdown">
          <div class="cd-box"><strong id="cdDays">00</strong><span>DAYS</span></div>
          <div class="cd-box"><strong id="cdHrs">00</strong><span>HRS</span></div>
          <div class="cd-box"><strong id="cdMin">00</strong><span>MIN</span></div>
          <div class="cd-box"><strong id="cdSec">00</strong><span>SEC</span></div>
        </div>
        <div class="lock-badge" id="lockBadge">${s.lockedHint || "Locked until 2027"}</div>
      `;
    } else if (s.type === "shimmer") {
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <p class="shimmer-text">${s.title}<span class="emoji-fix">${s.emoji || ""}</span></p>
      `;
    } else if (s.type === "jokes") {
      const pillsHtml = s.items
        .map((item, i) => `<button class="pill" data-joke="${i}">${item.label}</button>`)
        .join("");
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <h2 class="title">${s.title}</h2>
        <div class="pills">${pillsHtml}</div>
        <div class="reply-toast" id="jokeReply"></div>
      `;
    } else if (s.type === "finale") {
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <h2 class="title">${s.title}<span class="emoji-fix">${s.emoji || ""}</span></h2>
        <p class="subtitle">${s.subtitle || ""}</p>
      `;
    } else if (s.type === "outro") {
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <h2 class="title">${s.title} <span class="emoji-fix">${s.emojis || ""}</span></h2>
        <div class="pills">
          <button class="btn primary" id="replayBtn">${s.replayText}</button>
          <button class="btn" id="shareBtn">${s.shareText}</button>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="eyebrow">${s.eyebrow}</div>
        <h2 class="title">${s.title}</h2>
        ${s.emojis ? `<div class="subtitle"><span class="emoji-fix">${s.emojis}</span></div>` : ""}
        ${s.subtitle ? `<p class="subtitle">${s.subtitle}</p>` : ""}
        ${s.hint ? `<p class="hint">${s.hint}</p>` : ""}
      `;
    }

    if (s.type === "tap") {
      el.addEventListener("click", (e) => {
        if (!isUnlocked || e.target.closest("button")) return;
        spawnBurst(e.clientX, e.clientY, 26);
        showPopText(e.clientX, e.clientY, s.popText || "✨");
      });
    }

    deck.appendChild(el);
  });

  bindScreenActions();
  updateNav();
}

function bindScreenActions() {
  document.querySelectorAll("[data-joke]").forEach((btn) => {
    btn.addEventListener("click", (e) => {
      if (!isUnlocked) return;
      const i = Number(btn.dataset.joke);
      const item = cfg.screens.find((sc) => sc.type === "jokes")?.items[i];
      const out = document.getElementById("jokeReply");
      if (item && out) {
        out.textContent = item.reply;
        spawnBurst(e.clientX, e.clientY, 18);
      }
    });
  });

  const replayBtn = document.getElementById("replayBtn");
  if (replayBtn) {
    replayBtn.addEventListener("click", () => {
      goTo(isUnlocked ? 1 : 0);
    });
  }

  const shareBtn = document.getElementById("shareBtn");
  if (shareBtn) {
    shareBtn.addEventListener("click", async () => {
      if (navigator.share) {
        await navigator.share({ text: cfg.shareText, url: location.href }).catch(() => {});
      } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(cfg.shareText).catch(() => {});
        showPopText(window.innerWidth / 2, window.innerHeight / 2, "Copied!");
      }
    });
  }
}

function goTo(index) {
  if (!isUnlocked) {
    current = 0;
  } else {
    current = Math.max(1, Math.min(screensData.length - 1, index));
  }
  document.querySelectorAll(".screen").forEach((el, i) => {
    el.classList.toggle("active", i === current);
  });
  updateNav();
  if (isUnlocked && (current === 1 || current === screensData.length - 2)) {
    volleyFireworks(4);
  }
}

function updateNav() {
  if (!isUnlocked) {
    navBar.classList.add("hidden");
    return;
  }
  navBar.classList.remove("hidden");
  prevBtn.disabled = current <= 1;
  nextBtn.disabled = current >= screensData.length - 1;
}

prevBtn.addEventListener("click", () => {
  if (!isUnlocked) return;
  tryPlayMusic();
  goTo(current - 1);
});

nextBtn.addEventListener("click", () => {
  if (!isUnlocked) return;
  tryPlayMusic();
  goTo(current + 1);
});

deck.addEventListener("touchstart", (e) => {
  if (!isUnlocked) return;
  touchStartX = e.touches[0].clientX;
}, { passive: true });

deck.addEventListener("touchend", (e) => {
  if (!isUnlocked) return;
  const dx = e.changedTouches[0].clientX - touchStartX;
  if (Math.abs(dx) > 55) {
    tryPlayMusic();
    dx < 0 ? goTo(current + 1) : goTo(current - 1);
  }
}, { passive: true });

function tryPlayMusic() {
  if (!bgMusic.paused) return;
  bgMusic.play().then(() => {
    audioBtn.textContent = "🔊";
  }).catch(() => {});
}

audioBtn.addEventListener("click", () => {
  if (bgMusic.paused) {
    bgMusic.play().then(() => { audioBtn.textContent = "🔊"; }).catch(() => {});
  } else {
    bgMusic.pause();
    audioBtn.textContent = "🔇";
  }
});

function showPopText(x, y, text) {
  const tag = document.createElement("div");
  tag.className = "pop-float";
  tag.textContent = text;
  tag.style.left = `${x}px`;
  tag.style.top = `${y}px`;
  document.body.appendChild(tag);
  setTimeout(() => tag.remove(), 1150);
}

function updateCountdown() {
  const diff = Math.max(0, targetTime - Date.now());
  const d = Math.floor(diff / 86400000);
  const h = Math.floor((diff / 3600000) % 24);
  const m = Math.floor((diff / 60000) % 60);
  const s = Math.floor((diff / 1000) % 60);
  const pad = (n) => String(n).padStart(2, "0");
  const set = (id, v) => { const el = document.getElementById(id); if (el) el.textContent = pad(v); };
  set("cdDays", d); set("cdHrs", h); set("cdMin", m); set("cdSec", s);

  if (diff <= 0 && !isUnlocked) {
    isUnlocked = true;
    const badge = document.getElementById("lockBadge");
    if (badge) badge.textContent = "Unlocked · 2027";
    tryPlayMusic();
    goTo(1);
    volleyFireworks(6);
  }
}

setInterval(updateCountdown, 1000);

/* Stars & Fireworks Canvas */
const canvas = document.getElementById("skyCanvas");
const ctx = canvas.getContext("2d");
let sparks = [];
const stars = Array.from({ length: 85 }, () => ({
  x: Math.random(),
  y: Math.random(),
  r: Math.random() * 1.6 + 0.4,
  a: Math.random()
}));

function resize() {
  canvas.width = window.innerWidth;
  canvas.height = window.innerHeight;
}
resize();
window.addEventListener("resize", resize);

function spawnBurst(x, y, count = 36) {
  const palette = ["#f6d38b", "#ff8fb1", "#9be7ff", "#fff5d6", "#c89bff"];
  for (let i = 0; i < count; i++) {
    const angle = (Math.PI * 2 * i) / count + Math.random() * 0.2;
    const speed = Math.random() * 4.5 + 1.4;
    sparks.push({
      x, y,
      vx: Math.cos(angle) * speed,
      vy: Math.sin(angle) * speed,
      life: 1,
      decay: Math.random() * 0.02 + 0.014,
      color: palette[i % palette.length]
    });
  }
}

function volleyFireworks(times = 3) {
  for (let i = 0; i < times; i++) {
    setTimeout(() => {
      spawnBurst(
        canvas.width * (0.2 + Math.random() * 0.6),
        canvas.height * (0.18 + Math.random() * 0.35),
        42
      );
    }, i * 240);
  }
}

function loop() {
  ctx.clearRect(0, 0, canvas.width, canvas.height);

  for (const st of stars) {
    st.a += 0.015;
    ctx.globalAlpha = 0.35 + Math.sin(st.a) * 0.35;
    ctx.fillStyle = "#ffffff";
    ctx.beginPath();
    ctx.arc(st.x * canvas.width, st.y * canvas.height, st.r, 0, Math.PI * 2);
    ctx.fill();
  }

  for (let i = sparks.length - 1; i >= 0; i--) {
    const p = sparks[i];
    p.x += p.vx;
    p.y += p.vy;
    p.vy += 0.06;
    p.life -= p.decay;
    if (p.life <= 0) {
      sparks.splice(i, 1);
      continue;
    }
    ctx.globalAlpha = p.life;
    ctx.fillStyle = p.color;
    ctx.beginPath();
    ctx.arc(p.x, p.y, 2.4, 0, Math.PI * 2);
    ctx.fill();
  }

  ctx.globalAlpha = 1;
  requestAnimationFrame(loop);
}
loop();
renderDeck();
updateCountdown();
if (isUnlocked) {
  goTo(1);
}

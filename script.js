// =========================================================
//  ✏️  YAHAN APNA, SALI JI KA NAAM, PHOTOS & NOTE EDIT KARO
// =========================================================
const CONFIG = {
  saliName: 'Sali Ji',            // Sali ji ka naam likh sakte ho
  fromName: 'Aapke Jiju',         // Apna naam ya 'Aapke Jiju'

  // Apni 4 photos 'photos/' folder me 1.jpg, 2.jpg, 3.jpg, 4.jpg naam se rakho
  photos: [
    './photos/1.jpg',
    './photos/2.jpg',
    './photos/3.jpg',
    './photos/4.jpg'              // Finale photo
  ],

  captions: [
    'Full drama queen 😄',
    'Always spreading smiles ✨',
    'Coolest Sali Ji ever! 😎'
  ],

  note: `Happy New Year 2027, Sali Ji! ✨

Naya saal aa gaya hai, to socha bas simple message ki jagah ek chhota sa fun surprise bana dun.

Hamesha aise hi haste raho, khush raho, aur apne saare dreams poore karo. Life me zero stress, dher saari success, aur unlimited masti mile is saal!`,
  finaleCaption: 'Best Sali Ji Vibes · 2027'
};
// =========================================================

const $ = id => document.getElementById(id);
const esc = s => String(s || '')
  .replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;')
  .replace(/"/g,'&quot;').replace(/'/g,'&#39;');

function imgSlot(src, label){
  return `<div style="width:100%">
    <img src="${src}" alt="${esc(label)}" onerror="this.style.display='none';this.nextElementSibling.style.display='flex'">
    <div class="ph" style="display:none"><span style="font-size:30px">📸</span><span>${esc(label)}</span></div>
  </div>`;
}

document.title = `Happy New Year 2027, ${CONFIG.saliName}! ✨`;

const app = $('app');
app.innerHTML = `
  <!-- 1. VIP New Year Pass -->
  <section class="screen active" id="s1">
    <p class="kicker">New Year Special · 2027</p>
    <h1 class="title">Oye ${esc(CONFIG.saliName)}! ✨</h1>
    <div class="vip-pass" id="openPass" role="button" tabindex="0">
      <span class="vip-badge">VIP Pass · 2027</span>
      <div class="vip-icon">🎉</div>
      <p class="vip-to">For ${esc(CONFIG.saliName)}</p>
      <p class="vip-tap">Tap to open</p>
    </div>
    <p class="sub">From ${esc(CONFIG.fromName)} 😄</p>
  </section>

  <!-- 2. Playful Party Deal -->
  <section class="screen" id="s2">
    <div class="glass-card">
      <p class="kicker">Pehle Ek Chhoti Si Deal</p>
      <h2 class="title" style="font-size:clamp(24px,6.8vw,32px)">Is saal party &amp; treat doge na? 🍕</h2>
      <p class="sub">Seedha haan bol do, option B khatarnak hai 😉</p>
      <div class="btn-row">
        <button type="button" class="btn-gold" id="dealYesBtn">Pakka! Done 😎</button>
        <button type="button" class="btn-ghost" id="dealNoBtn">No</button>
      </div>
    </div>
  </section>

  <!-- 3. Teal & Gold Gift Box -->
  <section class="screen" id="s3">
    <p class="kicker">Surprise Time</p>
    <div class="gift-stage" id="giftStage" role="button" tabindex="0">
      <div class="gift-box">
        <div class="gift-rib"></div>
        <div class="gift-lid"><span class="gift-bow">🎀</span></div>
      </div>
    </div>
    <p class="sub" id="giftHint">Tap the gift box ✨</p>
    <div class="gift-reveal" id="giftReveal">
      <h2 class="title" style="font-size:clamp(23px,6.2vw,30px);margin-top:12px">Ek mast sa New Year card hai aapke liye! 🎊</h2>
      <div class="btn-row"><button type="button" class="btn-coral" id="toPolBtn">Dekho →</button></div>
    </div>
  </section>

  <!-- 4. Light Mint-Ivory Polaroids -->
  <section class="screen" id="s4">
    <p class="kicker dark">Best Vibes Only</p>
    <h2 class="title dark">Moments &amp; Masti ✨</h2>
    <div class="pol-grid">
      <figure class="pol"><span class="pol-pin">📍</span>${imgSlot(CONFIG.photos[0], 'Photo 1')}<figcaption class="pol-cap">${esc(CONFIG.captions[0])}</figcaption></figure>
      <figure class="pol"><span class="pol-pin">⭐</span>${imgSlot(CONFIG.photos[1], 'Photo 2')}<figcaption class="pol-cap">${esc(CONFIG.captions[1])}</figcaption></figure>
      <figure class="pol"><span class="pol-pin">✨</span>${imgSlot(CONFIG.photos[2], 'Photo 3')}<figcaption class="pol-cap">${esc(CONFIG.captions[2])}</figcaption></figure>
    </div>
    <button type="button" class="btn-teal" id="toNoteBtn">Read the note →</button>
  </section>

  <!-- 5. Fun New Year Note -->
  <section class="screen" id="s5">
    <p class="kicker">A Quick Note For You</p>
    <h2 class="title" style="font-size:clamp(26px,6.8vw,34px)">Dear ${esc(CONFIG.saliName)} ✨</h2>
    <article class="note-card">
      <div class="note-text">${esc(CONFIG.note)}</div>
      <div class="note-sign">— ${esc(CONFIG.fromName)} 😎</div>
    </article>
    <button type="button" class="btn-gold" id="toQBtn">One last question →</button>
  </section>

  <!-- 6. Fun Final Question -->
  <section class="screen" id="s6">
    <div class="glass-card">
      <p class="kicker">One Last Question</p>
      <h2 class="title" style="font-size:clamp(24px,6.6vw,32px)">2027 me bhi full masti &amp; smile guaranteed? 😄</h2>
      <div class="btn-row">
        <button type="button" class="btn-gold" id="qYes1">100% Yes! 🎉</button>
        <button type="button" class="btn-coral" id="qYes2">Of course! ✨</button>
      </div>
      <div style="margin-top:12px">
        <button type="button" class="btn-ghost" id="qNoBtn">No</button>
      </div>
    </div>
  </section>

  <!-- 7. Grand Finale -->
  <section class="screen" id="s7">
    <p class="kicker">Cheers To The New Year</p>
    <div class="year-tag">2027</div>
    <div class="final-frame">
      ${imgSlot(CONFIG.photos[3], 'Photo 4')}
      <p class="pol-cap" style="margin-top:8px">${esc(CONFIG.finaleCaption)}</p>
    </div>
    <h2 class="title" style="font-size:clamp(26px,7vw,36px)">Happy New Year,<br>${esc(CONFIG.saliName)}! 🎆</h2>
    <p class="sub">Stay happy, stay awesome &amp; keep smiling always!</p>
    <p class="final-foot">Made with good vibes · ${esc(CONFIG.fromName)}</p>
    <button type="button" class="btn-gold" id="replayBtn">Open Again 🔁</button>
  </section>
`;

function go(id, light = false){
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
  $(id).classList.add('active');
  document.body.classList.toggle('light-bg', light);
  window.scrollTo({ top: 0, behavior: 'smooth' });
}

// Music controls (hides quietly if audio/music.mp3 isn't uploaded)
const bgAudio = $('bgAudio'), musicBtn = $('musicBtn');
let musicOk = true;
bgAudio.addEventListener('error', () => { musicOk = false; musicBtn.style.display = 'none'; });
function playMusic(){
  if (!musicOk) return;
  bgAudio.play().then(() => musicBtn.classList.add('playing')).catch(() => {});
}
musicBtn.addEventListener('click', () => {
  if (!musicOk) return;
  if (bgAudio.paused) playMusic();
  else { bgAudio.pause(); musicBtn.classList.remove('playing'); }
});

// No Modal using cat.jpg
const noModal = $('noModal');
const noSeq = [
  ['NO?! 😼', 'Treat deni padegi Sali Ji!'],
  ['Soch lo dobara… 😅', 'Button galat dab gaya shayad!'],
  ['Chalo maan jao! 😎', 'Try the shiny button instead ✨']
];
let noIdx = 0;
function showNo(){
  const [t, s] = noSeq[noIdx++ % noSeq.length];
  $('noTitle').textContent = t;
  $('noSub').textContent = s;
  noModal.classList.add('show');
  noModal.setAttribute('aria-hidden', 'false');
}
$('noRetry').addEventListener('click', () => {
  noModal.classList.remove('show');
  noModal.setAttribute('aria-hidden', 'true');
});

// Flow Wiring
const openPass = $('openPass');
const startCard = () => {
  playMusic();
  burst(window.innerWidth / 2, window.innerHeight * 0.42, 42);
  setTimeout(() => go('s2', false), 350);
};
openPass.addEventListener('click', startCard);
openPass.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); startCard(); } });

$('dealYesBtn').addEventListener('click', () => go('s3', false));
$('dealNoBtn').addEventListener('click', showNo);

let giftOpened = false;
const giftStage = $('giftStage');
const openGift = () => {
  if (giftOpened) return;
  giftOpened = true;
  giftStage.classList.add('open');
  $('giftHint').style.opacity = '0';
  burst(window.innerWidth / 2, window.innerHeight * 0.42, 55);
  setTimeout(() => $('giftReveal').classList.add('show'), 420);
};
giftStage.addEventListener('click', openGift);
giftStage.addEventListener('keydown', e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openGift(); } });

$('toPolBtn').addEventListener('click', () => go('s4', true));
$('toNoteBtn').addEventListener('click', () => go('s5', false));
$('toQBtn').addEventListener('click', () => go('s6', false));

const toFinale = () => {
  go('s7', false);
  setTimeout(() => burst(window.innerWidth * 0.3, window.innerHeight * 0.28, 60), 220);
  setTimeout(() => burst(window.innerWidth * 0.7, window.innerHeight * 0.28, 60), 520);
};
$('qYes1').addEventListener('click', toFinale);
$('qYes2').addEventListener('click', toFinale);
$('qNoBtn').addEventListener('click', showNo);

$('replayBtn').addEventListener('click', () => {
  giftOpened = false;
  giftStage.classList.remove('open');
  $('giftHint').style.opacity = '1';
  $('giftReveal').classList.remove('show');
  noIdx = 0;
  go('s1', false);
});

// Gold & Coral Sparkles Canvas
const canvas = $('fxCanvas'), ctx = canvas.getContext('2d');
let cw = 0, ch = 0;
const resize = () => { cw = canvas.width = window.innerWidth; ch = canvas.height = window.innerHeight; };
resize();
window.addEventListener('resize', resize);

const stars = Array.from({ length: 34 }, () => ({
  x: Math.random() * 1400, y: Math.random() * 900,
  r: 1 + Math.random() * 2.1, vy: -(0.14 + Math.random() * 0.32), a: 0.16 + Math.random() * 0.32
}));
const sparks = [];
function burst(x, y, n){
  const cols = ['#f4c96b','#ff7d6b','#ffffff','#56c2c6','#ffe59e'];
  for (let i = 0; i < n; i++) {
    const a = Math.random() * Math.PI * 2, s = 2.4 + Math.random() * 5.6;
    sparks.push({ x, y, vx: Math.cos(a)*s, vy: Math.sin(a)*s - 2.6, sz: 4+Math.random()*5, r: Math.random()*Math.PI, vr: (Math.random()-.5)*.22, c: cols[i%cols.length], life: 1 });
  }
}
(function tick(){
  ctx.clearRect(0, 0, cw, ch);
  for (const p of stars) {
    p.y += p.vy;
    if (p.y < -10) { p.y = ch + 10; p.x = Math.random() * cw; }
    ctx.beginPath(); ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
    ctx.fillStyle = `rgba(244,201,107,${p.a})`; ctx.fill();
  }
  for (let i = sparks.length - 1; i >= 0; i--) {
    const k = sparks[i];
    k.x += k.vx; k.y += k.vy; k.vy += 0.13; k.r += k.vr; k.life -= 0.013;
    if (k.life <= 0 || k.y > ch + 20) { sparks.splice(i, 1); continue; }
    ctx.save(); ctx.translate(k.x, k.y); ctx.rotate(k.r); ctx.globalAlpha = k.life;
    ctx.fillStyle = k.c; ctx.fillRect(-k.sz/2, -k.sz/2, k.sz, k.sz*.62); ctx.restore();
  }
  requestAnimationFrame(tick);
})();

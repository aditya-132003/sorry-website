/* ====== EDIT THIS PART ====== (or share a link like  ?to=Sam&from=Aarav ) */
const P = new URLSearchParams(location.search);
const C = {
  to: P.get('to') || 'my friend',
  from: P.get('from') || 'Adi',
  letter: [
    "I know I messed up, and I've been replaying it in my head all night.",
    "Our friendship matters more to me than being right ever could.",
    " sorry. You deserve much better from me, and I'll do better.",
    "Give me the chance to make it up to you."
  ],
  secret: "You're one of my favourite people. I'd rather be wrong and have you than be right and lose you.",
  promises: [
    ["🍕", "Pizza night, my treat"], ["🍰", "Cheesecake"],
    ["☕", "Coffee pilata hu chl"], ["🎬", "Movie night, your pick (Doomsday or DUne)"],
    ["📞", "I'll call or text, every time so we dont lose touch"], ["👂", "Listening first, talking second"]
  ],
memories: [
  [ "⭐", "Chapter I: The Noida Takeover", "Rashinator has officially entered the chat." ],
  [ "😄", "Chapter II: Secret Lore", "Speaking in fluent gibberish that nobody else gets." ],
  [ "🌱", "Chapter III: Stuck With Me", "Spoiler alert: You're not getting rid of me anytime soon." ]
]

};
/* ============================ */

const $ = s => document.querySelector(s), stage = $('#stage');
let i = 0;
document.title = `Sorry, ${C.to}`;
$('#ttl').textContent = `To ${C.to}`;

const steps = [
  () => [`<div class="card"><div class="big">🥺</div><h1>I'm really, really sorry</h1>
    <p>I built this little world just to say it. Play, scratch, promise, forgive. Take your time. I'll be right here.</p>
    <p><button class="btn" id="go">let's begin</button></p></div>`, () => $('#go').onclick = () => show(1)],

  () => [`<div class="card"><svg class="bear" id="bear" viewBox="0 0 120 120"></svg><h2>Anger-o-Meter</h2>
    <span class="tag" id="lbl"></span><div class="meter"></div>
    <input type="range" id="rg" min="0" max="100" value="100" aria-label="Anger level">
    <div class="row"><span>YAY</span><span>Fuming</span></div><p id="hint"></p></div>`, meter],

  () => [`<div class="card"><h2>A tiny secret 🤫</h2><p>Scratch with your finger</p>
    <div class="scr"><span>${C.secret}</span><canvas id="cv" width="500" height="300"></canvas></div></div>`, scratch],

  () => [`<div class="card"><h2>Sweet Bribery Desk 🎁</h2><p>Tick the promises, then make them official.</p>
    <div class="list">${C.promises.map(([e, t]) => `<label><input type="checkbox"><span style="font-size:26px">${e}</span><span>${t}</span></label>`).join('')}</div>
    <button class="btn" id="lock">Lock it in</button><p id="ok"></p></div>`, () => {
      $('#lock').onclick = () => {
        const n = document.querySelectorAll('.list input:checked').length;
        $('#ok').textContent = n ? `${n} promise${n > 1 ? 's' : ''} locked in. Anger down ${Math.min(n * 10, 60)}%. 💝` : 'Tick at least one, I mean it!';
        if (n) confetti(12);
      };
    }],

  () => [`<div class="card"><div class="big">💌</div><h2>From the bottom of my heart</h2>
    <div class="letter">${C.letter.map(l => `<p style="color:inherit">${l}</p>`).join('')}</div><p class="sig">${C.from} 💗</p></div>`, null],

  () => [`<div class="card"><h2>Memory Lane 🌸</h2><div class="tl">${C.memories.map(([e, t, d]) => `<div><span>${e}</span><section><b>${t}</b><p>${d}</p></section></div>`).join('')}</div></div>`, null],

  () => [`<div class="card"><div class="big">🥺</div><h2>So... will you forgive me?</h2>
    <p id="msg">There's a right answer... and a running one 😌</p>
    <div class="arena"><button class="btn" id="yes">Yes, I forgive you!</button><button class="pill" id="no">No 🙃</button></div></div>`, forgive]
];

function show(n) {
  i = Math.max(0, Math.min(steps.length - 1, n));
  const [html, bind] = steps[i]();
  stage.innerHTML = html;
  bind && bind();
  $('#dots').innerHTML = steps.map((_, k) => `<i class="${k === i ? 'on' : ''}"></i>`).join('');
  $('#back').style.visibility = i ? 'visible' : 'hidden';
  $('#next').style.display = (i === 0 || i === steps.length - 1) ? 'none' : '';
  scrollTo(0, 0);
}
$('#back').onclick = () => show(i - 1);
$('#next').onclick = () => show(i + 1);

function meter() {
  const rg = $('#rg');
  const levels = [[80, 'Fuming', 'Take a deep breath... try sliding me left to calm down.'], [60, 'Grumpy', 'Okay, getting somewhere.'],
    [40, 'Thawing', 'I see a tiny smile coming.'], [20, 'Almost there', 'So close. One more nudge.'], [-1, 'YAY YAY', 'There it is. Thank you. 💗']];
  const draw = () => {
    const v = +rg.value, [, l, h] = levels.find(x => v > x[0]);
    $('#lbl').textContent = l; $('#hint').textContent = h;
    const mouth = v > 60 ? 'M40 90 Q60 76 80 90' : v > 30 ? 'M42 86 L78 86' : 'M40 82 Q60 98 80 82';
    $('#bear').innerHTML = `<circle cx="28" cy="30" r="14" fill="#b88a6a"/><circle cx="92" cy="30" r="14" fill="#b88a6a"/>
      <circle cx="60" cy="64" r="44" fill="#c0937a"/><ellipse cx="60" cy="76" rx="24" ry="20" fill="#ecd2bb"/>
      <circle cx="46" cy="58" r="4" fill="#222"/><circle cx="74" cy="58" r="4" fill="#222"/>
      ${v > 60 ? '<path d="M38 46 L54 52 M82 46 L66 52" stroke="#222" stroke-width="3" stroke-linecap="round"/>' : ''}
      ${v > 80 ? '<path d="M46 66 v8 M74 66 v8" stroke="#6ab8e8" stroke-width="3" stroke-linecap="round"/>' : ''}
      <ellipse cx="60" cy="74" rx="5" ry="3.5" fill="#222"/><path d="${mouth}" stroke="#222" stroke-width="3" fill="none" stroke-linecap="round"/>`;
    if (v < 5) confetti(10);
  };
  rg.oninput = draw; draw();
}

function scratch() {
  const cv = $('#cv'), x = cv.getContext('2d');
  const g = x.createLinearGradient(0, 0, 500, 300);
  g.addColorStop(0, '#f7bfd0'); g.addColorStop(.5, '#ef88a8'); g.addColorStop(1, '#fbd9e3');
  x.fillStyle = g; x.fillRect(0, 0, 500, 300);
  x.fillStyle = '#fff'; x.font = 'bold 30px sans-serif'; x.textAlign = 'center';
  x.fillText('✦ Scratch to reveal ✦', 250, 150);
  let down = false, n = 0;
  const pt = e => { const r = cv.getBoundingClientRect(); return [(e.clientX - r.left) * 500 / r.width, (e.clientY - r.top) * 300 / r.height]; };
  const dig = e => {
    if (!down) return;
    const [px, py] = pt(e); x.globalCompositeOperation = 'destination-out';
    x.beginPath(); x.arc(px, py, 26, 0, 7); x.fill();
    if (++n % 8) return;
    const d = x.getImageData(0, 0, 500, 300).data; let c = 0;
    for (let k = 3; k < d.length; k += 160) if (!d[k]) c++;
    if (c / (d.length / 160) > .45) { cv.classList.add('gone'); confetti(14); down = false; }
  };
  cv.onpointerdown = e => { down = true; cv.setPointerCapture(e.pointerId); dig(e); };
  cv.onpointermove = dig; cv.onpointerup = () => down = false;
}

function forgive() {
  const no = $('#no'), yes = $('#yes'), arena = $('.arena');
  const lines = ['Nice try 😏', 'Too slow!', 'Are you sure?', 'The button is shy 🙈', 'Just say yes 🥹', 'I believe in you!'];
  let dodges = 0;
  const run = e => {
    e && e.preventDefault();
    const a = arena.getBoundingClientRect();
    no.style.right = 'auto'; no.style.bottom = 'auto';
    no.style.left = Math.random() * (a.width - no.offsetWidth) + 'px';
    no.style.top = Math.random() * (a.height - no.offsetHeight) + 'px';
    $('#msg').textContent = lines[dodges++ % lines.length];
    yes.style.fontSize = Math.min(17 + dodges * 2, 30) + 'px';
  };
  no.onpointerenter = run; no.onclick = run; no.ontouchstart = run;
  yes.onclick = () => {
    confetti(50);
    const txt = encodeURIComponent(`I forgive you 💗 (thanks for the app, ${C.from})`);
    stage.innerHTML = `<div class="card"><div class="big">🥰</div><h1>Thank you, ${C.to}</h1>
      <p>Seriously. You're the best. I'll keep every promise.</p>
      <p><a class="btn" style="display:inline-block;text-decoration:none" href="https://wa.me/?text=${txt}" target="_blank" rel="noopener">Tell me you forgive me</a></p></div>`;
  };
}

function confetti(n) {
  const E = ['💗', '💖', '🌸', '✨', '💝', '🧸'];
  for (let k = 0; k < n; k++) {
    const s = document.createElement('span'); s.className = 'fall';
    s.textContent = E[k % E.length]; s.style.left = Math.random() * 100 + 'vw';
    s.style.animationDuration = 2 + Math.random() * 2 + 's'; s.style.animationDelay = Math.random() * .6 + 's';
    document.body.appendChild(s); setTimeout(() => s.remove(), 5000);
  }
}

show(0);

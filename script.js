const CODE = "101026";
const PAW = "\u{1F43E}";
const $ = s => document.querySelector(s);

const show = id => {
  document.querySelectorAll('.screen').forEach(s => s.classList.remove('on'));
  $('#' + id).classList.add('on');
  window.scrollTo(0, 0);
};
document.querySelectorAll('[data-open]').forEach(b => b.onclick = () => show(b.dataset.open));

/* scalloped frame */
(() => {
  const pts = [];
  for (let i = 0; i < 360; i += 2) {
    const a = i * Math.PI / 180;
    const r = 47 + 3 * Math.abs(Math.cos(a * 12));
    pts.push(`${50 + r * Math.cos(a)}% ${50 + r * Math.sin(a)}%`);
  }
  $('#frame').style.clipPath = `polygon(${pts.join(',')})`;
})();

/* soft falling hearts */
(() => {
  const icons = ["\u2661", "\u2665", "\u273F", "\u2726"];
  const colors = ["#e0527c", "#f08aa5", "#f2b04e", "#b94d70"];
  const rain = $('#rain');
  setInterval(() => {
    if (document.hidden || rain.childElementCount > 14) return;
    const s = document.createElement('span');
    s.textContent = icons[Math.floor(Math.random() * icons.length)];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 14 + Math.random() * 16 + "px";
    s.style.color = colors[Math.floor(Math.random() * colors.length)];
    s.style.opacity = .35 + Math.random() * .35;
    s.style.animationDuration = 8 + Math.random() * 6 + "s";
    rain.appendChild(s);
    setTimeout(() => s.remove(), 15000);
  }, 1100);
})();

function burst() {
  const bits = ["\u{1F496}", "\u2728", "\u{1F338}", "\u{1F497}", "\u{1F380}", "\u{1F49E}"];
  const rain = $('#rain');
  for (let i = 0; i < 36; i++) {
    const s = document.createElement('span');
    s.className = 'confetti';
    s.textContent = bits[i % bits.length];
    s.style.left = Math.random() * 100 + "vw";
    s.style.fontSize = 18 + Math.random() * 18 + "px";
    s.style.animationDuration = 2.2 + Math.random() * 2 + "s";
    s.style.animationDelay = Math.random() * .6 + "s";
    rain.appendChild(s);
    setTimeout(() => s.remove(), 5200);
  }
}

/* passcode */
let entry = "";
const boxes = [...document.querySelectorAll('#boxes i')];
const draw = () => boxes.forEach((b, i) => {
  b.textContent = entry[i] ? PAW : "";
  b.classList.toggle('fill', !!entry[i]);
});

["1","2","3","4","5","6","7","8","9","\u232B","0","\u2713"].forEach(k => {
  const b = document.createElement('button');
  b.textContent = k;
  b.onclick = () => {
    if (k === "\u232B") entry = entry.slice(0, -1);
    else if (k === "\u2713") return check();
    else if (entry.length < CODE.length) entry += k;
    $('#hint').textContent = "";
    draw();
    if (entry.length === CODE.length) setTimeout(check, 200);
  };
  $('#keys').appendChild(b);
});

function check() {
  if (entry === CODE) {
    entry = "";
    draw();
    $('#hint').textContent = "";
    show('ask');
  } else {
    const p = document.querySelector('.pad-panel');
    p.classList.remove('shake');
    void p.offsetWidth;
    p.classList.add('shake');
    $('#hint').textContent = "Hmm, mali. Subukan ulit \u2661";
    entry = "";
    draw();
  }
}

/* ask */
let noCount = 0, timer;
$('#no').onclick = () => {
  noCount++;
  $('#askTitle').textContent = "you hurt my tiny feelings...";
  $('#psst').textContent = "";
  $('#catImg').classList.add('hide');
  $('#sadImg').classList.remove('hide');
  $('#yes').style.transform = `scale(${Math.min(1 + noCount * .25, 2)})`;
  $('#no').style.transform = `scale(${Math.max(.5, 1 - noCount * .15)})`;
  clearTimeout(timer);
  timer = setTimeout(() => {
    $('#askTitle').textContent = "wanna see it?";
    $('#psst').textContent = "psst... may ginawa ako para sa'yo \u2661";
    $('#catImg').classList.remove('hide');
    $('#sadImg').classList.add('hide');
  }, 2200);
};
$('#yes').onclick = () => { show('intro'); playIntro(); burst(); };

function playIntro() {
  const cols = ['#e0527c','#f2b04e','#f08aa5','#9c5bb5','#e0527c','#f2b04e','#f08aa5','#9c5bb5','#e0527c'];
  const tilt = [-4,3,-2,4,-3,2,-4,3,-2];
  const w = $('#happy');
  w.innerHTML = "";
  w.style.flexDirection = "column";
  w.style.alignItems = "center";
  let n = 0;
  [["HAPPY", ""], ["2ND", "clamp(70px,22vw,140px)"], ["MONTHSARY", "clamp(34px,10vw,70px)"]].forEach(([word, size]) => {
    const row = document.createElement('div');
    row.style.cssText = "display:flex;gap:4px;justify-content:center;margin:4px 0";
    if (size) row.style.fontSize = size;
    word.split("").forEach(c => {
      const s = document.createElement('span');
      s.textContent = c;
      s.style.background = cols[n % cols.length];
      s.style.color = "#fff";
      s.style.animationDelay = n * .1 + "s";
      s.style.transform = `rotate(${tilt[n % tilt.length]}deg)`;
      row.appendChild(s);
      n++;
    });
    w.appendChild(row);
  });
  setTimeout(() => { if ($('#intro').classList.contains('on')) show('hub'); }, 4200);
}
$('#intro').onclick = () => show('hub');

/* memories */
const reveal = () => {
  $('#pre').classList.add('hide');
  $('#res').classList.remove('hide');
};
$('#q').addEventListener('keydown', e => { if (e.key === 'Enter') reveal(); });
$('.search span').onclick = reveal;
$('#clr').onclick = () => {
  $('#q').value = "";
  $('#res').classList.add('hide');
  $('#pre').classList.remove('hide');
};
document.querySelectorAll('.chips span').forEach(c => c.onclick = () => {
  $('#q').value = c.textContent;
  reveal();
});

/* music */
const aud = $('#aud');
const PLAY = "\u25B6\uFE0E", PAUSE = "\u23F8\uFE0E";
$('#pp').onclick = () => {
  if (aud.paused) {
    aud.play().then(() => {
      $('#pp').textContent = PAUSE;
      $('#art').classList.add('spin');
    }).catch(() => alert("Ilagay muna ang song.mp3 sa folder"));
  } else {
    aud.pause();
    $('#pp').textContent = PLAY;
    $('#art').classList.remove('spin');
  }
};
aud.ontimeupdate = () => {
  if (aud.duration) $('#seek').value = aud.currentTime / aud.duration * 100;
};
$('#seek').oninput = e => {
  if (aud.duration) aud.currentTime = e.target.value / 100 * aud.duration;
};
$('#rew').onclick = () => aud.currentTime = 0;
$('#loop').onclick = () => {
  aud.loop = !aud.loop;
  $('#loop').style.opacity = aud.loop ? 1 : .4;
};
$('#loop').style.opacity = .4;
aud.onended = () => { $('#pp').textContent = PLAY; $('#art').classList.remove('spin'); };
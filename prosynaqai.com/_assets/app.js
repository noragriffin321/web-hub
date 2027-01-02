const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const menu = $('#menu');
menu.onclick = () => menu.setAttribute('aria-expanded', $('.links').classList.toggle('open'));
$('.links').onclick = () => { if ($('.links').classList.contains('open')) menu.click(); };

let audio, sound = false;
function tone(frequency) {
  if (!audio || !sound) return;
  const oscillator = audio.createOscillator(), gain = audio.createGain();
  oscillator.frequency.value = frequency;
  gain.gain.setValueAtTime(.08, audio.currentTime);
  gain.gain.exponentialRampToValueAtTime(.001, audio.currentTime + .15);
  oscillator.connect(gain).connect(audio.destination);
  oscillator.start();
  oscillator.stop(audio.currentTime + .16);
}
$('#sound').onclick = () => {
  if (!window.AudioContext) return;
  audio ??= new AudioContext();
  sound = !sound;
  $('#sound').setAttribute('aria-pressed', sound);
  $('#sound path').setAttribute('d','M3 9h4l6-5v16l-6-5H3z'+(sound?'M16 8q4 4 0 8m3-11q6 7 0 14':'M16 9l6 6m0-6-6 6'));
  tone(600);
};

if ($('canvas')) {
  const canvas = $('canvas'), ctx = canvas.getContext('2d'), game = $('#game');
  const helmets = all('.ticker button'), difficulties = all('[data-speed]');
  const names = helmets.map(button => button.querySelector('span').firstChild.textContent);
  const keys = new Set(), records = {};
  let level = 0, speed = 1, state, time, x, y, defenders, frame, last, pointer;
  const image = file => {
    const img = new Image();
    img.onload = draw;
    img.src = '_assets/' + file + '.svg';
    return img;
  };
  const fields = [0,1,2].map(n => image('field'+n));
  const runner = image('runner'), defender = image('defender');
  const pad = n => String(n).padStart(2,'0');
  const recordKey = i => 'rush.' + speed + '.' + i;
  function showRecords() {
    $('#times').replaceChildren();
    helmets.forEach((button,i) => {
      const key = recordKey(i);
      try { records[key] ??= Number(localStorage.getItem(key)) || 0; } catch {}
      const text = records[key] ? records[key].toFixed(2)+' s' : 'Unplayed';
      button.querySelector('small').textContent = text;
      const row = document.createElement('p'), best = document.createElement('b');
      best.textContent = text;
      row.append(names[i],best);
      $('#times').append(row);
    });
  }
  function select(index) {
    cancelAnimationFrame(frame);
    keys.clear();
    pointer = null;
    level = (index+6)%6;
    state = 'ready';
    x = 53; y = 194; time = 0;
    const count = 2+Math.ceil(level/2);
    defenders = Array.from({length:count}, (_,i) => ({
      x: 151+i*215/(count-1), y: [164,222,188,153,214][i],
      v: (i%2 ? -1 : 1)*([36,54,78][speed]+i*5+level*3)
    }));
    game.style.setProperty('--bg','url("'+fields[level%3].src+'")');
    $('#number').textContent = pad(level+1);
    $('#name').textContent = names[level];
    $('output').textContent = '0.00';
    $('#start').textContent = 'Start Game';
    $('.result').hidden = true;
    $('#hint').textContent = 'Dodge the defenders and reach the end zone. '+(matchMedia('(pointer:coarse)').matches ? 'Drag on the field to steer.' : 'Use arrow keys or WASD to move.');
    all('[data-level]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.level === level));
    difficulties.forEach((b,i) => b.setAttribute('aria-pressed', i === speed));
    const active = helmets[level], rail = active.parentElement;
    rail.scrollLeft += active.getBoundingClientRect().left - rail.getBoundingClientRect().left - (rail.clientWidth-active.offsetWidth)/2;
    showRecords();
    draw();
  }
  ctx.scale(2,2);
  ctx.imageSmoothingEnabled = false;
  function sprite(img,px,py,flip) {
    ctx.save();
    ctx.translate(Math.round(px),Math.round(py));
    ctx.fillStyle = '#09182e70';
    ctx.fillRect(-18,17,36,4);
    ctx.fillRect(-13,15,26,8);
    if (flip) ctx.scale(-1,1);
    const bounce = state === 'playing' && (flip || pointer || keys.size) ? Math.round(Math.sin(time*26)*2) : 0;
    if (img.naturalWidth) ctx.drawImage(img,-15,-20+bounce,30,39);
    ctx.restore();
  }
  function draw() {
    const field = fields[level%3];
    if (field.naturalWidth) ctx.drawImage(field,0,0,480,270);
    else ctx.clearRect(0,0,480,270);
    if (state === 'ready') {
      ctx.fillStyle = '#fff9';
      for(let i=78;i<431;i+=14) ctx.fillRect(i,193,7,2);
      ctx.fillStyle = 'white';
      for(let i=0;i<6;i++) ctx.fillRect(429+i*2,183+i*2,2,22-i*4);
    }
    defenders.forEach(d => sprite(defender,d.x,d.y,true));
    sprite(runner,x,y,false);
    ctx.fillStyle = '#ffdf37';
    for(let i=0;i<6;i++) ctx.fillRect(Math.round(x)-6+i,Math.round(y)-29+i,12-i*2,1);
    if (state === 'ready') {
      ctx.font = '900 10px Arial';
      ctx.textAlign = 'center';
      ctx.fillStyle = '#141526';
      ctx.fillRect(x-16,y-44,32,13);
      ctx.fillStyle = '#ffdf37';
      ctx.fillText('YOU',x,y-34);
    }
  }
  function finish(won) {
    state = won ? 'won' : 'lost';
    keys.clear(); pointer = null;
    tone(won ? 880 : 110);
    if (won) {
      const key = recordKey(level);
      if (!records[key] || time < records[key]) {
        records[key] = time;
        try { localStorage.setItem(key,String(time)); } catch {}
        showRecords();
      }
    }
    $('.result strong').textContent = won ? 'Touchdown! '+time.toFixed(2)+' s' : 'Tackled!';
    $('.result button').textContent = won ? (level===5 ? 'Play from level 1' : 'Next level') : 'Try again';
    $('.result').hidden = false;
    $('#start').textContent = 'Replay';
    $('#hint').textContent = won ? 'Best time on this level: '+records[recordKey(level)].toFixed(2)+' s' : 'Try crossing just after a defender passes your lane.';
  }
  function tick(now) {
    if (state !== 'playing') return;
    const dt = Math.max(0,Math.min(.04,(now-last)/1000));
    last = now;
    time += dt;
    $('output').textContent = time.toFixed(2);
    const down = (a,b) => Number(keys.has(a)||keys.has(b));
    let dx = down('ArrowRight','d')-down('ArrowLeft','a');
    let dy = down('ArrowDown','s')-down('ArrowUp','w');
    if (pointer) { dx = pointer.x-x; dy = pointer.y-y; }
    const distance = Math.hypot(dx,dy);
    if (distance) {
      const step = Math.min(108*dt,pointer ? distance : Infinity)/distance;
      x = Math.max(15,x+dx*step);
      y = Math.max(145,Math.min(243,y+dy*step));
    }
    for (const d of defenders) {
      d.y += d.v*dt;
      if (d.y<145 || d.y>243) { d.v *= -1; d.y = Math.max(145,Math.min(243,d.y)); }
      if (Math.abs(d.x-x)<22 && Math.abs(d.y-y)<29) { finish(false); break; }
    }
    if (x>=436) finish(true);
    draw();
    if (state === 'playing') frame = requestAnimationFrame(tick);
  }
  function start() {
    if (state === 'playing') return;
    if (state === 'won' || state === 'lost') select(level);
    state = 'playing';
    $('.result').hidden = true;
    $('#start').textContent = 'Pause';
    last = performance.now();
    frame = requestAnimationFrame(tick);
    tone(440);
  }
  function pause() {
    if (state !== 'playing') return;
    cancelAnimationFrame(frame);
    keys.clear(); pointer = null;
    state = 'paused';
    $('#start').textContent = 'Resume';
    $('.result strong').textContent = 'Paused';
    $('.result button').textContent = 'Resume';
    $('.result').hidden = false;
  }
  $('.result button').onclick = () => state==='won' ? select(level+1) : start();
  $('#start').onclick = () => state==='playing' ? pause() : start();
  $('#reset').onclick = () => select(level);
  $('.next').onclick = () => select(level+1);
  $('.prev').onclick = () => select(level-1);
  difficulties.forEach((button,i) => button.onclick = () => { speed=i; select(level); });
  all('[data-level]').forEach(button => button.onclick = () => {
    select(+button.dataset.level);
    if (button.closest('article')) game.scrollIntoView();
  });
  $('#records').onclick = () => { pause(); $('dialog').showModal(); };
  $('.close').onclick = () => $('dialog').close();
  $('#full').onclick = async () => {
    if (game.classList.contains('expanded')) game.classList.remove('expanded');
    else if (document.fullscreenElement) await document.exitFullscreen();
    else {
      try { await game.requestFullscreen(); }
      catch { game.classList.add('expanded'); }
    }
  };
  function steer(e) {
    const r = canvas.getBoundingClientRect();
    pointer = {x:(e.clientX-r.left)*480/r.width,y:(e.clientY-r.top)*270/r.height};
  }
  canvas.onpointerdown = e => {
    if (!e.isPrimary) return;
    canvas.setPointerCapture(e.pointerId);
    start(); steer(e);
  };
  canvas.onpointermove = e => { if (canvas.hasPointerCapture(e.pointerId)) steer(e); };
  canvas.onlostpointercapture = () => { pointer=null; };
  window.addEventListener('keydown',e => {
    if (e.key==='Escape') game.classList.remove('expanded');
    if (e.ctrlKey || e.metaKey || e.altKey || $('dialog').open) return;
    if (e.key===' ' && e.target===canvas) { e.preventDefault(); $('#start').click(); return; }
    const key = e.key.length===1 ? e.key.toLowerCase() : e.key;
    if (!['ArrowUp','ArrowDown','ArrowLeft','ArrowRight','w','a','s','d'].includes(key)) return;
    const r = canvas.getBoundingClientRect();
    if (r.bottom<85 || r.top>innerHeight || state==='won' || state==='lost') return;
    e.preventDefault();
    start(); keys.add(key);
  });
  window.addEventListener('keyup',e => keys.delete(e.key.length===1 ? e.key.toLowerCase() : e.key));
  window.addEventListener('blur',pause);
  document.addEventListener('visibilitychange',() => { if (document.hidden) pause(); });
  select(0);
}

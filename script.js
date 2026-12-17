const $ = s => document.querySelector(s), c = $('canvas').getContext('2d'), pi = Math.PI
c.scale(1.6, 1.6)

function fill(f, s, w = 2) {
  c.fillStyle = f;
  c.fill();
  if(s) {
    c.strokeStyle = s;
    c.lineWidth = w;
    c.stroke()
  }
}

function oval(x, y, a, b, f, s, w) {
  c.beginPath();
  c.ellipse(x, y, a, b, 0, 0, 2*pi);
  fill(f, s, w)
}

function path(d, f, s, w) {
  let p = new Path2D(d);
  c.fillStyle = f;
  c.fill(p);
  if(s) {
    c.strokeStyle = s;
    c.lineWidth = w;
    c.stroke(p)
  }
}

function grad(a, b, ...colors) {
  let g = c.createLinearGradient(0, a, 0, b);
  colors.forEach((v, i) => g.addColorStop(i/(colors.length-1), v));
  return g
}

function at(x, y, z, fn, r = 0) {
  c.save();
  c.translate(x, y);
  c.rotate(r);
  c.scale(z, z);
  fn();
  c.restore()
}

function star(n, a, b, f, s, w) {
  c.beginPath();
  for(let i = 0; i < 2*n; i++) {
    let t = i*pi/n, r = i%2 ? b : a;
    c.lineTo(Math.sin(t)*r, -Math.cos(t)*r)
  } c.closePath();
  fill(f, s, w)
}

function label(str, x, y, size, f, s = '#113769', w = 5) {
  c.font = '1000 ' + size + 'px Arial';
  c.textAlign = 'center';
  c.lineJoin = 'round';
  c.lineWidth = w;
  c.strokeStyle = s;
  c.strokeText(str, x, y);
  c.fillStyle = f;
  c.fillText(str, x, y)
}

function palm() {
  path('M-15 0 Q-39 -90 29 -184 L42 -178 Q-6 -90 16 0Z', '#ab562f', '#703437', 4)
  for(let i = 0; i < 7; i++)oval(-4 + i*i*.56, -12-i*21, 12-i, 5, '#ec9650')
  for(let i of [-1, 1])for(let j = 0; j < 3; j++)at(35, -177, 1-j*.1, () => {
    c.scale(i, 1); path('M0 0 Q62 -82 145 3 Q112 -6 98 2 L84 -10 L88 3 L57 6 L47 -5 L50 8 Q25 5 0 0', grad(-38, 10, '#bcf441', '#1ac85c', '#058966'), '#087563', 3)
  }, i*(j*.77-.68))
  for(let i = 0; i < 3; i++)oval(25 + i*11, -177 + i%2*11, 10, 11, '#984320', '#60322c')
}

function sky(t) {
  c.fillStyle = grad(0, 460, '#1477ee', '#31caff', '#a3f6ff', '#fffac2');
  c.fillRect(0, 0, 1000, 625)
  let g = c.createRadialGradient(782, 124, 35, 782, 124, 147);
  g.addColorStop(0, '#fff894');
  g.addColorStop(1, '#ffff9600');
  c.fillStyle = g;
  c.fillRect(630, 0, 310, 280);
  oval(782, 124, 43, 43, '#fffde0')
  for(let i = 0; i < 10; i++)at((i*397 + t*7)%1400-190, 75 + i*36, .55 + i%4*.27, () => {
    oval(0, 6, 122, 23, '#c7f4ff'); for(let [x, y, r] of [[-60, -15, 37], [0, -31, 59], [61, -13, 34], [0, 0, 112]])oval(x, y, r, r == 112 ? 20 : r*.8, '#ffffff')
  })
  path('M0 465V367 Q65 271 142 386 Q204 293 285 411 Q350 369 402 462 L577 462 Q681 346 716 393 Q820 255 880 379 Q950 311 1000 320V470Z', '#53bcd3')
  c.fillStyle = grad(449, 554, '#149adc', '#28e1e4', '#acfff0');
  c.fillRect(0, 449, 1000, 120)
  for(let i = 0; i < 54; i++)oval((i*173 + 10*Math.sin(t + i))%1000, 453 + i*17%95, 5 + i%19, 1.6, '#ffffff99')
  path('M0 485 Q170 560 450 539 Q850 535 1000 481V625H0Z', grad(510, 625, '#fff8ae', '#ffbe55'), '#fffbd2', 8)
  for(let i = 0; i < 80; i++)oval(i*113%1000, 554 + i*31%71, 2 + i%5, 1.7, '#ed96396b')
  for(let i of [0, 1])at(i*1000, 505, 1, () => {
    if(i)c.scale(-1, 1); at(11, 0, 1.32, palm); at(137, -20, .55, palm); oval(55, -6, 152, 23, '#ffda70'); for(let j = 0; j < 8; j++)oval(j*23, -23, 33, 22 + 15*Math.sin(j + 1), '#099c71', '#087e70', 3); for(let j = 0; j < 7; j++)at(0, 123, 1, () => oval(0, -66, 22, 85, j%2 ? '#029984' : '#0e685c', '#095c60', 3), j*.25)
  })
}
const gold = '#9b4606'

function sprite(k) {
  c.lineJoin = 'round'
  if(k === 6) {
    path('M0 22 C-5 17 -24 5 -24 -8 C-24 -23 -8 -26 0 -14 C8 -26 24 -23 24 -8 C24 5 5 17 0 22Z', grad(-21, 22, '#ff85ab', '#ff234e', '#c30748'), '#fff9e2', 3)
    oval(12, -13, 5, 3, '#ffd8de')
  } else if(k === 0 || k === 5) {
    let b = k === 5;
    oval(0, 2, 20, 21, b ? '#008bde' : '#ef8200', b ? '#07518e' : gold, 3);
    oval(0, -1, 19, 19, b ? '#94fbff' : '#fff476');
    oval(0, -1, 15, 15, grad(-15, 14, b ? '#0099ef' : '#ff9600', b ? '#79edff' : '#ffda11'), b ? '#fff' : '#ffbb04', 2)
    if(b)label('❄', 0, 8, 25, 'white', '#078bdb', 2);
    else star(5, 12, 6, '#fff683', '#e18b00', 1.6)
  } else if(k === 1) {
    path('M-9 -9 L-15 -24 L-3 -21 L6 -26 L14 -23 L8 -9 C35 17 19 24 0 23 C-28 24 -27 8 -9 -9Z', grad(-15, 24, '#ffae14', '#ffe464', '#da6710'), gold, 3);
    oval(0, -10, 11, 4, '#ed4a32', '#942421');
    label('$', 0, 16, 23, '#fff68b', gold, 3)
  } else if(k === 2) {
    path('M3 -16 Q5 -36 20 -25', 'transparent', '#562932', 4);
    at(20, -25, 1, () => star(7, 10, 4, '#fff57a', '#ff6411'));
    oval(2, -16, 9, 6, '#48516a', '#141128');
    oval(0, 3, 20, 20, grad(-17, 20, '#576080', '#16132c'), '#110e23', 3);
    oval(-8, -6, 5, 4, '#b1c2e8');
    label('×', 3, 14, 24, '#ff634a', '#251734', 2)
  } else if(k === 3) {
    path('M-24 -6 L-13 -18 H13 L24 -6 L0 23Z', '#0aa4ff', '#143594', 3);
    path('M-23 -6 L-12 -17 H12 L23 -6Z', '#9fffff');
    path('M-11 -6 L0 21 L11 -6Z', '#43faff');
    path('M-11 -6 L0 -17 L11 -6Z', 'white');
    path('M11 -6 H22 L0 21Z', '#3454fa')
  } else {
    star(5, 26, 14, '#ffb005', gold, 4);
    star(5, 23, 12, grad(-21, 19, '#fff87f', '#ffc400'), '#fff891', 3);
    for(let x of [-5, 5])oval(x, 0, 2, 4, '#70300d')
  }
  if(k !== 2)at(-13, -14, 1, () => star(4, 7, 2, 'white'))
}

function basket(x, y, emblem = true) {
  at(x, y, 1, () => {
    oval(0, 30, 59, 7, '#934b303d'); path('M-48 -16 L-38 22 Q0 35 38 22 L48 -16Z', grad(-16, 29, '#ffdd73', '#dd7620', '#9c4216'), '#743212', 4)
    for(let i = -3; i <= 3; i++)path('M' + i*12 + ' -13 l' + (-i*1.8) + ' 36', 'transparent', '#914210', 3)
    for(let j = 0; j < 3; j++)at(0, j*11-7, 1, () => path('M-41 0 Q0 11 41 0', 'transparent', '#ffba44', 5))
    oval(0, -15, 51, 12, '#713010', '#813208', 6); oval(0, -15, 51, 12, '#58211b', '#ffbd3f', 5); if(emblem)at(0, 9, .55, () => sprite(0))
  })
}
let next2, slow2, loot

function loadedBasket(pos, side) {
  basket(pos, 566)
  const slots = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [-.5, 1], [.5, 1], [-1.5, 1], [1.5, 1], [0, 2], [-1, 2], [1, 2], [-.5, 3], [.5, 3], [0, 4]]
  loot[side].forEach((k, i) => {
    let [col, row] = slots[i]
    at(pos + col*16, 549-row*10, .41, () => sprite(k), col*.18)
  })
  if(loot[side].length)at(pos, 551, 1, () => path('M-49 1 Q0 24 49 1', 'transparent', '#ffc04d', 4))
}
let mode = 'menu', x, v, score, hp, time, slow, next, items, fx, keys = {
}, audio, on = true, best = [], saved = true
try {
  best = JSON.parse(localStorage.treasureIslandV1 || '[]')
} catch {
}

function unlock() {
  try {
    audio??=new AudioContext();
    audio.resume()
  } catch {
  }
}

function beep(k) {
  if(!audio || !on)return
  let a = audio, t = a.currentTime
  for(let i = 0; i < (k === 2 ? 1 : k === 4 ? 5 : 2); i++) {
    let o, g = a.createGain(), s = t + .075*i, d = k === 2 ? .48 : .22
    if(k === 2) {
      o = a.createBufferSource();
      let b = a.createBuffer(1, Math.ceil(a.sampleRate*d), a.sampleRate), z = b.getChannelData(0), q = 0;
      for(let j = 0; j < z.length; j++)z[j] = q = q*.87 + .13*(Math.random()*2-1);
      o.buffer = b
    }
    else {
      o = a.createOscillator();
      o.frequency.value = (k === 5 ? 480 : 780)*1.26**i
    }
    g.gain.setValueAtTime(k === 2 ? 1 : .09, s);
    g.gain.exponentialRampToValueAtTime(.0001, s + d);
    o.connect(g).connect(a.destination);
    o.start(s);
    o.stop(s + d)
  }
}
$('#sound').onclick = () => {
  unlock();
  on = !on;
  $('#sound').textContent = on ? '🔊' : '🔇';
  beep(0)
}

function show(m) {
  mode = m;
  $('#menu').hidden = m != 'menu';
  $('#modal').hidden = ['menu', 'play'].includes(m);
  $('#hud').hidden = !['play', 'pause'].includes(m);
  $('#pause').hidden = m != 'play';
  keys = {
  };
  document.activeElement.blur()
}

function dialog(m, h, p, ...buttons) {
  show(m);
  $('h2').textContent = h;
  $('p').innerHTML = p;
  $('#actions').replaceChildren();
  buttons.forEach(([name, fn], i) => {
    let b = document.createElement('button'); b.textContent = name; b.onclick = fn; if(!i)b.className = 'play'; $('#actions').append(b)
  })
}
let home = ['В меню', () => show('menu')], again = ['Играть заново', start]
$('#records').onclick = () => dialog('info', '🏆 Рекорды', table(), home)

function table() {
  return (best.length ? '<table><tr><th>Место</th><th>Монеты</th><th>Уровень</th></tr>' + best.map(([n, l], i) => '<tr><td>' + (i + 1) + '</td><td>' + Number(n) + '</td><td>' + Number(l) + '</td></tr>').join('') + '</table>' : 'Сыграй, чтобы установить первый рекорд!') + (saved ? '' : '<br>Рекорды доступны до закрытия игры.')
}
const drops = [
[0, 50, 'Обычная', '#ffffff', '🪙 Монета', '+1 монета'],
[2, 20, 'Необычная', '#70ff82', '💣 Бомба', '−2 монеты, −1 жизнь'],
[5, 12, 'Редкая', '#66dfff', '❄️ Ледяная монета', 'Замедление на 5 с'],
[1, 8, 'Эпическая', '#dba0ff', '💰 Мешок золота', '+3 монеты'],
[3, 5, 'Легендарная', '#ffba46', '💎 Алмаз', '+5 монет'],
[6, 4, 'Мифическая', '#ff87b5', '❤️ Сердечко', '+1 жизнь'],
[4, 1, 'Божественная', '#fff243', '⭐ Звезда', '+10 монет']]

function pickDrop(r) {
  let limit = 0;
  for(const [k, chance] of drops) {
    limit += chance;
    if(r*100 < limit)return k
  } return 4
}

function guide() {
  return 'Двигай корзину клавишами ← → или A / D. Esc — пауза.' +
  '<table class="guide"><tr><th>Предмет</th><th>Редкость</th><th>Шанс</th><th>Эффект</th></tr>' +
  drops.map(([k, chance, tier, color, name, effect]) => '<tr><td>' + name + '</td><td style="color:' + color + '">● ' + tier + '</td><td>' + chance + '%</td><td>' + effect + '</td></tr>').join('') +
  '</table>Предметы и корзины ускоряются каждую секунду.<br>Когда закончатся жизни, раунд завершится.'
}
$('#help').onclick = () => dialog('info', 'Как играть', guide(), home)
let dual = false, x2, v2, score2, hp2;

function start() {
  dual = false;
  begin()
}

function begin() {
  unlock();
  x = 500;
  v = score = time = slow = slow2 = next = next2 = 0;
  loot = [[], []];
  hp = hp2 = 3;
  x2 = 750;
  v2 = score2 = 0;
  if(dual)x = 250;
  $('#hud').className = dual ? 'dual' : '';
  items = [];
  fx = [];
  show('play');
  hud()
}
$('#start').onclick = start

function match() {
  dual = true;
  begin()
}
const defaults = ['Игрок 1', 'Игрок 2']
let names = defaults

function enterNames(skip = false) {
  names = defaults.map((fallback, i) => skip ? fallback : ($('#nick' + (i + 1)).value.trim() || fallback))
  match()
}
$('#duo').onclick = () => {
  dialog('info', 'На двоих', 'Введите имена или оставьте поля пустыми.<span class="names"><label>🔵 Слева · A / D или W / S<input id="nick1" placeholder="Игрок 1" maxlength="14" autocomplete="off"></label><label>🟣 Справа · ← / →<input id="nick2" placeholder="Игрок 2" maxlength="14" autocomplete="off"></label></span>У каждого свои предметы и своя заморозка.<br>Когда у кого-то закончатся жизни,<br>победит тот, кто собрал больше монет.', ['Начать матч', () => enterNames()], ['Пропустить', () => enterNames(true)], home)
  $('#actions').children[1].id = 'skip'
  $('#nick1').focus()
}

function safeName(i) {
  return names[i].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function results() {
  return '🔵 ' + safeName(0) + ' — ' + score + ' 🪙<br>🟣 ' + safeName(1) + ' — ' + score2 + ' 🪙'
}

function pause() {
  if(mode === 'play')dialog('pause', 'Пауза', dual ? results() : 'Собрано монет — ' + score, ['Продолжить', () => show('play')], home);
  else if(mode === 'pause')show('play')
}
$('#pause').onclick = pause
window.onblur = () => {
  keys = {
  };
  if(mode === 'play')pause()
}
window.onkeydown = e => {
  if(e.target.tagName === 'INPUT') {
    if(e.key === 'Enter' && !e.isComposing && !e.repeat) {
      e.preventDefault();
      if(e.target.id === 'nick1')$('#nick2').focus();
      else enterNames()
    }
    if(e.key === 'Escape')show('menu')
    return
  }
  if(e.code === 'Escape' && !e.repeat)pause();
  keys[e.code] = true;
  if(e.code.startsWith('Arrow'))e.preventDefault()
}
window.onkeyup = e => keys[e.code] = false
const lvl = () => 1 + Math.floor(time/15)

function hearts(n) {
  return n > 3 ? '♥ × ' + n : '♥'.repeat(n)
}

function hud() {
  $('#points').textContent = '🪙 ' + score;
  $('#level').textContent = 'Уровень ' + lvl();
  $('#life').textContent = hearts(hp);
  $('#ice').hidden = slow <= 0;
  $('#ice').textContent = '❄ ' + Math.ceil(slow) + ' с';
  if(dual) {
    $('#ice').hidden = true;
    const timer = t => t ? ' ❄' + Math.ceil(t) : '';
    $('#points').innerHTML = '<b>' + safeName(0) + '</b>🪙 ' + score + '　<span class=hearts>' + hearts(hp) + '</span>' + timer(slow);
    $('#life').innerHTML = '<b>' + safeName(1) + '</b>🪙 ' + score2 + '　<span class=hearts>' + hearts(hp2) + '</span>' + timer(slow2)
  }
}

function catchIt(o) {
  let k = o.k, n = [1, 3, -2, 5, 10, 0, 0][k];
  if(o.right)score2 += n;
  else score += n;
  beep(k)
  if(k === 6) {
    if(o.right)hp2++;
    else hp++
  }
  if(k !== 2) {
    let pile = loot[o.right ? 1 : 0]
    if(pile.length === 15)pile.shift()
    pile.push(k)
  }
  if(k === 5) {
    if(o.right)slow2 = 5;
    else slow = 5
  }
  if(k === 2) {
    if(o.right)hp2--;
    else hp--
  }
  for(let i = 0; i < 18; i++) {
    let a = Math.random()*pi*2, r = 50 + Math.random()*150;
    fx.push( {
      x : o.x, y : 535, vx : r*Math.cos(a), vy : r*Math.sin(a)-110, t : .6, f : k === 6 ? '#ff4279' : k === 2 ? '#ff5734' : k === 5 ? '#93ffff' : '#ffe632'
    })
  }
  fx.push( {
    x : o.x, y : 498, vx : 0, vy : -100, t : .8, msg : k === 6 ? '+1 ♥' : k === 5 ? '❄ 5 с' : n > 0 ? '+' + n : '−2'
  })
  if(!dual && !hp) {
    best.push([score, lvl()]);
    best.sort((a, b) => b[0]-a[0] || b[1]-a[1]);
    best = best.slice(0, 5);
    try {
      localStorage.treasureIslandV1 = JSON.stringify(best)
    } catch {
      saved = false
    }
    dialog('end', 'Игра окончена', 'Монеты — ' + score + '　•　Уровень ' + lvl() + '<br>🏆 Лучшие результаты' + table(), again, home)
  }
}

function spawnDrop(right) {
  let k = pickDrop(Math.random())
  items.push( {
    x : (right ? 535 : 35) + (dual ? 430 : 930)*Math.random(), y : -32, k, s : .95 + .12*Math.random(), right
  })
  return (.8 + Math.random()*.35)*(.28 + .41/lvl()**.7)*((right ? slow2 : slow) ? .72 : 1)
}

function update(dt) {
  time += dt;
  const pace = 1 + 0.85*time/(time + 65);
  slow = Math.max(0, slow-dt);
  slow2 = Math.max(0, slow2-dt)
  if(dual) {
    let d1 = Number(!!(keys.KeyD || keys.KeyS))-Number(!!(keys.KeyA || keys.KeyW)), d2 = Number(!!keys.ArrowRight)-Number(!!keys.ArrowLeft)
    let a = 1-Math.exp(-21*dt)
    v += (d1*455*pace-v)*a;
    v2 += (d2*455*pace-v2)*a
    x = Math.max(52, Math.min(448, x + v*dt));
    x2 = Math.max(552, Math.min(948, x2 + v2*dt))
  } else {
    let dir = Number(!!(keys.KeyD || keys.ArrowRight))-Number(!!(keys.KeyA || keys.ArrowLeft))
    v += (dir*625*pace-v)*(1-Math.exp(-18*dt));
    x = Math.max(52, Math.min(948, x + v*dt))
  }
  next -= dt
  if(next <= 0)next = spawnDrop(false)
  if(dual) {
    next2 -= dt;
    if(next2 <= 0)next2 = spawnDrop(true)
  }
  for(let o of items) {
    let old = o.y;
    o.y += dt*(177 + 3.2*time)*o.s*((o.right ? slow2 : slow) ? .45 : 1)
    if(old < 545 && o.y >= 545 && Math.abs(o.x-(o.right ? x2 : x)) < 53 && (o.right ? hp2 : hp) > 0) {
      o.y = 800;
      catchIt(o)
    }
  }
  if(dual && (!hp || !hp2))dialog('end', score === score2 ? 'Ничья!' : '🏆 ' + (score > score2 ? '🔵 ' + names[0] : '🟣 ' + names[1]) + '!', results() + '<br>Уровень ' + lvl(), ['Играть заново', match], home)
  items = items.filter(o => o.y < 660)
  for(let p of fx) {
    p.t -= dt;
    p.x += p.vx*dt;
    p.y += p.vy*dt;
    if(!p.msg)p.vy += 440*dt
  }
  fx = fx.filter(p => p.t > 0);
  hud()
}

function intro(t) {
  for(let [a, b, k, z, r] of [[207, 158, 0, 1.65, -.3], [808, 233, 3, 1.75, .24], [134, 306, 1, 1.7, -.26], [856, 365, 2, 1.42, .3], [291, 365, 5, 1.16, -.3], [692, 106, 4, 1.4, .29], [718, 400, 0, 1.4, .2]])at(a, b + 7*Math.sin(t*2 + a), z, () => sprite(k), r)
  for(let [str, y, size] of [['ЛОВИ', 152, 102], ['СОКРОВИЩА!', 242, 83]]) {
    label(str, 500, y + 9, size, '#10366c', '#10366c', 17);
    label(str, 500, y, size, 'white', '#125092', 15);
    label(str, 500, y, size, grad(y-size*.74, y, '#fffba8', '#ffdb24', '#ff8e09'), '#fffde5', 5)
  }
  at(500, 516, 1.38, () => {
    basket(0, 0, false)
    c.save()
    c.clip(new Path2D('M-47 -50 H47 V-15 C47 -2 -47 -2 -47 -15 Z'))
    for(let [dx, dy, z, r] of [[-23, -20, .53, -.45], [22, -21, .54, .45], [0, -25, .61, .08], [-35, -12, .43, -.6], [34, -12, .45, .65], [-14, -12, .56, -.25], [12, -12, .54, .22]])
    at(dx, dy, z, () => sprite(0), r)
    c.restore()
    c.beginPath(); c.ellipse(0, -15, 51, 12, 0, 0, pi); c.strokeStyle = '#ffbd3f'; c.lineWidth = 5; c.stroke()
  })
  for(let i = 0; i < 19; i++)at(79 + i*163%841, 55 + i*87%407, .6 + .45*Math.sin(t*3 + i), () => star(4, 11, 2, 'white'))
}
let last = performance.now()

function frame(now) {
  let dt = Math.min(.08, (now-last)/1000);
  last = now
  if(mode === 'play')while(dt > 0 && mode === 'play') {
    let d = Math.min(dt, .012);
    update(d);
    dt -= d
  }
  let t = now/1000;
  sky(t)
  if(['menu', 'info'].includes(mode))intro(t)
  else {
    c.fillStyle = '#90eeff55';
    if(slow)c.fillRect(0, 0, dual ? 500 : 1000, 625);
    if(dual && slow2)c.fillRect(500, 0, 500, 625)
    for(let o of items)at(o.x, o.y, 1, () => sprite(o.k), .19*Math.sin(time*4 + o.x))
    if(dual) {
      c.fillStyle = '#ffffffaa';
      c.fillRect(498, 77, 4, 548)
      for(let [pos, color, name] of [[x, '#0958bd', '1  •  A D'], [x2, '#a22668', '2  •  ← →']]) {
        loadedBasket(pos, pos === x ? 0 : 1);
        oval(pos, 573, 17, 15, color, 'white', 2);
        label(name[0], pos, 580, 20, 'white', color, 1);
        label(name, pos, 617, 18, 'white', color, 6)
      }
    } else loadedBasket(x, 0)
    for(let p of fx)at(p.x, p.y, 1, () => {
      c.globalAlpha = Math.min(1, p.t*3); if(p.msg)label(p.msg, 0, 0, 31, p.msg.includes('♥') ? '#ffb6ca' : 'white'); else star(4, 12*p.t, 3, p.f, 'white', 1)
    }, p.msg ? 0 : p.t*7)
  }
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

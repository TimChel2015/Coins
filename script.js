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

// Один общий календарь, независимые броски для каждой половины поля.
const festivals = [
  {id:'jade', name:'Изумрудный дождь', hint:'Изумруды чаще · +20 за камень', kind:7, value:20, chance:.11,
   sky:['#004e46','#00ac79','#7af5bd','#e4ffd2'], tint:'#00be77', ink:'#004c39'},
  {id:'diamond', name:'Алмазная бухта', hint:'Алмазы чаще · +10 за алмаз', kind:3, value:10, chance:.16,
   sky:['#123ecb','#009eff','#70edff','#daffff'], tint:'#008cff', ink:'#073d98'},
  {id:'gold', name:'Золотое лето', hint:'Каждая монета даёт +3', kind:0, value:3, chance:0,
   sky:['#ee552d','#ff9827','#ffe45c','#fffac3'], tint:'#ff9a00', ink:'#81330a'},
  {id:'aurora', name:'Северное сияние', hint:'Падение на 25% медленнее', kind:null, chance:0,
   sky:['#071638','#12306e','#34e8cc','#87ddee'], tint:'#146996', ink:'#062249'},
  {id:'stars', name:'Звёздная ночь', hint:'Звёзды чаще · +20 за звезду', kind:4, value:20, chance:.085,
   sky:['#0f103e','#35207d','#712aba','#d58bfe'], tint:'#5528b9', ink:'#32115f'}
]
let festival = null, queue = [], nextFestival = 25
function tickFestival() {
  if (time < nextFestival) return
  if (festival) {
    festival = null
    nextFestival += 25
    return
  }
  if (!queue.length) queue = festivals.slice()
  festival = queue.splice(Math.floor(Math.random()*queue.length),1)[0]
  nextFestival += 16
}
function rollItem() {
  const r = Math.random()
  if (!festival) return pickDrop(r)
  const {kind, chance} = festival
  return r < chance ? kind : pickDrop((r-chance)/(1-chance))
}
function festivalArt(t) {
  const {id,tint,ink} = festival
  c.save()
  c.globalCompositeOperation = 'color'
  c.fillStyle = tint
  c.fillRect(0,0,1000,625)
  c.globalCompositeOperation = 'source-over'
  c.fillStyle = id==='stars' ? '#18074093' : tint+'39'
  c.fillRect(0,0,1000,625)
  if (id==='diamond' || id==='jade') {
    for (let side of [0,1]) for(let i=0;i<6;i++) {
      const x = 15 + i*31
      at(side ? 1000-x : x,505,0.52+0.54*Math.sin(i*1.27)**2,()=>{
        path('M-20 0 L-24 -106 L0 -155 L24 -106 L20 0Z',grad(-155,0,'#f4ffff',tint,ink),'#caffff',2)
        path('M0 -155 L-8 -98 L-6 0 H-20 L-24 -106Z','#ffffff79')
        path('M0 -155 L24 -106 L20 0 H10 L8 -98Z',ink+'68')
        path('M-24 -106 L0 -155 L24 -106 L-8 -98Z','#eeffff96')
      },(side?-1:1)*(i-2)*.13)
    }
  }
  if (id==='gold') {
    for(let i=0;i<16;i++)at(782,124,1,()=>path('M0 0 L-30 -355 H30Z','#fff6a52e'),i*pi/8+t*.035)
    oval(782,124,48,48,'#fffbb1')
  }
  if (id==='aurora') {
    c.fillStyle='#03133280'
    c.fillRect(0,0,1000,625)
    c.globalCompositeOperation='lighter'
    for(let band=0;band<2;band++) {
      for(let x=0;x<1000;x+=4) {
        const y=205+band*74+58*Math.sin(x*.008+t*.5+band)+21*Math.cos(x*.017-t*.6)
        c.fillStyle=grad(y-190,y+12,'#36ffe000',band?'#9857ff35':'#11ebaa49',band?'#cb81ff8d':'#45ffc9b0','#3cdfff00')
        c.fillRect(x,y-190,4,202)
      }
    }
    c.globalCompositeOperation='source-over'
  }
  if (id==='stars') {
    oval(782,124,47,47,'#fff4be')
    oval(800,111,42,42,'#34236b')
    for(let i=0;i<4;i++)at((t*110+i*281)%1300-180,125+i*65,1,()=>{
      path('M0 0 L-128 -31 L-12 3Z','#ecd6ff55')
      star(4,7,2,'#fffdd6')
    })
  }
  for (let i=0;i<52;i++) {
    const x=(i*173+22*Math.sin(i+t))%1000
    const y=id==='stars'?i*83%432:((i*83+t*(12+i%12))%550)-20
    c.globalAlpha=.52+.32*Math.sin(i+t*2)
    at(x,y,.55+(i%5)*.15,()=>{
      if(id==='jade') {
        path('M0 8 Q-12 0 0 -10 Q12 0 0 8','#c7ff73')
      } else star(4,6,1.6,'#ffffff')
    },id==='stars'?0:i+t*.72)
  }
  c.restore()
}
function festivalBanner() {
  const left = Math.ceil(nextFestival-time)
  c.save()
  c.fillStyle=festival.ink
  c.globalAlpha=.92
  c.fillRect(304,85,392,63)
  c.globalAlpha=1
  c.fillStyle=festival.sky[2]
  c.fillRect(304,145,392*(nextFestival-time)/16,4)
  label(festival.name+' · '+left+' с',500,111,23,'white',festival.ink,1)
  label(festival.hint,500,136,19,'#fff4b0',festival.ink,1)
  c.restore()
}
$('#events').onclick=()=>dialog('info','События',
  'Через 25 секунд начнётся случайное событие.<br>Бонус действует 16 секунд для всех игроков.<br><br>'+
  festivals.map(f=>'<b style="color:'+f.sky[2]+'">'+f.name+'</b> — '+f.hint).join('<br>')+
  '<br><br>Между событиями — 25 секунд обычной игры.',home)

function sky(t, theme) {
  c.fillStyle = theme ? grad(0,460,...theme.sky) : grad(0, 460, '#1477ee', '#31caff', '#a3f6ff', '#fffac2');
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
  if (k === 8) {
    path('M-3 -45 Q-3 -78 28 -62 L38 -53','transparent','#492638',8)
    at(38,-53,1,()=>star(9,17,7,'#fff272','#ff5125',3))
    oval(0,-43,17,11,'#b72527','#190f25',4)
    oval(0,0,46,46,grad(-44,46,'#58445b','#24172d','#100c19'),'#ff442b',5)
    oval(-18,-27,10,5,'#ffb6a0')
    at(0,3,1,()=>star(12,36,28,'#a81326','#ff7a28',3))
    label('−3♥',0,11,24,'#fff7cf','#661329',3)
    return
  }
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
  } else if(k === 7) {
    path('M-10 -23 H10 L19 -13 V13 L10 23 H-10 L-19 13 V-13Z','#00864b','#003b35',3)
    path('M-10 -22 H10 L18 -13 L10 -9 H-10 L-18 -13Z','#91ffd4')
    path('M-18 -13 L-10 -8 V9 L-18 13Z','#25ff86')
    path('M18 -13 L10 -8 V9 L18 13Z','#006135')
    path('M-18 13 L-10 9 H10 L18 13 L10 22 H-10Z','#00ce65')
    path('M-6 -13 H6 L11 -8 V8 L6 13 H-6 L-11 8 V-8Z',grad(-13,13,'#00ff8c','#008550'),'#c4ffde',1.6)
    path('M-9 2 V-7 L-5 -11 H4Z','#ffffff91')
    at(10,11,.7,()=>star(4,8,2,'white'))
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

// Один экземпляр на участника. Координаты заданы в пространстве 1000 × 625.
class Player {
  constructor(side, split) {
    this.side = side
    this.left = side * 500 + 52
    this.right = split ? side * 500 + 448 : 948
    this.x = (this.left + this.right) / 2
    this.speed = 0
    this.score = 0
    this.lives = 3
    this.freeze = 0
    this.nextDrop = 0
    this.loot = []
    this.split = split
  }

  advance(dt, pace) {
    this.freeze = Math.max(0, this.freeze - dt)
    const arrows = botLevel || !this.split || this.side === 1
    const letters = this.side === 0
    const left = (arrows && keys.ArrowLeft) || (letters && keys.KeyA)
    const right = (arrows && keys.ArrowRight) || (letters && keys.KeyD)
    const limit = (this.split ? 455 : 625) * pace
    const direction = room ? (this.side ? room.dir : localDir()) : Number(!!right) - Number(!!left)
    if (botLevel && this.side === 1) {
      this.speed = steerBot(this,dt,limit)
    } else if (targets[this.side] !== null) {
      this.speed = touchSpeed(this.side, this.x, limit, dt)
    } else {
      const smoothing = 1 - Math.exp(-(this.split ? 21 : 18) * dt)
      this.speed += (direction * limit - this.speed) * smoothing
    }
    this.x = Math.max(this.left, Math.min(this.right, this.x + this.speed * dt))
    this.nextDrop -= dt
    if (this.nextDrop <= 0) this.spawn()
  }

  spawn() {
    const width = this.split ? 500 : 1000
    const k = rollItem()
    const margin = k === 8 ? 60 : 35
    items.push({
      owner: this,
      k,
      x: this.side * 500 + margin + (width - 2 * margin) * Math.random(),
      y: k === 8 ? -55 : -32,
      speed: 0.95 + Math.random() * 0.12
    })
    const interval = 0.28 + 0.41 / lvl() ** 0.7
    this.nextDrop = interval * (0.8 + Math.random() * 0.35) * (this.freeze ? 0.72 : 1)
  }

  collect(item) {
    const kind = item.k
    const points = festival && festival.kind === kind && festival.value ? festival.value : [1, 3, -2, 5, 10, 0, 0, 15, -10][kind]
    this.score = Math.max(0, this.score + points)
    if (kind === 2 || kind === 8) {
      this.lives = Math.max(0, this.lives - (kind === 8 ? 3 : 1))
    } else {
      if (kind === 6) this.lives++
      if (kind === 5) this.freeze = 5
      if (this.loot.length >= 15) this.loot.shift()
      this.loot.push(kind)
    }
    if(room?.host)sendRoom({type:'catch',k:kind,x:item.x,points})
    beep(kind)
    celebrate(item, kind, points)
  }
}
let players = []

function loadedBasket(pos, side) {
  c.save(); c.translate(0,-566)
  basket(pos, 566)
  const slots = [[0, 0], [-1, 0], [1, 0], [-2, 0], [2, 0], [-.5, 1], [.5, 1], [-1.5, 1], [1.5, 1], [0, 2], [-1, 2], [1, 2], [-.5, 3], [.5, 3], [0, 4]]
  players[side].loot.forEach((k, i) => {
    let [col, row] = slots[i]
    at(pos + col*16, 549-row*10, .41, () => sprite(k), col*.18)
  })
  if(players[side].loot.length)at(pos, 551, 1, () => path('M-49 1 Q0 24 49 1', 'transparent', '#ffc04d', 4))
  c.restore()
}
let mode = 'menu', time = 0, items = [], fx = [], keys = {}
let audio, on = true, best = [], saved = true, ages = {}
let profile = null
const accountButton = $('#account')
function recordKey(base) {
  return profile ? base + ':' + profile.id : base
}
const accountLabel = $('#accountName')
const accountStyle = document.createElement('style')
accountStyle.textContent = `
  #account.googleAvatar {box-sizing:border-box;width:clamp(44px,5.5cqw,74px);height:clamp(44px,5.5cqw,74px);padding:0;border:3px solid #ffed91;border-radius:24%;background:linear-gradient(145deg,#21cbcb,#1160a7);box-shadow:0 4px 0 #09457f;justify-content:center}
  #account.googleAvatar svg {display:none}
  #account.googleAvatar span {display:grid;place-items:center;width:100%;height:100%;font-size:clamp(21px,2.7cqw,36px);color:white}
  #account.googleAvatar img {width:100%;height:100%;object-fit:cover;position:absolute;inset:0}
  #googleDetails {display:grid;gap:.25em;overflow-wrap:anywhere;max-width:32em;margin:auto}
  #googleDetails small {color:#ffea87;margin-top:.4em}
`
document.head.append(accountStyle)
function renderAccount(){
  const google=profile?.google && cloudUser && profile.id==='google-'+cloudUser.uid
  accountButton.classList.toggle('googleAvatar',!!google)
  const label=google?'Мой профиль':'Аккаунт'
  accountButton.setAttribute('aria-label',label)
  accountButton.title=label
  accountLabel.textContent=profile?.name || 'Аккаунт'
  if(!google)return
  accountLabel.textContent=Array.from(cloudUser.displayName?.trim() || cloudUser.email || profile.name || 'G')[0].toUpperCase()
  if(!cloudUser.photoURL)return
  try{
    const url=new URL(cloudUser.photoURL)
    if(url.protocol!=='https:' || !url.hostname.endsWith('.googleusercontent.com'))return
    const photo=new Image()
    photo.alt=''
    photo.referrerPolicy='no-referrer'
    photo.onerror=()=>photo.remove()
    photo.src=url.href
    accountLabel.append(photo)
  }catch{}
}
const settingsButton=document.createElement('button')
settingsButton.type='button'
settingsButton.textContent='⚙︎'
settingsButton.title='Настройки'
settingsButton.setAttribute('aria-label','Настройки')
settingsButton.onclick=googleSettings
$('#sound').before(settingsButton)
accountStyle.textContent+=' #identityField{display:block;box-sizing:border-box;width:min(90%,20em);margin:.65em auto;padding:.55em;border:.15em solid #57ddff;border-radius:.7em;font:bold max(16px,1em) Arial;text-align:center;color:#12396a} #identityHint{display:block;font-size:.84em;color:#ffe989} #googleDetails{gap:.08em;font-size:.88em}'
function googleSettings(){
  const p=profile
  if(!p?.google || !cloudUser){
    dialog('info','Настройки','Для единого никнейма на всех устройствах войди через Google.', ['Войти через Google',googleMenu],[on?'Выключить звук':'Включить звук',()=>{$('#sound').click();googleSettings()}],home)
    return
  }
  if(!p.identity)return readIdentity(p,true)
  dialog('info','Настройки','<span id="googleDetails"><small>Имя в игре</small><b id="chosenName" dir="auto"></b><small>Никнейм</small><b id="chosenNick" dir="auto"></b><small>Имя в Google</small><b id="googleName" dir="auto"></b><small>Аккаунт Google</small><b id="googleMail" dir="auto"></b></span>',
    ['Изменить имя',()=>nameStep(p,p.identity.name)],['Выйти из аккаунта',logoutCoins],home)
  $('#chosenName').textContent=p.identity.name
  $('#chosenNick').textContent='@'+p.identity.nick
  $('#googleName').textContent=cloudUser.displayName || 'Не указано'
  $('#googleMail').textContent=cloudUser.email || 'Не указана'
}
function identityActive(p){return p===profile && p.google && p.id==='google-'+cloudUser?.uid}
function acceptIdentity(p,value){
  p.identity=value
  p.name=value.nick
  renderAccount()
  listenForFriends(p)
  if(friendIntent)queueMicrotask(()=>{if(identityActive(p))onlineMenu()})
}
async function readIdentity(p,explicit=false){
  if(!identityActive(p))return
  const request=p.request=(p.request||0)+1
  if(explicit)dialog('info','Настройки','<span id="identityLoading">Загрузка профиля…</span>',home)
  const {d,db}=cloudAPI
  const active=()=>identityActive(p)&&request===p.request
  const visible=()=>explicit ? mode==='info'&&$('#identityLoading') : mode==='menu'
  try{
    const value=(await d.get(d.ref(db,'identities/'+cloudUser.uid))).val()
    if(!active())return
    if(value){acceptIdentity(p,value);if(explicit&&visible()&&!friendIntent)googleSettings();return}
    p.needsName=true
    if(visible())nameStep(p)
  }catch{
    if(active()&&visible())dialog('info','Настройки','Не удалось загрузить профиль. Проверь интернет.', ['Повторить',googleSettings],['Выйти',logoutCoins],home)
  }
}
function identityForm(title,placeholder,value,max,hint,submit,back){
  dialog('info',title,'<input id="identityField" dir="auto" autocomplete="off" spellcheck="false"><span role="status" id="identityHint"></span>',[max===32&&!profile.identity?'Далее':'Сохранить',send],back)
  const field=$('#identityField'),note=$('#identityHint'),buttons=$('#actions').querySelectorAll('button')
  field.placeholder=placeholder;field.setAttribute('aria-label',placeholder);field.maxLength=max;field.value=value;note.textContent=hint
  function send(){
    if(field.disabled)return
    submit(field.value.trim().normalize('NFC'),message=>{if(field.isConnected){note.textContent=message;field.focus()}},async action=>{
      field.disabled=true;buttons.forEach(b=>b.disabled=true);note.textContent='Сохраняем…'
      try{await action()}finally{field.disabled=false;buttons.forEach(b=>b.disabled=false)}
    })
  }
  field.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.preventDefault();e.stopPropagation();send()}}
  if(!matchMedia('(pointer: coarse)').matches)field.focus()
}
function nameStep(p,value='',nick=''){
  if(!identityActive(p))return
  p.needsName=false
  identityForm('Как вас называть?','Ваше имя',value,32,'Можно указать любое имя для игры.',(name,warn,busy)=>{
    if(!name)return warn('Введите имя.')
    if(!p.identity)return nickStep(p,name,nick)
    busy(async()=>{
      const {d,db}=cloudAPI
      try{await d.set(d.ref(db,'identities/'+cloudUser.uid+'/name'),name);if(identityActive(p)){p.identity.name=name;googleSettings()}}
      catch{warn('Не удалось изменить имя. Попробуйте ещё раз.')}
    })
  },p.identity?['Назад',googleSettings]:['Выйти',logoutCoins])
}
function nickStep(p,name,nick){
  identityForm('Ваш никнейм','Никнейм',nick,16,'От 2 до 16 символов. Русские или английские буквы, цифры и _. Ник закрепится за аккаунтом.',(nick,warn,busy)=>{
    if(!/^[а-яА-ЯёЁa-zA-Z0-9_]{2,16}$/.test(nick))return warn('Нужно 2–16 букв, цифр или знаков _. Без пробелов.')
    if(!identityActive(p))return
    busy(async()=>{
      const {d,db}=cloudAPI,uid=cloudUser.uid,identity={name,nick}
      try{
        await d.update(d.ref(db),{['identities/'+uid]:identity,['handles/'+nick.toLowerCase()]:uid})
        if(identityActive(p)){acceptIdentity(p,identity);show('menu')}
      }catch(err){
        if(!identityActive(p))return
        if(/permission.denied/i.test(err.code+' '+err.message)){
          try{
            const current=(await d.get(d.ref(db,'identities/'+uid))).val()
            if(!identityActive(p))return
            if(current){acceptIdentity(p,current);googleSettings();return}
            return warn('Такой никнейм уже занят. Выберите другой.')
          }catch{}
        }
        warn('Не удалось сохранить ник. Проверьте интернет.')
      }
    })
  },['Назад',()=>nameStep(p,name,$('#identityField').value)])
}
function switchProfile(next) {
  if(!next?.google)clearInbox()
  profile = next
  renderAccount()
  loadRecords()
  show('menu')
}
// Google sign-in and private top five. Local profiles remain independent.
let cloudAPI, cloudReady, cloudStatus = '', cloudUser, pendingGoogle
function accountMenu() {
  if (profile?.google) {
    if(!profile.identity)return readIdentity(profile,true)
    dialog('info','Мой профиль','<b id="profileTitle"></b><br>Лучший счёт — '+(best[0]?.[0] || 0)+' 🪙<br><span id="cloudStatus"></span>',
      ['Мои рекорды',()=>$('#records').onclick()], ['Обновить',()=>syncCoins(true)], home)
    $('#profileTitle').textContent=profile.identity ? '@'+profile.identity.nick : (cloudUser?.displayName || 'Google')
    $('#cloudStatus').textContent=cloudStatus
    return
  }
  if(profile){
    dialog('info','Мой профиль','<b id="profileTitle"></b><br>Лучший счёт — '+(best[0]?.[0] || 0)+' 🪙<br>Профиль на этом устройстве.',
      ['Войти через Google',googleMenu],['Мои рекорды',()=>$('#records').onclick()], ['Выйти',()=>switchProfile(null)],home)
    $('#profileTitle').textContent=profile.name
    return
  }
  dialog('info','Аккаунт','Google — один профиль на телефоне и компьютере.<br>Вход по PIN работает только в этом браузере.',
    ['Войти через Google',googleMenu],['Войти по PIN',()=>profileForm(false)],['Создать аккаунт',()=>profileForm(true)],home)
}
function cloudMessage(text){
  cloudStatus=text
  const label=$('#cloudStatus')
  if(label)label.textContent=text
}
function prepareCoins(){
  if(cloudReady)return cloudReady
  const base='https://www.gstatic.com/firebasejs/13.5.1/firebase-'
  cloudReady=Promise.all(['app','auth','database'].map(name=>import(base+name+'.js'))).then(async ([app,a,d])=>{
    const game=app.initializeApp({apiKey:"AIzaSyCuLfXBhCQRslQi4TFNq5dAS41lhQ0kTLA",authDomain:"coins-treasure.firebaseapp.com",projectId:"coins-treasure",storageBucket:"coins-treasure.firebasestorage.app",messagingSenderId:"943989202994",appId:"1:943989202994:web:b64bee0aaa843eff6b5c2b",databaseURL:"https://coins-treasure-default-rtdb.europe-west1.firebasedatabase.app"},'coins')
    const auth=a.getAuth(game),db=d.getDatabase(game)
    await auth.authStateReady()
    cloudAPI={auth,a,d,db}
    a.onAuthStateChanged(auth,user=>{
      cloudUser=user
      if(profile?.google && profile.id!=='google-'+user?.uid){
        clearInbox()
        if(room)leaveRoom()
        profile=null
        renderAccount()
        if($('#inviteSender') || $('#waitingNick') || $('#joinCode') || $('#googleDetails') || $('#cloudStatus') || $('#identityField') || $('#identityLoading'))show('menu')
        loadRecords()
      }
      if(!user || pendingGoogle || profile)return
      if(mode==='menu')useCoins(user)
    })
  }).catch(()=>{cloudReady=null})
  return cloudReady
}
function googleMenu(){
  if(!cloudAPI){
    dialog('info','Google','Подключение к Google…',home)
    const title=$('h2')
    prepareCoins().then(()=>{
      if(mode!=='info'||title.textContent!=='Google')return
      if(cloudAPI)googleMenu()
      else dialog('info','Нет соединения','Проверь интернет и доступ к Google.', ['Повторить',googleMenu],home)
    })
    return
  }
  if(best.length || profile){
    dialog('info','Вход через Google','Перенести ник и рекорды с этого устройства? Местная копия сохранится. PIN не передаётся.',
      ['Перенести',()=>loginCoins(true)],['Без переноса',()=>loginCoins(false)],home)
  }else loginCoins(false)
}
async function loginCoins(copy){
  if(pendingGoogle)return
  pendingGoogle=true
  const {a,auth}=cloudAPI
  const local=copy?{name:profile?.name,best:[...best],ages:{...ages}}:null
  try{
    const provider=new a.GoogleAuthProvider()
    provider.setCustomParameters({prompt:'select_account'})
    const result=auth.currentUser || (await a.signInWithPopup(auth,provider)).user
    cloudUser=result
    if(mode==='info')useCoins(result,local)
  }catch(err){
    if(mode==='info')dialog('info','Вход не завершён',err.code==='auth/popup-blocked'?'Разреши всплывающие окна для игры.':'Проверь подключение или выбери аккаунт ещё раз.', ['Повторить',()=>loginCoins(copy)],home)
  }finally{pendingGoogle=false}
}
async function logoutCoins(){
  try{await cloudAPI.a.signOut(cloudAPI.auth);cloudUser=null;if(mode==='info')switchProfile(null)}catch{cloudMessage('Не удалось выйти. Повтори попытку.')}
}
function useCoins(user,local){
  if(profile?.google)return
  switchProfile({name:local?.name||'Игрок',id:'google-'+user.uid,google:true})
  if(local){
    best=uniqueRecords([...best,...local.best]); ages={...local.ages,...ages};storeRecords()
  }
  readIdentity(profile)
  syncCoins(true)
}
function combineCoins(value,local){
  let data={}
  try{data=JSON.parse(value)||{}}catch{}
  const rows=uniqueRecords([...uniqueRecords(data.best),...local.best])
  const history={}
  for(const [score,level] of rows){
    for(const entry of [data.ages?.[score],local.ages?.[score]]){
      if(entry?.level===level && [entry.games,entry.levels].every(n=>Number.isSafeInteger(n)&&n>=0) && (!history[score]||history[score].games<entry.games))history[score]={level,games:entry.games,levels:entry.levels}
    }
  }
  const name=typeof data.name==='string'&&data.name.trim()?data.name.slice(0,16):local.name
  return {name,best:rows,ages:history}
}
let syncSeq=0
async function syncCoins(refresh=false){
  if(!profile?.google||!cloudAPI||!cloudUser||profile.id!=='google-'+cloudUser.uid)return
  const seq=++syncSeq, active=profile, {d,db}=cloudAPI
  const record=d.ref(db,'players/'+cloudUser.uid)
  const local={name:profile.name,best:[...best],ages:{...ages}}
  cloudMessage('Синхронизация…')
  try{
    const result=await d.runTransaction(record,value=>JSON.stringify(combineCoins(value,local)),{applyLocally:false})
    if(seq!==syncSeq||active!==profile)return
    const merged=combineCoins(result.snapshot.val(),local)
    best=merged.best; ages=merged.ages; profile.name=profile.identity?.nick || merged.name
    renderAccount()
    storeRecords()
    cloudMessage('Сохранено в Google-профиле')
    if(refresh && mode==='info' && $('#cloudStatus'))accountMenu()
  }catch{if(active===profile)cloudMessage('Нет синхронизации. Нажми «Обновить».')}
}
window.addEventListener('online',()=>syncCoins())
window.addEventListener('focus',()=>{if(mode==='menu'&&profile?.google)syncCoins()})
accountButton.onclick = accountMenu
function profileForm(create) {
  dialog('info',create?'Создать аккаунт':'Войти',
    '<span class="accountForm"><label>Никнейм<input id="playerName" maxlength="16" autocomplete="off" placeholder="От 2 до 16 символов"></label>'+
    '<label>PIN-код<input id="playerPin" type="password" inputmode="numeric" maxlength="8" autocomplete="off" placeholder="От 4 до 8 цифр"></label></span>'+
    '<span id="accountNotice" role="status">Только для этой игры и этого браузера.</span>',
    [create?'Создать':'Войти',()=>authenticate(create)], ['Назад',accountMenu],home)
  $('#playerPin').onkeydown = e=>{
    if(e.key==='Enter'&&!e.repeat)authenticate(create)
  }
  $('#playerName').onkeydown = e=>{if(e.key==='Enter')$('#playerPin').focus()}
}
async function pinHash(pin,salt) {
  const key = await crypto.subtle.importKey('raw',new TextEncoder().encode(pin),'PBKDF2',false,['deriveBits'])
  const bits = await crypto.subtle.deriveBits({name:'PBKDF2',hash:'SHA-256',iterations:600000,salt:new Uint8Array(salt)},key,256)
  return Array.from(new Uint8Array(bits)).join('-')
}
async function authenticate(create) {
  const notice = $('#accountNotice'), button = $('#actions').firstElementChild
  if(button.disabled)return
  const name = $('#playerName').value.trim().normalize('NFC')
  const pin = $('#playerPin').value
  if (name.length<2||name.length>16) {notice.textContent='Никнейм должен содержать от 2 до 16 символов.';return}
  if(!/^[0-9]{4,8}$/.test(pin)){notice.textContent='Введи от 4 до 8 цифр.';return}
  const key='coinsProfile:v1:'+name.toLowerCase()
  button.disabled=true
  notice.textContent='Секунду…'
  try {
    const existing=JSON.parse(localStorage.getItem(key)||'null')
    if(create&&existing){notice.textContent='Такой ник уже есть. Войди или выбери другой.';return}
    if(!create&&!existing){notice.textContent='В этом браузере нет такого профиля.';return}
    const salt=existing?.salt || Array.from(crypto.getRandomValues(new Uint8Array(16)))
    const hash=await pinHash(pin,salt)
    if(!notice.isConnected || mode!=='info')return
    if(existing&&hash!==existing.hash){notice.textContent='Неверный PIN-код.';return}
    const entry=existing || {name,id:salt.join('-'),hash,salt}
    if(create) localStorage.setItem(key,JSON.stringify(entry))
    $('#playerPin').value=''
    switchProfile({name:entry.name,id:entry.id})
    $('#modal p').replaceChildren()
  }catch {notice.textContent='Открой игру по HTTPS и разреши хранение данных сайта.'}
  finally {button.disabled=false}
}
function loadRecords() {
  best=[]
  ages={}
  saved=true
  try {
    best=uniqueRecords(JSON.parse(localStorage[recordKey('treasureIslandV1')] || '[]'))
    const history=JSON.parse(localStorage[recordKey('treasureAgesV1')] || '{}')
    for(const [score, level] of best) {
      const entry=history?.[score]
      if(entry && entry.level===level && [entry.games,entry.levels].every(v=>Number.isSafeInteger(v)&&v>=0)) ages[score]=entry
    }
  } catch { saved=false }
}
loadRecords()

function unlock() {
  try {
    audio??=new AudioContext();
    audio.resume()
  } catch {
  }
}

function beep(k) {
  const mega = k === 8
  if (mega) k = 2
  if(!audio || !on)return
  let a = audio, t = a.currentTime
  for(let i = 0; i < (k === 2 ? 1 : k === 4 ? 5 : 2); i++) {
    let o, g = a.createGain(), s = t + .075*i, d = mega ? .95 : k === 2 ? .48 : .22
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

// Каждый палец управляет только той половиной, где началось касание.
const fingers = [null, null]
const targets = [null, null]
function steer(event) {
  const side = fingers.findIndex(f => f && f.id === event.pointerId)
  if (side < 0) return
  const bounds = $('canvas').getBoundingClientRect()
  const target = (event.clientX - bounds.left) * 1000 / bounds.width
  const left = side ? 552 : 52
  targets[side] = Math.max(left, Math.min(dual && !side ? 448 : 948, target))
}
function release(event) {
  const side = fingers.findIndex(f => f && f.id === event.pointerId)
  if (side < 0) return
  if (event.type !== "pointerup") targets[side] = null
  fingers[side] = null
  players[side].speed = 0
}
for (const surface of [$('canvas'), $('#pad')]) {
  surface.onpointerdown = event => {
    if (mode !== 'play' || event.button !== 0) return
    const rect = $('canvas').getBoundingClientRect()
    const side = dual && event.clientX >= rect.left + rect.width / 2 ? 1 : 0
    if (botLevel && side) return
    if (room && side !== Number(!room.host)) return
    if (fingers[side]) return
    try { surface.setPointerCapture(event.pointerId) } catch { /* Касание уже завершилось. */ }
    fingers[side] = { id: event.pointerId }
    steer(event)
  }
  surface.onpointermove = steer
  surface.onpointerup = surface.onpointercancel = surface.onlostpointercapture = release
  surface.oncontextmenu = event => event.preventDefault()
}
function touchSpeed(side, pos, speed, dt) {
  const distance = targets[side] - pos
  if (!fingers[side] && Math.abs(distance) < 0.01) { targets[side] = null; return 0 }
  return Math.sign(distance) * Math.min(speed, Math.abs(distance) / dt)
}

function show(m) {
  fingers.fill(null)
  targets.fill(null)
  $('#pad').hidden = m !== 'play'
  $('#pad').className = dual ? 'dual' : ''
  if (m === 'play') last = performance.now()
  mode = m;
  if(m==='menu')botLevel=0
  if(m==='menu' && cloudUser && !profile && !pendingGoogle){useCoins(cloudUser);return}
  settingsButton.hidden = m !== 'menu'
  if(m==='menu' && profile?.needsName){nameStep(profile);return}
  accountButton.hidden = m !== 'menu'
  $('#menu').hidden = m != 'menu';
  $('#modal').hidden = ['menu', 'play'].includes(m);
  $('#hud').hidden = !['play', 'pause'].includes(m);
  $('#pause').hidden = m != 'play';
  keys = {
  };
  document.activeElement.blur()
  if(m==='menu')queueMicrotask(checkInbox)
}

function dialog(m, h, p, ...buttons) {
  show(m);
  $('h2').textContent = h;
  $('p').innerHTML = p;
  $('#actions').replaceChildren();
  buttons.forEach(([name, fn], i) => {
    let b = document.createElement('button'); b.textContent = name; b.onclick = fn; if(!i || fn === setMinutes)b.className = 'play'; $('#actions').append(b)
  })
}
function uniqueRecords(rows) {
  const first = new Map()
  if (!Array.isArray(rows)) return []
  for (const row of rows) {
    if (!Array.isArray(row)) continue
    const [coins, level] = row
    if (Number.isInteger(coins) && coins > 0 && Number.isInteger(level) && level > 0 && !first.has(coins)) {
      first.set(coins, level)
    }
  }
  return Array.from(first).sort((a, b) => b[0] - a[0]).slice(0, 5)
}

function saveSoloScore() {
  const coins = players[0].score
  // Считаем только завершённые одиночные раунды. Повтор не меняет первую запись.
  const fresh = coins > 0 && !best.some(row => row[0] === coins)
  if (fresh) best = uniqueRecords([...best, [coins, lvl()]])
  const nextAges = {}
  for (const [score, level] of best) {
    if (fresh && score === coins) {
      nextAges[score] = {level, games: 0, levels: 0}
    } else if (ages[score]) {
      nextAges[score] = {level, games: ages[score].games + 1, levels: ages[score].levels + lvl() - 1}
    }
  }
  ages = nextAges
  storeRecords()
  syncCoins()
}

function storeRecords() {
  try {
    localStorage[recordKey('treasureIslandV1')] = JSON.stringify(best)
    localStorage[recordKey('treasureAgesV1')] = JSON.stringify(ages)
  } catch {
    saved = false
  }
}

function returnToMenu() {
  friendIntent=false
  const pinField = $('#playerPin')
  if(pinField) pinField.value = ''
  if(room) leaveRoom()
  if (mode === 'pause' && !dual) saveSoloScore()
  show('menu')
}

let home = ['В меню', returnToMenu], again = ['Играть заново', start]
$('#records').onclick = () => dialog('info', '🏆 Мои рекорды', table(), home)

function quantity(n, one, few, many) {
  const last = n % 10
  const teen = n % 100 >= 11 && n % 100 <= 14
  return n + ' ' + (teen ? many : last === 1 ? one : last >= 2 && last <= 4 ? few : many)
}

function recordAge(score) {
  const age = ages[score]
  if (!age) return '—'
  if (!age.games) return 'Последняя игра'
  return quantity(age.games, 'игру', 'игры', 'игр') + ' назад'
}

function table() {
  if (!best.length) return 'Сыграй, чтобы установить первый рекорд!'
  const rows = best.map(([score, level], i) => {
    const passed = ages[score] ? ages[score].levels : '—'
    return '<tr><td>' + (i + 1) + '</td><td>' + score + '</td><td>' + level +
      '</td><td>' + recordAge(score) + '</td><td>' + passed + '</td></tr>'
  }).join('')
  return '<table class="records"><tr><th>Место</th><th>Монеты</th><th>Уровень</th><th>Когда</th><th>Уровней пройдено<br>с тех пор</th></tr>' +
    rows + '</table>' + (saved ? '' : '<br>Рекорды доступны до закрытия игры.')
}
const drops = [
[0, 49, 'Обычная', '#ffffff', '🪙 Монета', '+1 монета'],
[2, 20, 'Необычная', '#70ff82', '💣 Бомба', '−2 монеты, −1 жизнь'],
[5, 12, 'Редкая', '#66dfff', '❄️ Ледяная монета', 'Замедление на 5 с'],
[1, 8, 'Эпическая', '#dba0ff', '💰 Мешок золота', '+3 монеты'],
[3, 5, 'Легендарная', '#ffba46', '💎 Алмаз', '+5 монет'],
[6, 4, 'Мифическая', '#ff87b5', '❤️ Сердечко', '+1 жизнь'],
[4, 1, 'Божественная', '#fff243', '⭐ Звезда', '+10 монет'],
[7, 0.5, 'Небесная', '#55ffad', '🟢 Изумруд', '+15 монет'],
[8, 0.5, 'Ультраредкая', '#ff937e', '💣 Мегабомба', '−10 монет, −3 жизни']]

function pickDrop(r) {
  let limit = 0;
  for(const [k, chance] of drops) {
    limit += chance;
    if(r*100 < limit)return k
  } return 4
}

function guide() {
  return 'Коснись поля, веди пальцем или щёлкни мышью. Клавиши — ← → или A / D.<br>Вдвоём управляйте каждый на своей половине.' +
  '<table class="guide"><tr><th>Предмет</th><th>Редкость</th><th>Базовый шанс</th><th>Эффект</th></tr>' +
  drops.map(([k, chance, tier, color, name, effect]) => '<tr><td>' + name + '</td><td style="color:' + color + '">● ' + tier + '</td><td>' + String(chance).replace('.', ',') + '%</td><td>' + effect + '</td></tr>').join('') +
  '</table>Предметы и корзины ускоряются каждую секунду.<br>Когда закончатся жизни, раунд завершится.'
}
$('#help').onclick = helpMenu
let botLevel = 0
const botButton = document.createElement('button')
botButton.className='play'
botButton.id='versusAI'
botButton.textContent='Играть против ИИ'
$('#friends').after(botButton)
accountStyle.textContent += `
#menu #versusAI {background:linear-gradient(#ff8890,#e63857);border-color:#fff0bc;color:white;text-shadow:0 .1em #a62545;box-shadow:0 .5cqw #a01938,0 .8cqw #17225855}
@media (orientation:landscape), (min-width:1101px){#menu .modes {gap:1cqw} #menu .modes button.play {white-space:nowrap;font-size:2.19cqw;padding:1.25cqw 1.65cqw}}
@media (orientation:portrait) and (max-width:1100px){#menu .modes:has(#versusAI){gap:1.45dvh} #menu .modes #versusAI,#menu .modes:has(#versusAI) .play {font-size:min(5vw,3.5dvh);padding:1.15dvh 1vw}}
#actions:has(.botPick){display:grid;grid-template-columns:repeat(5,1fr);gap:.48em;align-items:center;margin:auto;width:min(95%,25em)}
#actions .botPick {display:grid;place-items:center;width:100%;aspect-ratio:1;padding:0;margin:0;border-radius:30%;background:linear-gradient(#fff27b,#ffae16);color:#773009;font-size:1.3em;border-color:#fff6bb;box-shadow:0 .18em #bf560c;text-shadow:none}
#actions .botPick:hover,#actions .botPick:focus-visible{background:#8affda;transform:translateY(-4%)}
#actions:has(.botPick) button:last-child{grid-column:1/-1;justify-self:center}
`
botButton.onclick=()=>{
  const choices=Array.from({length:5},(_,i)=>[String(i+1),()=>{botLevel=i+1;chooseTime(true)}])
  dialog('info','Играть против ИИ','Выбери сложность от 1 до 5.<br>1 — легко, 5 — очень сложно.<br>Ты слева • A / D, стрелки или касание.',...choices,home)
  Array.from($('#actions').children).slice(0,5).forEach(b=>b.className='botPick')
}
// Both baskets have the same speed ceiling. The CPU only sees its own falling items.
function steerBot(p,dt,limit){
  const rank=botLevel-1
  const maxSpeed=limit*[.44,.58,.72,.87,1][rank]
  p.think=(p.think||0)-dt
  if(p.think<=0){
    p.think=[.46,.32,.22,.13,.065][rank]
    const speed=(177+3.2*time)*(festival?.id==='aurora' ? .75 : 1)*(p.freeze ? .45 : 1)
    const drops=[]
    for(const o of items){
      if(o.owner!==p || o.y<0)continue
      const eta=((o.k===8?510:545)-o.y)/(speed*o.speed)
      if(eta<=0 || eta>[.64,.81,1,1.26,1.55][rank])continue
      const value=festival?.kind===o.k && festival.value || [1,3,-2,5,10,2,p.lives===1?9:3,15,-10][o.k]
      drops.push({x:o.x,eta,value,r:o.k===8?74:53})
    }
    let best=-Infinity,goal=p.x
    const candidates=[p.x,p.left,p.right,...drops.map(o=>o.x)]
    for(let x=p.left;x<p.right;x+=25)candidates.push(x)
    for(const x of candidates){
      if(x<p.left||x>p.right)continue
      const distance=x-p.x
      let score=-Math.abs(distance)*.001
      for(const o of drops){
        const pos=p.x+Math.sign(distance)*Math.min(Math.abs(distance),maxSpeed*o.eta)
        const miss=Math.abs(pos-o.x)
        if(miss>=o.r)continue
        const reward=o.value<0 ? -(o.r===74?65:18) : 1+(o.value-1)*(.15+.21*rank)
        score+=reward*(1-.28*miss/o.r)/(.12+o.eta*o.eta)
      }
      if(score>best){best=score;goal=x}
    }
    const error=[80,55,32,14,0][rank]
    p.goal=Math.max(p.left,Math.min(p.right,goal+(drops.length?error*(Math.random()*2-1):0)))
  }
  return Math.max(-maxSpeed,Math.min(maxSpeed,(p.goal-p.x)/Math.max(dt,.00001)))
}

let dual = false

function start() {
  dual = false;
  begin()
}

function begin() {
  festival = null; queue = []; nextFestival = 25
  unlock();
  time = 0
  elapsed = 0
  players = dual ? [new Player(0, true), new Player(1, true)] : [new Player(0, false)]
  $('#hud').className = dual ? 'dual' : '';
  items = [];
  fx = [];
  show('play');
  hud()
}
// Время раунда считается отдельно от частоты кадров и скорости предметов.
let limitSeconds = 0
let elapsed = 0
let rememberedMinutes = 5, rememberedSeconds = 0

function clockText(seconds) {
  const minutes = Math.floor(seconds / 60)
  return String(minutes).padStart(2, '0') + ':' + String(seconds % 60).padStart(2, '0')
}
function clockValue() {
  return limitSeconds ? Math.max(0, Math.ceil(limitSeconds - elapsed)) : Math.floor(elapsed)
}
function chooseTime(two) {
  dual = two
  dialog('info', botLevel ? 'ИИ • Сложность '+botLevel : 'Время игры',
    '<span id="clockChoice"></span>Без лимита секундомер идёт от нуля.<br>С таймером раунд закончится на 00:00.<br>В обоих режимах следи за жизнями.',
    ['∞ Без лимита', () => launch(0)],
    ['Обратный отсчёт', setMinutes], home)
}
function setMinutes() {
  dialog('info', 'Обратный отсчёт',
    '<span class="duration"><label>Минуты<input type="text" inputmode="numeric" autocomplete="off" pattern="[0-5]?[0-9]" id="minutes" value="' + rememberedMinutes + '"></label>' +
    '<label>Секунды<input type="text" inputmode="numeric" autocomplete="off" pattern="[0-5]?[0-9]" id="seconds" value="' + rememberedSeconds + '"></label></span>' +
    '<span id="minuteHint" role="status"></span>',
    [dual ? 'Дальше' : 'Начать игру', confirmMinutes], ['Назад', () => chooseTime(dual)], home)
  for (const field of [$('#minutes'), $('#seconds')]) {
    field.onfocus = function () { this.select() }
    let previous = field.value
    const allowed = value => /^[0-9]{0,2}$/.test(value) && Number(value) <= 59
    const accepts = text => allowed(field.value.slice(0, field.selectionStart) + text + field.value.slice(field.selectionEnd))
    const warn = () => { $('#minuteHint').textContent = 'Минуты и секунды — от 0 до 59.' }
    field.onbeforeinput = e => {
      if (e.data != null && !accepts(e.data)) { e.preventDefault(); warn() }
    }
    field.onpaste = e => {
      if (e.clipboardData && !accepts(e.clipboardData.getData('text/plain'))) { e.preventDefault(); warn() }
    }
    field.oninput = () => {
      if (!allowed(field.value)) { field.value = previous; warn(); return }
      previous = field.value
      $('#minuteHint').textContent = ''
    }
  }
}
function confirmMinutes() {
  const minutes = Number($('#minutes').value)
  const seconds = Number($('#seconds').value)
  const total = minutes * 60 + seconds
  const hint = $('#minuteHint')
  if ($('#seconds').validity?.badInput || !Number.isInteger(seconds) || seconds < 0 || seconds > 59) {
    hint.textContent = 'Секунды — целое число от 0 до 59.'
    return
  }
  if ($('#minutes').validity?.badInput || !Number.isInteger(minutes) || minutes < 0 || minutes > 59 || !Number.isSafeInteger(total)) {
    hint.textContent = 'Минуты — целое число от 0 до 59.'
    return
  }
  if (total < 60) {
    hint.textContent = 'Тебе требуется 1 минута'
    return
  }
  rememberedMinutes = minutes
  rememberedSeconds = seconds
  launch(total)
}
function launch(seconds) {
  limitSeconds = seconds
  if(botLevel){names=[profile?.identity?.nick || 'Ты','ИИ · '+botLevel];match()}
  else if (dual) askNames()
  else start()
}
$('#start').onclick = () => chooseTime(false)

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
$('#duo').onclick = () => chooseTime(true)
const colors = ['#0958bd', '#a22668']
const palette = [
  ['Красный','#e32737'], ['Оранжевый','#ff8614'], ['Жёлтый','#ffe01a'], ['Зелёный','#0da746'],
  ['Голубой','#36caff'], ['Синий','#0958bd'], ['Фиолетовый','#8235d5'], ['Розовый','#ff83bc'],
  ['Бирюзовый','#0ed5bd'], ['Салатовый','#a4ed36'], ['Малиновый','#a22668'], ['Золотой','#e7ab11'],
  ['Коричневый','#85401e'], ['Серый','#858b98'], ['Белый','#ffffff'], ['Чёрный','#101018']
]
function inkFor(hex) {
  const rgb = hex.slice(1).match(/../g).map(pair => {
    const n = parseInt(pair,16)/255
    return n <= .04045 ? n/12.92 : ((n+.055)/1.055)**2.4
  })
  return .2126*rgb[0]+.7152*rgb[1]+.0722*rgb[2] > .179 ? '#080d18' : '#ffffff'
}
function picker(i) {
  return '<span class="picker" id="picker'+i+'"><span class="swatches" role="group" aria-label="Цвет игрока '+(i+1)+'">'+
    palette.map(([title,hex])=>'<button type="button" data-color="'+hex+'" title="'+title+'" aria-label="'+title+'" style="background:'+hex+'"></button>').join('')+
    '</span><label class="custom">Свой цвет <input type="color" id="color'+i+'" value="'+colors[i]+'"></label></span>'
}
function setColor(i, hex) {
  if (!/^#[0-9a-f]{6}$/i.test(hex)) return
  colors[i] = hex
  const root = $('main').style
  root.setProperty('--player'+i,hex)
  root.setProperty('--ink'+i,inkFor(hex))
  $('#color'+i).value = hex
  $('#nick'+(i+1)).style.borderColor = hex
  for(const button of $('#picker'+i).querySelectorAll('button')) {
    button.setAttribute('aria-pressed',String(button.dataset.color === hex))
  }
}
function askNames() {
  dialog('info', 'На двоих', 'Введите имена или оставьте поля пустыми.<span class="names"><label>Слева · A / D<input id="nick1" placeholder="Игрок 1" maxlength="14" autocomplete="off"></label><label>Справа · ← / →<input id="nick2" placeholder="Игрок 2" maxlength="14" autocomplete="off"></label></span><span class="palettes">'+picker(0)+picker(1)+'</span>Побеждает тот, кто собрал больше монет.', ['Начать матч', () => enterNames()], ['Пропустить', () => enterNames(true)], home)
  for (const i of [0,1]) {
    setColor(i,colors[i])
    $('#picker'+i).onclick = e => {
      if(e.target.dataset.color) setColor(i,e.target.dataset.color)
    }
    $('#color'+i).oninput = e => setColor(i,e.target.value)
  }
  $('#actions').children[1].id = 'skip'
  if(profile?.identity)$('#nick1').value=profile.identity.nick
  if (!window.matchMedia?.('(any-pointer: coarse)').matches) $('#nick1').focus()
}

function safeName(i) {
  return names[i].replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;')
}

function results() {
  return players.map((player,i)=>'<span class="playerDot" style="background:'+colors[i]+'"></span> '+safeName(i)+' — '+player.score+' 🪙').join('<br>')
}

function pause() {
  if(room) {
    if (room.phase !== 'playing') return
    const stop=mode==='play'
    sendRoom({type:'pause',stop})
    if(room?.host)onlinePause(stop)
    return
  }
  if(mode === 'play')dialog('pause', 'Пауза', (dual ? results() : 'Собрано монет — ' + players[0].score) + '<br>' + (limitSeconds ? 'Осталось ' : 'Прошло ') + clockText(clockValue()), ['Продолжить', () => show('play')], home);
  else if(mode === 'pause')show('play')
}
$('#pause').title = 'Пауза (E)'; $('#pause').onclick = pause
window.onblur = () => {
  keys = {
  };
  if(mode === 'play' && !room)pause()
}
window.onkeydown = e => {
  if (['KeyA','KeyD','ArrowLeft','ArrowRight'].includes(e.code)) {
    const side = room ? Number(!room.host) : dual && !botLevel && e.code.startsWith('Arrow') ? 1 : 0
    if (!fingers[side]) targets[side] = null
  }
  if(e.target.tagName === 'INPUT') {
    if(e.key === 'Enter' && !e.isComposing && !e.repeat) {
      e.preventDefault();
      if(e.target.id === 'nick1')$('#nick2').focus();
      else if(e.target.id === 'minutes' || e.target.id === 'seconds') confirmMinutes()
      else if(e.target.id === 'nick2') enterNames()
    }
    if (e.key === 'KeyE') returnToMenu()
    return
  }
  if (e.code === 'KeyE' && !e.repeat && !e.ctrlKey && !e.altKey && !e.metaKey) pause();
  keys[e.code] = true;
  if(e.code.startsWith('Arrow'))e.preventDefault()
}
window.onkeyup = e => keys[e.code] = false
const lvl = () => 1 + Math.floor(time/15)

function hearts(n) {
  return n > 3 ? '♥ × ' + n : '♥'.repeat(n)
}

function hud() {
  const first = players[0]
  const seconds = clockValue()
  const display = 'Ур. ' + lvl() + '<br>' + (limitSeconds ? '↓ ' : '↑ ') + clockText(seconds)
  if ($('#level').innerHTML !== display) $('#level').innerHTML = display
  $('#level').style.backgroundColor = limitSeconds && seconds <= 10 ? '#a2213f' : ''
  $('#ice').hidden = dual || !first.freeze
  if (!dual) {
    $('#points').textContent = '🪙 ' + first.score
    $('#life').textContent = hearts(first.lives)
    $('#ice').textContent = '❄ ' + Math.ceil(first.freeze) + ' с'
    return
  }
  for (const player of players) {
    const node = player.side ? $('#life') : $('#points')
    const timer = player.freeze ? ' ❄' + Math.ceil(player.freeze) : ''
    const markup = '<b>' + safeName(player.side) + '</b>🪙 ' + player.score +
      '　<span class="hearts">' + hearts(player.lives) + '</span>' + timer
    if (node.innerHTML !== markup) node.innerHTML = markup
  }
}

function celebrate(o, k, n) {
  for(let i = 0; i < (k === 8 ? 52 : 18); i++) {
    let a = Math.random()*pi*2, r = 50 + Math.random()*150;
    fx.push( {
      x : o.x, y : 535, vx : r*Math.cos(a), vy : r*Math.sin(a)-110, t : .6, f : k === 8 ? "#ff4621" : k === 7 ? "#36ff9c" : k === 6 ? '#ff4279' : k === 2 ? '#ff5734' : k === 5 ? '#93ffff' : '#ffe632'
    })
  }
  fx.push( {
    x : o.x, y : 498, vx : 0, vy : -100, t : .8, msg : k === 8 ? "💥 −3 ♥" : k === 6 ? '+1 ♥' : k === 5 ? '❄ 5 с' : n > 0 ? '+' + n : '💥 −1 ♥'
  })
}

function finishRound(expired = false) {
  if(room) {
    room.phase='done'
    if(room.host)syncRoom(true)
  }
  const duration = 'В игре ' + clockText(Math.floor(elapsed)) + '<br>'
  const [first, second] = players
  if (dual) {
    const winner = first.score > second.score ? names[0] : names[1]
    const title = first.score === second.score ? 'Ничья!' : '🏆 ' + winner + '!'
    dialog('end', title, (expired ? 'Время вышло! 00:00<br>' : '') + duration + results() + '<br>Уровень ' + lvl(), room ? ['Реванш', requestRematch] : ['Играть заново', match], home)
  } else {
    saveSoloScore()
    dialog('end', expired ? 'Время вышло! 00:00' : 'Игра окончена', duration + 'Монеты — ' + players[0].score + '　•　Уровень ' + lvl() + '<br>🏆 Лучшие результаты' + table(), again, home)
  }
}

// Сначала учитываем все одновременные попадания, затем определяем победителя.
function update(dt) {
  time += dt
  tickFestival()
  const pace = 1 + 0.85 * time / (time + 65)
  for (const player of players) player.advance(dt, pace)
  items = items.filter(item => {
    const player = item.owner
    const previous = item.y
    item.y += dt * (177 + 3.2 * time) * item.speed * (festival && festival.id === "aurora" ? .75 : 1) * (player.freeze ? 0.45 : 1)
    const rim = item.k === 8 ? 510 : 545
    const crossesRim = previous < rim && item.y >= rim
    if (crossesRim && player.lives > 0 && Math.abs(item.x - player.x) < (item.k === 8 ? 74 : 53)) {
      player.collect(item)
      return false
    }
    return item.y < 710
  })
  if (players.some(player => player.lives === 0)) finishRound()
  for(let p of fx) {
    p.t -= dt;
    p.x += p.vx*dt;
    p.y += p.vy*dt;
    if(!p.msg)p.vy += 440*dt
  }
  fx = fx.filter(p => p.t > 0);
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
// Высота поля меняется вместе с окном. Физика одинакова на всех устройствах.
let fieldHeight = 625
function resizeBoard() {
  const canvas = $('canvas')
  const w = canvas.clientWidth, h = canvas.clientHeight
  if (!w || !h) return
  fieldHeight = 1000 * h / w
  const scale = Math.min(2, w * (window.devicePixelRatio || 1) / 1000)
  canvas.width = Math.round(1000 * scale)
  canvas.height = Math.round(fieldHeight * scale)
  c.setTransform(canvas.width / 1000, 0, 0, canvas.height / fieldHeight, 0, 0)
}
if (window.ResizeObserver) new ResizeObserver(resizeBoard).observe($('canvas'))
window.onresize = resizeBoard
resizeBoard()
function background(t, theme) {
  const extra = fieldHeight - 625
  c.save()
  if (extra > 0) {
    c.fillStyle = grad(0,extra+1,theme ? theme.ink : '#083ab0',theme ? theme.sky[0] : '#1477ee')
    c.fillRect(0,0,1000,extra+1)
    for (let i=0;i<12;i++) {
      const x = (i*397+t*9)%1400-200, y = extra*(i+.5)/12
      at(x,y,.6+i%3*.3,()=>{
        oval(0,0,108,19,'#ffffff37')
        oval(10,-17,51,36,'#ffffff30')
        oval(-41,-11,34,24,'#ffffff24')
      })
    }
    c.translate(0,extra)
  } else c.scale(1,fieldHeight/625)
  sky(t,theme)
  if(theme)festivalArt(time)
  c.restore()
}

function drawScene(t,theme) {
  background(t,theme)
  const tall = fieldHeight > 760
  const menu = mode==='menu'||mode==='info'
  if(menu) {
    if(!tall) {
      c.save()
      c.translate(500,0)
      c.scale(fieldHeight/625,fieldHeight/625)
      c.translate(-500,0)
      intro(t)
      c.restore()
      return
    }
    c.save()
    c.translate(0,fieldHeight*.08)
    c.beginPath();c.rect(0,0,1000,275);c.clip()
    intro(t)
    c.restore()
    at(500,fieldHeight-135,1.8,()=>{
      basket(0,0,false)
      for(let i=-2;i<=2;i++)at(i*15,-27+Math.abs(i)*4,.54,()=>sprite(0),i*.25)
      path('M-50 -14 Q0 8 50 -14','transparent','#ffc341',5)
    })
    return
  }
  const magnify = tall ? (dual ? 1.34 : 1.62) : 1
  const bottom = fieldHeight - (tall?96:59)
  const top = tall ? 138 : 0
  const screenY = y => top + (bottom-top)*y/566
  for(const p of players) {
    if(p.freeze) {
      c.fillStyle='#90eeff55'
      c.fillRect(p.side*500,0,dual?500:1000,fieldHeight)
    }
  }
  if(dual) {
    c.fillStyle='#ffffffaa'
    c.fillRect(498,top||77,4,fieldHeight)
  }
  for(const o of items)at(o.x,screenY(o.y),magnify,()=>sprite(o.k),.19*Math.sin(time*4+o.x))
  players.forEach((player,i)=>{
    const pos=player.x, color=colors[i]
    const size = magnify
    at(pos,bottom,size,()=>{
      loadedBasket(0,i)
      if(dual){
        oval(0,7,17,15,color,'white',2)
        label(String(i+1),0,14,20,inkFor(color),color,1)
      }
    })
    if(dual && !tall)label(botLevel?(i?names[1]:'A D  •  ← →'):room?names[i]:i?'2  •  ← →':'1  •  A D',pos,fieldHeight-8,18,inkFor(color),color,6)
  })
  if(theme)at(500,tall?top:0,tall?1.55:1,()=>{c.translate(-500,tall?-70:0);festivalBanner()})
  for(const p of fx)at(p.x,screenY(p.y),magnify,()=>{
    c.globalAlpha=Math.min(1,p.t*3)
    if(p.msg)label(p.msg,0,0,31,p.msg.includes('♥')?'#ffb6ca':'white')
    else star(4,12*p.t,3,p.f,'white',1)
  },p.msg?0:p.t*7)
}

let last = performance.now()

function frame(now) {
  const delta = Math.max(0, (now - last) / 1000)
  let dt = Math.min(.08, delta)
  const spectator = room && !room.host
  if (!spectator && mode === 'play') {
    elapsed += delta
    if (limitSeconds && elapsed >= limitSeconds) {
      elapsed = limitSeconds
      finishRound(true)
    }
  }
  last = now
  if(!spectator && mode === 'play')while(dt > 0 && mode === 'play') {
    let d = Math.min(dt, .012);
    update(d);
    dt -= d
  }
  networkFrame(now,delta)
  if (mode === "play") hud()
  let t = now/1000;
  const theme = mode === "menu" || mode === "info" ? null : festival
  drawScene(t,theme)
  requestAnimationFrame(frame)
}
requestAnimationFrame(frame)

// Сетевая партия. Только ведущий рассчитывает физику, предметы и очки.
let room = null
function leaveRoom() {
  const r = room
  room = null
  if (!r) return
  clearTimeout(r.timeout)
  clearInterval(r.pulse)
  clearChallenge(r)
  r.link?.close()
  r.peer?.destroy()
  if(r.original) {
    names = r.original.names
    colors.splice(0,2,...r.original.colors)
    paintPlayers()
  }
}
function paintPlayers() {
  colors.forEach((hex,i)=>{
    $('main').style.setProperty('--player'+i,hex)
    $('main').style.setProperty('--ink'+i,inkFor(hex))
  })
}
const nickBadge=document.createElement('span')
nickBadge.id='menuNick'
accountButton.after(nickBadge)
accountStyle.textContent+=`
#menuNick {display:none;position:absolute;top:2cqw;left:calc(2cqw + clamp(44px,5.5cqw,74px) + .45em);height:clamp(44px,5.5cqw,74px);align-items:center;color:white;font:bold clamp(13px,1.65cqw,23px) Arial;text-shadow:0 2px 3px #063065;pointer-events:none;max-width:27%;white-space:nowrap;overflow:hidden}
#account.googleAvatar:not([hidden]) + #menuNick:not(:empty){display:flex}
#menuNick b{background:#073b79df;padding:.4em .65em;border-radius:1em;overflow:hidden;text-overflow:ellipsis}
#modal article:has(.guide){max-height:86dvh;overflow-y:auto}
#joinCode{margin:1em auto .6em;text-align:center;box-sizing:border-box}
#joinStatus{display:block;color:#ffe984;font-size:.9em}
#duoGuide{max-width:32em;display:block;text-align:left;line-height:1.35}
#duoGuide b{color:#ffdf5f}
@media (orientation:portrait) and (max-width:1100px){#menuNick{top:max(3vw,env(safe-area-inset-top));left:calc(3vw + 50px);max-width:38vw;height:44px}}`
let stopInbox,stopClock,clockOffset=0,incoming=[],promptToken='',promptTimer,friendIntent=false
const serverTime=()=>Date.now()+clockOffset
function clearInbox(){
  stopInbox?.();stopClock?.();stopInbox=stopClock=null
  incoming=[];clearTimeout(promptTimer);promptToken='';nickBadge.replaceChildren()
}
function listenForFriends(p){
  clearInbox()
  const nick=p.identity.nick
  const badge=document.createElement('b');badge.textContent='@'+nick;nickBadge.append(badge)
  const {d,db}=cloudAPI
  stopClock=d.onValue(d.ref(db,'.info/serverTimeOffset'),s=>{clockOffset=Number(s.val())||0})
  stopInbox=d.onValue(d.ref(db,'challenges/'+nick.toLowerCase()),snapshot=>{
    if(!identityActive(p))return
    incoming=[]
    snapshot.forEach(child=>{
      const v=child.val()
      if(v.at+90000>serverTime())incoming.push({...v,ref:child.ref})
    })
    if(promptToken&&!incoming.some(v=>v.token===promptToken))closePrompt()
    else checkInbox()
  },()=>cloudMessage('Приглашения недоступны. Обнови профиль.'))
}
function closePrompt(){
  clearTimeout(promptTimer);promptToken=''
  if(mode==='info' && $('#inviteSender'))show('menu')
}
function checkInbox(){
  if((mode!=='menu' && !(mode==='info' && $('#joinCode')))||room||promptToken||!profile?.identity)return
  const item=incoming.find(v=>v.at+90000>serverTime())
  if(!item)return
  promptToken=item.token
  const reply=yes=>{
    if(promptToken!==item.token)return
    clearTimeout(promptTimer);promptToken=''
    incoming=incoming.filter(v=>v.token!==item.token)
    if(yes&&item.at+90000>serverTime())connectRoom(item.token,item.nick)
    else {cloudAPI.d.remove(item.ref).catch(()=>{});show('menu')}
  }
  dialog('info','Приглашение','<b id="inviteSender"></b> зовёт тебя играть!<br>Хочешь сыграть вместе?<br>Твоя корзина справа.', ['Принять',()=>reply(true)],['Отклонить',()=>reply(false)])
  $('#inviteSender').textContent='@'+item.nick
  promptTimer=setTimeout(closePrompt,Math.max(0,item.at+90000-serverTime()))
}
function onlineMenu(){
  if(!profile?.google){
    dialog('info','Играть с друзьями','Для приглашений по никнейму оба игрока должны войти через Google и выбрать ник.', ['Войти через Google',()=>{friendIntent=true;googleMenu()}],['Как играть вдвоём',duoGuide],home)
    return
  }
  if(!profile.identity){friendIntent=true;readIdentity(profile,true);return}
  friendIntent=false
  if(incoming.some(v=>v.at+90000>serverTime()) && mode==='menu'){checkInbox();return}
  dialog('info','Играть с друзьями','Твой ник — <b id="myNick"></b><br>Введи ник друга. Пусть он откроет главное меню.<input id="joinCode" class="roomField" maxlength="17" placeholder="@Никнейм" aria-label="Никнейм друга" autocomplete="off"><span id="joinStatus" role="status"></span>', ['Пригласить',invite],['Как играть вдвоём',duoGuide],home)
  const input=$('#joinCode'),me=profile.identity.nick
  $('#myNick').textContent='@'+me
  input.onkeydown=e=>{if(e.key==='Enter'&&!e.repeat&&!e.isComposing){e.stopPropagation();invite()}}
  function invite(){
    const nick=input.value.trim().replace(/^@/,'').normalize('NFC')
    const note=$('#joinStatus')
    if(!/^[а-яА-ЯёЁa-zA-Z0-9_]{2,16}$/.test(nick)){note.textContent='Введите ник из 2–16 букв, цифр или знаков _.';return}
    if(nick.toLowerCase()===me.toLowerCase()){note.textContent='Это твой ник. Укажи ник друга.';return}
    connectRoom('',nick)
  }
}
function clearChallenge(r){
  r.stopReply?.();r.stopReply=null
  if(r.sent){r.sent=false;cloudAPI.d.remove(r.challenge).catch(()=>{})}
}
async function showInvite(r){
  const {d,db}=cloudAPI
  const nick=profile.identity.nick
  const ref=r.challenge=d.ref(db,'challenges/'+r.other.toLowerCase()+'/'+nick.toLowerCase())
  dialog('info','Приглашение','<span id="waitingNick">Отправляем приглашение…</span>', ['Отменить',returnToMenu])
  r.timeout=setTimeout(()=>failRoom(r,'Не удалось отправить приглашение. Проверь интернет.'),15000)
  try{
    await d.set(ref,{nick,token:r.number,at:d.serverTimestamp()})
    if(room!==r){d.remove(ref).catch(()=>{});return}
    if(r.phase!=='waiting'){d.remove(ref).catch(()=>{});return}
    r.sent=true
    clearTimeout(r.timeout)
    $('#waitingNick').textContent='Ждём ответа от @'+r.other+'. Приглашение действует 90 секунд.'
    r.stopReply=d.onValue(ref,s=>{
      if(room===r && r.phase==='waiting'&&!s.exists()){
        r.sent=false;leaveRoom();dialog('info','Приглашение отклонено','Друг не принял приглашение.', ['Позвать другого',onlineMenu],home)
      }
    })
    r.timeout=setTimeout(()=>failRoom(r,'Время ожидания истекло. Попробуй ещё раз.'),90000)
  }catch{failRoom(r,'Проверь ник друга. Возможно, приглашение уже отправлено.')}
}
function duoGuide(){
  dialog('info','Как играть вдвоём','<span id="duoGuide"><b>За одним компьютером</b><br>Выберите «На двоих». Слева — A и D, справа — ← и →. На телефоне ведите пальцами по своим половинам.<br><br><b>На разных устройствах</b><br>Войдите через Google. Нажми «Играть с друзьями», введи ник друга и нажми «Пригласить». Другу нужно принять вызов в главном меню. Ты слева, друг справа. Каждый может пользоваться стрелками, A и D или касанием.<br><br><b>Победа</b> — у кого больше монет, когда закончатся жизни у одного игрока или истечёт таймер. Пауза — E.</span>', ['Назад',helpMenu],home)
}
function helpMenu(){dialog('info','Как играть','Лови сокровища и избегай бомб.<br>Управление — A и D, стрелки или касание.',['Как играть вдвоём',duoGuide],['Предметы и редкость',()=>dialog('info','Предметы',guide(),['Назад',helpMenu],home)],home)}
function failRoom(r,message) {
  if(!r || room!==r) return
  const finished = mode==='end'
  leaveRoom()
  if(finished) {
    $('#actions').firstElementChild.remove()
    return
  }
  dialog('info','Игра с друзьями',message,['Попробовать снова',onlineMenu],home)
}
function loadNetwork() {
  if (window.Peer) return Promise.resolve()
  return new Promise((resolve,reject)=>{
    const tag=document.createElement('script')
    tag.src='https://cdn.jsdelivr.net/npm/peerjs@1.5.5/dist/peerjs.min.js'
    tag.onload=()=>window.Peer ? resolve() : reject()
    tag.onerror=reject
    document.head.appendChild(tag)
  })
}
async function connectRoom(code,other) {
  botLevel=0
  leaveRoom()
  unlock()
  const r=room={other,host:!code,id:code,phase:'loading',dir:0,lastSend:0,original:{names,colors:colors.slice()}}
  dialog('info',code?'Подключаемся':'Приглашаем друга','Соединяемся через интернет…',home)
  const unavailable='Комната недоступна. Проверь интернет и попроси друга оставить игру открытой.'
  r.timeout=setTimeout(()=>failRoom(r,unavailable),25000)
  try {
    await loadNetwork()
    if(room!==r)return
    r.number=code || Array.from(crypto.getRandomValues(new Uint8Array(16)),n=>n.toString(16).padStart(2,'0')).join('')
    r.id='coins-pair-'+r.number
    const peer=r.peer=r.host ? new window.Peer(r.id,{secure:true,debug:0}) : new window.Peer({secure:true,debug:0})
    peer.on('error',()=>{if(!r.link?.open)failRoom(r,unavailable)})
    peer.on('disconnected',()=>{if(!r.link?.open)failRoom(r,unavailable)})
    peer.on('connection',link=>{
      if(room!==r||!r.host||r.link||link.label!=='coins-v1'){link.close();return}
      bindLink(r,link)
    })
    peer.on('open',()=>{
      if(room!==r)return
      if(r.host){
        clearTimeout(r.timeout)
        r.phase='waiting'
        showInvite(r)
      } else bindLink(r,peer.connect(r.id,{label:'coins-v1',reliable:true,serialization:'json'}))
    })
  } catch {failRoom(r,'Не удалось подключить PeerJS. Проверь доступ к интернету и открой игру в современном браузере.')}
}
function sendRoom(msg) {
  const r=room
  if(!r?.link?.open)return
  try {r.link.send(msg)} catch {failRoom(r,'Друг отключился от игры.')}
}
function bindLink(r,link) {
  r.link=link
  const lost=()=>failRoom(r,'Соединение с другом потеряно. Отправьте новое приглашение.')
  link.on('error',lost)
  link.on('close',lost)
  link.on('open',()=>{
    if(room!==r)return
    clearTimeout(r.timeout)
    r.lastSeen=Date.now()
    r.pulse=setInterval(()=>{
      if(room!==r)return
      if(Date.now()-r.lastSeen>30000)lost()
      else sendRoom({type:'ping'})
    },3000)
    r.phase='ready'
    clearChallenge(r)
    if(!r.host)sendRoom({type:'accepted'})
  })
  link.on('data',data=>{
    if(room!==r || !data || typeof data.type!=='string')return
    r.lastSeen=Date.now()
    receiveRoom(r,data)
  })
}
function onlineStart(r) {
  r.phase='playing'
  r.dir=0
  r.lastSend=0
  r.ready=false
  r.otherReady=false
  limitSeconds=0
  const self=profile?.identity?.nick||'Ты'
  names=r.host?[self,r.other]:[r.other,self]
  colors.splice(0,2,'#0958bd','#a22668')
  paintPlayers()
  match()
}
function hostStart() {
  if(!room?.host)return
  onlineStart(room)
  sendRoom({type:'start'})
  syncRoom()
}
function syncRoom(end=false) {
  sendRoom({type:end?'end':'state', time,elapsed,nextFestival,theme:festivals.indexOf(festival),
    players:players.map(p=>[p.x,p.score,p.lives,p.freeze,p.loot.slice()]),
    items:items.map(o=>[o.k,Math.round(o.x),Math.round(o.y)])})
}
function applyState(m) {
  if(!Array.isArray(m.players)||m.players.length!==2||!Array.isArray(m.items)||m.items.length>150)return false
  if(![m.time,m.elapsed,m.nextFestival,m.theme].every(Number.isFinite))return false
  const kind=k=>Number.isInteger(k)&&k>=0&&k<=8
  if(!m.players.every(a=>Array.isArray(a)&&a.length===5&&a.slice(0,4).every(Number.isFinite)&&Number.isSafeInteger(a[2])&&a[2]>=0&&Array.isArray(a[4])&&a[4].length<=15&&a[4].every(kind)))return false
  if(!m.items.every(a=>Array.isArray(a)&&a.length===3&&kind(a[0])&&a.every(Number.isFinite)))return false
  time=m.time; elapsed=m.elapsed; nextFestival=m.nextFestival; festival=festivals[m.theme]||null
  m.players.forEach(([x,score,lives,freeze,loot],i)=>Object.assign(players[i],{x,score:Math.max(0,score),lives,freeze,loot}))
  items=m.items.map(([k,x,y])=>({k,x,y}))
  return true
}
function onlinePause(stopped) {
  room.dir=0
  if(stopped)dialog('pause','Пауза',results(),['Продолжить',pause],home)
  else show('play')
}
function requestRematch() {
  if(!room)return returnToMenu()
  room.ready=true
  sendRoom({type:'again'})
  if(room.otherReady && room.host)return hostStart()
  $('#actions').firstElementChild.textContent='Ждём друга…'
  $('#actions').firstElementChild.disabled=true
}
function receiveRoom(r,m) {
  if(m.type==='accepted' && r.host && r.phase==='ready')return hostStart()
  if(m.type==='start'&&!r.host&&(r.phase==='ready'||(r.phase==='done'&&r.ready)))return onlineStart(r)
  if(m.type==='again'&&r.phase==='done'){
    r.otherReady=true
    if(r.host&&r.ready)hostStart()
    return
  }
  if(r.phase!=='playing')return
  if(m.type==='pause'&&typeof m.stop==='boolean'){
    if(r.host)sendRoom(m)
    if((mode==='pause')!==m.stop)onlinePause(m.stop)
    return
  }
  if(r.host){
    if(m.type==='move'&&mode==='play'&&[-1,0,1].includes(m.dir)){
      r.dir=m.dir
      targets[1]=Number.isFinite(m.x)?Math.max(552,Math.min(948,m.x)):null
    }
    return
  }
  if(m.type==='catch'&&Number.isInteger(m.k)&&m.k>=0&&m.k<=8&&Number.isFinite(m.x)){
    beep(m.k);celebrate({x:m.x},m.k,Number.isSafeInteger(m.points)?m.points:0)
  }
  if((m.type==='state'||m.type==='end')&&applyState(m)&&m.type==='end')finishRound()
}
function localDir() {
  return Number(!!(keys.KeyD||keys.ArrowRight))-Number(!!(keys.KeyA||keys.ArrowLeft))
}
function networkFrame(now,delta) {
  if(!room||room.phase!=='playing'||mode!=='play')return
  if(!room.host){
    for(const p of fx){p.t-=delta;p.x+=p.vx*delta;p.y+=p.vy*delta;if(!p.msg)p.vy+=440*delta}
    fx=fx.filter(p=>p.t>0)
  }
  if(now-room.lastSend<32)return
  room.lastSend=now
  if(room.host)syncRoom()
  else sendRoom({type:'move',dir:localDir(),x:targets[1]})
}
$('#friends').onclick=onlineMenu
window.onpagehide=leaveRoom
const fullscreenBtn = document.createElement("button");

fullscreenBtn.innerHTML = "⛶";
fullscreenBtn.title = "Полный экран";
fullscreenBtn.style.fontSize = "28px";
fullscreenBtn.style.cursor = "pointer";

document.querySelector("nav").appendChild(fullscreenBtn);

async function toggleFullscreen() {
    if (!document.fullscreenElement) {
        await document.querySelector("main").requestFullscreen();
    } else {
        await document.exitFullscreen();
    }
}

fullscreenBtn.onclick = toggleFullscreen;

document.addEventListener("fullscreenchange", () => {
    const game = document.querySelector("main");

    if (document.fullscreenElement) {
        fullscreenBtn.innerHTML = "✕";
        game.style.width = "100vw";
        game.style.height = "100vh";
        game.style.borderRadius = "0";
    } else {
        fullscreenBtn.innerHTML = "⛶";
        game.style.width = "";
        game.style.height = "";
        game.style.borderRadius = "";
    }
});

document.addEventListener("keydown", (event) => {
    if (event.code === "KeyF" &&
        event.target.tagName !== "INPUT" &&
        !event.repeat) {
        toggleFullscreen();
    }
});
if(location.protocol==='https:')prepareCoins()

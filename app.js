(()=>{
'use strict';
const $=id=>document.getElementById(id),key='psr-save-v2',today=()=>new Date().toLocaleDateString('en-CA');

const pets=[
  {name:'Sproutling',emoji:'🌱',desc:'A tiny companion ready to grow with you.'},
  {name:'Thornpaw',emoji:'🦊',desc:'A clever forest guardian.'},
  {name:'Bloomfang',emoji:'🐉',desc:'A powerful protector.'},
  {name:'Verdant Titan',emoji:'🐲',desc:'An ancient guardian of the wild.'},
  {name:'Embercub',emoji:'🐯',desc:'A brand-new companion born after rebirth.'}
];
const thresholds=[1,5,20,50];

const missions=[
  ['Warm-up','Do a few minutes of easy movement.',10],
  ['Training Session','Complete today’s scheduled session.',30],
  ['Hydration Hero','Drink water throughout the day.',10],
  ['Recovery Champion','Protect your sleep and rest.',15]
];

const sessions=[
  {title:'Day 1 · Upper Body',focus:'Chest, shoulders & arms',type:'training',exercises:[
    'Push-ups — 2–3 sets of quality reps (stop 1–2 before failure)',
    'Dumbbell floor press — 2–3 × 8–12',
    'Shoulder press — 2 × 8–12',
    'Dumbbell curls — 2 × 8–12'
  ]},
  {title:'Day 2 · Lower Body',focus:'Legs, glutes & balance',type:'training',exercises:[
    'Bodyweight squats — 2–3 × 10–15 (controlled tempo)',
    'Glute bridges — 2–3 × 10–15',
    'Calf raises — 2 × 12–15',
    'Single-leg balance — 30–60s each side'
  ]},
  {title:'Day 3 · Core & Stability',focus:'Core control & posture',type:'training',exercises:[
    'Dead bugs — 2 × 6–8 each side (slow and controlled)',
    'Plank — 2 holds (build time gradually)',
    'Bird-dog — 2 × 6 each side',
    'Easy mobility — 2–3 minutes'
  ]},
  {title:'Day 4 · Upper Body (Pull)',focus:'Back & arms',type:'training',exercises:[
    'Dumbbell rows — 2–3 × 8–12 each side',
    'Push-ups or elevated push-ups — 2 quality sets',
    'Dumbbell curls — 2 × 8–12',
    'Reverse fly — 2 × 10–12'
  ]},
  {title:'Day 5 · Full Body',focus:'Whole-body strength',type:'training',exercises:[
    'Bodyweight squats — 2–3 × 10–15',
    'Dumbbell rows — 2 × 8–12',
    'Push-ups — 2 sets of quality reps',
    'Glute bridges — 2 × 10–15'
  ]},
  {title:'Day 6 · Recovery',focus:'Rest and recharge',type:'recovery',exercises:[
    'Optional gentle stretching or mobility',
    'Easy walk if you feel good',
    'Focus on sleep and nutrition',
    'No hard training required'
  ]},
  {title:'Day 7 · Recovery',focus:'Rest and recharge',type:'recovery',exercises:[
    'Optional light movement',
    'Prioritize deep sleep',
    'Reflect on the week',
    'No hard training required'
  ]}
];

const items=[
  {id:'badge_starter',name:'First Steps',type:'badge',icon:'🔰',rarity:'Common',desc:'Your first badge.',starter:true},
  {id:'face_smile',name:'Lucky Star',type:'emoji',icon:'🌟',rarity:'Common',desc:'Your default profile emoji.',starter:true},
  {id:'face_cool',name:'Dragon Spirit',type:'emoji',icon:'🐉',rarity:'Rare',desc:'A bold dragon emoji.'},
  {id:'face_happy',name:'Fox Spirit',type:'emoji',icon:'🦊',rarity:'Rare',desc:'A clever fox emoji.'},
  {id:'face_nerd',name:'Robot Buddy',type:'emoji',icon:'🤖',rarity:'Epic',desc:'A futuristic robot emoji.'},
  {id:'face_calm',name:'Moonlight',type:'emoji',icon:'🌙',rarity:'Epic',desc:'A calm moon emoji.'},
  {id:'aura_none',name:'No Aura',type:'aura',icon:'◌',rarity:'Common',desc:'A calm look.',starter:true},
  {id:'frame_blue',name:'Blue Frame',type:'frame',icon:'🟦',rarity:'Common',desc:'A blue profile border.',starter:true},
  {id:'title_rookie',name:'Rookie',type:'title',icon:'🏷️',rarity:'Common',desc:'Your journey starts here.',starter:true},
  {id:'badge_weekly',name:'Weekly Champion',type:'badge',icon:'📅',rarity:'Rare',desc:'Complete a weekly challenge.'},
  {id:'aura_spark',name:'Electric Spark',type:'aura',icon:'⚡',rarity:'Rare',desc:'A bright electric aura.'},
  {id:'frame_steel',name:'Steel Frame',type:'frame',icon:'🛡️',rarity:'Rare',desc:'A steel-blue profile frame.'},
  {id:'title_dedicated',name:'Dedicated',type:'title',icon:'💠',rarity:'Rare',desc:'For showing up consistently.'},
  {id:'badge_25',name:'Quarter Century',type:'badge',icon:'🏅',rarity:'Epic',desc:'Complete 25 workouts.'},
  {id:'aura_ice',name:'Arctic Halo',type:'aura',icon:'❄️',rarity:'Epic',desc:'A cool icy aura.'},
  {id:'frame_neon',name:'Neon Circuit',type:'frame',icon:'💙',rarity:'Epic',desc:'A glowing neon profile frame.'},
  {id:'title_elite',name:'Elite',type:'title',icon:'⭐',rarity:'Epic',desc:'Earned through difficult challenges.'},
  {id:'badge_100',name:'Century Club',type:'badge',icon:'💯',rarity:'Legendary',desc:'Reach level 100.'},
  {id:'aura_legend',name:'Nova Aura',type:'aura',icon:'🌌',rarity:'Legendary',desc:'A brilliant cosmic aura.'},
  {id:'frame_gold',name:'Golden Legacy',type:'frame',icon:'👑',rarity:'Legendary',desc:'A golden profile frame.'},
  {id:'title_completionist',name:'The Completionist',type:'title',icon:'🏆',rarity:'Mythic',desc:'Complete every accolade.'},
  {id:'badge_rebirth',name:'Reborn',type:'badge',icon:'♻️',rarity:'Legendary',desc:'Complete your first Rebirth.'},
  {id:'badge_streak7',name:'Week Warrior',type:'badge',icon:'🔥',rarity:'Rare',desc:'Maintain a 7-day streak.'},
  {id:'badge_streak30',name:'Monthly Flame',type:'badge',icon:'🌟',rarity:'Epic',desc:'Maintain a 30-day streak.'},
  {id:'title_consistent',name:'Consistent',type:'title',icon:'📈',rarity:'Rare',desc:'Built through daily showing up.'}
];

const itemById=id=>items.find(x=>x.id===id);

const fresh=()=>({
  xp:0,level:1,
  strengthLevel:1,strengthXP:0,strengthTotalXP:0,
  rebirths:0,petIndex:0,legacy:[],
  history:[],achievements:[],
  totalQuests:0,totalWorkouts:0,
  daily:{date:today(),done:[]},
  lastSessionDate:'',scheduleStart:today(),
  lastEffort:'',sessionLog:[],
  crates:[],claimedMilestones:[],
  streak:0,bestStreak:0,lastCheckin:'',
  weekly:{week:'',done:0,claimed:false,trainingDays:0},
  owned:items.filter(x=>x.starter).map(x=>x.id),
  equipped:{badge:'badge_starter',face:'face_smile',aura:'aura_none',frame:'frame_blue',title:'title_rookie'},
  shards:0,accoladeDone:[],accoladeScore:0,weeklyClaims:0,
  seenOnboarding:false
});

let s;
try{s=JSON.parse(localStorage.getItem(key))||fresh()}catch(e){s=fresh()}
const d=fresh();
Object.keys(d).forEach(k=>{if(s[k]===undefined)s[k]=d[k]});

// Clean migration
delete s.avatar;delete s.sessionDone;
s.strengthLevel=Math.max(1,Number(s.strengthLevel)||1);
s.strengthXP=Math.max(0,Number(s.strengthXP)||0);
s.strengthTotalXP=Math.max(0,Number(s.strengthTotalXP)||0);
if(!s.strengthMigrated){
  if(s.strengthTotalXP===0&&(s.totalWorkouts||0)>0){
    let prior=(Number(s.totalWorkouts)||0)*40;
    s.strengthTotalXP=prior;
    let lvl=1;
    while(prior>=100+(lvl-1)*10){prior-=100+(lvl-1)*10;lvl++}
    s.strengthLevel=lvl;s.strengthXP=prior;
  }
  s.strengthMigrated=true;
}
if(!/^\d{4}-\d{2}-\d{2}$/.test(s.scheduleStart||''))s.scheduleStart=today();
if(typeof s.lastSessionDate!=='string')s.lastSessionDate='';
s.bestStreak=s.bestStreak||0;
s.sessionLog=Array.isArray(s.sessionLog)?s.sessionLog:[];
s.owned=Array.isArray(s.owned)?s.owned:d.owned;
s.equipped=s.equipped||d.equipped;
s.accoladeDone=Array.isArray(s.accoladeDone)?s.accoladeDone:[];
s.crates=Array.isArray(s.crates)?s.crates:[];
s.claimedMilestones=Array.isArray(s.claimedMilestones)?s.claimedMilestones:[];
Object.keys(d.equipped).forEach(k=>{if(!s.equipped[k])s.equipped[k]=d.equipped[k]});
if(!s.owned.includes('face_smile'))s.owned.push('face_smile');
items.filter(x=>x.starter).forEach(x=>{if(!s.owned.includes(x.id))s.owned.push(x.id)});

let sound=true,activeAccolade='All',activeCollection='All';

function persist(){localStorage.setItem(key,JSON.stringify(s));render()}
function toast(msg,ms=2800){
  const t=$('toast');
  t.textContent=msg;
  t.classList.add('show');
  clearTimeout(t._timer);
  t._timer=setTimeout(()=>t.classList.remove('show'),ms);
}
function chime(rare=false){
  if(!sound)return;
  try{
    const ctx=new(window.AudioContext||window.webkitAudioContext)();
    const notes=rare?[523,659,784,1047,1319]:[660,880,1047];
    notes.forEach((f,i)=>{
      const o=ctx.createOscillator(),g=ctx.createGain();
      o.type='sine';o.frequency.value=f;
      g.gain.setValueAtTime(0.0001,ctx.currentTime+i*0.12);
      g.gain.exponentialRampToValueAtTime(0.11,ctx.currentTime+i*0.12+0.03);
      g.gain.exponentialRampToValueAtTime(0.0001,ctx.currentTime+i*0.12+0.28);
      o.connect(g);g.connect(ctx.destination);
      o.start(ctx.currentTime+i*0.12);o.stop(ctx.currentTime+i*0.12+0.3);
    });
    setTimeout(()=>ctx.close(),1600);
  }catch(e){}
}
function unlock(id,name,desc){
  if(s.achievements.some(a=>a.id===id))return;
  s.achievements.push({id,name,desc});
  chime(true);
  toast('🏆 Achievement: '+name);
}
function own(id,source='Reward'){
  if(!itemById(id))return false;
  if(s.owned.includes(id)){s.shards=(s.shards||0)+25;toast('Duplicate → +25 shards');return false}
  s.owned.push(id);
  s.history.unshift({date:today(),text:source+' unlocked: '+itemById(id).name});
  return true;
}
function award(n){
  const before=s.level;
  s.xp+=n;
  s.level=Math.min(100,Math.floor(s.xp/100)+1);
  if(s.level>before){
    chime();
    unlock('level-'+s.level,'Level '+s.level,'Reached level '+s.level);
    for(let m=10;m<=100;m+=10){
      if(s.level>=m&&!s.claimedMilestones.includes(m)){
        s.claimedMilestones.push(m);
        s.crates.push({id:'milestone-'+m,name:'Milestone Crate',level:m,opened:false});
      }
    }
  }
}
function strengthReq(level){return 100+(level-1)*10}
function awardStrengthXP(n){
  s.strengthXP+=n;
  s.strengthTotalXP+=n;
  let gained=0;
  while(s.strengthXP>=strengthReq(s.strengthLevel)){
    s.strengthXP-=strengthReq(s.strengthLevel);
    s.strengthLevel++;
    gained++;
  }
  if(gained){chime(gained>=2);toast('💪 Strength Level '+s.strengthLevel+'!')}
}
function stage(){let n=0;thresholds.forEach((v,i)=>{if(s.level>=v)n=i});return n}
function rankName(l){
  if(l>=100)return'Rebirth Ready';if(l>=91)return'Mythic';if(l>=81)return'Legend';
  if(l>=71)return'Grandmaster';if(l>=61)return'Master';if(l>=51)return'Champion';
  if(l>=41)return'Veteran';if(l>=31)return'Elite';if(l>=21)return'Warrior';
  if(l>=11)return'Apprentice';return'Rookie';
}
function currentWeek(){
  const d=new Date(),one=new Date(d.getFullYear(),0,1);
  return d.getFullYear()+'-'+Math.ceil((((d-one)/86400000)+one.getDay()+1)/7);
}
function syncWeek(){
  const w=currentWeek();
  if(!s.weekly||s.weekly.week!==w)s.weekly={week:w,done:0,claimed:false,trainingDays:0};
}
function scheduleDayIndex(){
  const dayNum=d=>{const [y,m,day]=d.split('-').map(Number);return Math.floor(Date.UTC(y,m-1,day)/86400000)};
  return Math.max(0,dayNum(today())-dayNum(s.scheduleStart))%7;
}
function bumpStreak(){
  if(s.lastCheckin!==today()){
    s.streak=(s.streak||0)+1;
    if(s.streak>s.bestStreak)s.bestStreak=s.streak;
    s.lastCheckin=today();
  }
}
function companionLine(isTraining,effort){
  if(!isTraining)return ['Recovery accepted. Your companion is resting too.','Rest is training for tomorrow.','Your companion looks peaceful.'][Math.floor(Math.random()*3)];
  if(effort==='Hard')return ['Your companion is impressed by the intensity!','That was real work. Your companion felt it.','Strong session. Your companion is proud.'];
  if(effort==='Easy')return ['Solid showing up. Your companion is glad you came.','Easy days still build the habit.','Your companion nods in approval.'];
  return ['Your companion feels stronger with you.','Good work today. Keep going.','Another step forward together.'];
}

// ---------- DRAW FUNCTIONS ----------
function drawQuests(){
  if(s.daily.date!==today())s.daily={date:today(),done:[]};
  $('date').textContent=today();
  $('questlist').innerHTML=missions.map((m,i)=>`
    <div class="quest">
      <div class="questinfo"><b>${m[0]}</b><p>${m[1]} · +${m[2]} XP</p></div>
      <button class="btn ${s.daily.done.includes(i)?'':'primary'}" data-q="${i}" ${s.daily.done.includes(i)?'disabled':''}>
        ${s.daily.done.includes(i)?'✓ Done':'Claim'}
      </button>
    </div>`).join('');
  document.querySelectorAll('[data-q]').forEach(btn=>{
    btn.onclick=()=>{
      const i=+btn.dataset.q;
      if(s.daily.done.includes(i))return;
      s.daily.done.push(i);
      s.totalQuests++;
      syncWeek();
      s.weekly.done=Math.min(3,(s.weekly.done||0)+1);
      bumpStreak();
      award(missions[i][2]);
      s.history.unshift({date:today(),text:'Quest: '+missions[i][0]});
      updateAccolades();chime();persist();
    };
  });
}

function drawSessions(){
  const active=scheduleDayIndex();
  const done=s.lastSessionDate===today();
  const sess=sessions[active];
  const isRecovery=sess.type==='recovery';

  let lastNote='';
  if(s.sessionLog.length){
    const last=s.sessionLog[0];
    lastNote=`<div class="small muted" style="margin-bottom:10px">Last session: <b>${last.title}</b> · Felt: ${last.effort}</div>`;
  }

  $('sessions').innerHTML=`
    <div class="small muted" style="margin-bottom:12px">
      Today is <b>Day ${active+1}</b> of your 7-day cycle. Missed days are skipped.
      ${done?'<br><span style="color:#6ee7b7">✓ Today’s session is complete.</span>':''}
    </div>
    ${lastNote}
    ${sessions.map((x,i)=>{
      const isToday=i===active;
      let label=done&&isToday?'✓ Completed today':isToday?(isRecovery?'Complete Recovery Day':'Complete Training Session'):'Scheduled for Day '+(i+1);
      return `<div class="session ${isToday?'today-session':''} ${x.type==='recovery'&&isToday?'recovery-session':''}">
        <b>${x.title}</b>
        <div class="small muted">${x.focus}</div>
        <ul>${x.exercises.map(e=>'<li>'+e+'</li>').join('')}</ul>
        ${isToday&&!done?`
          <div class="effort-row" style="margin:12px 0 8px">
            <span class="small muted">How did it feel?</span>
            <div style="display:flex;gap:6px;margin-top:6px">
              <button class="btn effort-btn" data-effort="Easy">Easy</button>
              <button class="btn effort-btn primary" data-effort="Good">Good</button>
              <button class="btn effort-btn" data-effort="Hard">Hard</button>
            </div>
          </div>
          <button class="btn primary" id="completeSessionBtn" style="width:100%">Complete Session</button>
        `:`<button class="btn" disabled>${label}</button>`}
      </div>`;
    }).join('')}
  `;

  // Effort selection
  let selectedEffort='Good';
  document.querySelectorAll('.effort-btn').forEach(b=>{
    b.onclick=()=>{
      selectedEffort=b.dataset.effort;
      document.querySelectorAll('.effort-btn').forEach(x=>x.classList.remove('primary'));
      b.classList.add('primary');
    };
  });

  const completeBtn=$('completeSessionBtn');
  if(completeBtn){
    completeBtn.onclick=()=>{
      if(s.lastSessionDate===today())return;
      s.lastSessionDate=today();
      bumpStreak();
      s.lastEffort=selectedEffort;

      const entry={date:today(),title:sess.title,effort:selectedEffort,type:sess.type};
      s.sessionLog.unshift(entry);
      if(s.sessionLog.length>30)s.sessionLog.pop();

      if(sess.type==='training'){
        s.totalWorkouts++;
        syncWeek();
        s.weekly.trainingDays=(s.weekly.trainingDays||0)+1;

        let xpGain=40,strGain=40;
        if(selectedEffort==='Hard'){xpGain=50;strGain=50}
        if(selectedEffort==='Easy'){xpGain=30;strGain=30}

        // Small lucky bonus
        let bonusText='';
        if(Math.random()<0.13){
          strGain+=20;
          bonusText=' ✨ Lucky +20 Strength XP';
          chime(true);
        }

        award(xpGain);
        awardStrengthXP(strGain);
        s.history.unshift({date:today(),text:`Workout: ${sess.title} (${selectedEffort}) · +${strGain} Strength XP`});
        toast(`💪 ${selectedEffort} session complete! +${strGain} Strength XP${bonusText}`);
        setTimeout(()=>toast(companionLine(true,selectedEffort)),1000);
      }else{
        award(15);
        s.history.unshift({date:today(),text:`Recovery: ${sess.title}`});
        toast('😌 Recovery logged. Rest is part of progress.');
        setTimeout(()=>toast(companionLine(false)),900);
      }

      // Streak rewards
      if(s.streak===7)own('badge_streak7','7-day streak');
      if(s.streak===30)own('badge_streak30','30-day streak');
      if(s.streak>=14)own('title_consistent','Consistency title');

      updateAccolades();
      chime();
      persist();
    };
  }
}

const accolades=[
  ['progress','First Gear','Complete your first quest.',()=>s.totalQuests>=1,100,null],
  ['progress','Getting Started','Reach level 5.',()=>s.level>=5,150,null],
  ['progress','Rising Star','Reach level 10.',()=>s.level>=10,200,null],
  ['progress','Apprentice Rank','Reach level 20.',()=>s.level>=20,250,null],
  ['progress','Veteran Rank','Reach level 40.',()=>s.level>=40,350,null],
  ['progress','Elite Status','Reach level 60.',()=>s.level>=60,500,'title_elite'],
  ['progress','Century Club','Reach level 100.',()=>s.level>=100,1000,'badge_100'],
  ['training','First Session','Complete your first workout.',()=>s.totalWorkouts>=1,100,null],
  ['training','Finding Your Rhythm','Complete 5 workouts.',()=>s.totalWorkouts>=5,150,null],
  ['training','Dedicated Trainer','Complete 10 workouts.',()=>s.totalWorkouts>=10,250,null],
  ['training','Quarter Century','Complete 25 workouts.',()=>s.totalWorkouts>=25,400,'badge_25'],
  ['training','Half Century','Complete 50 workouts.',()=>s.totalWorkouts>=50,600,'face_calm'],
  ['training','Triple Digits','Complete 100 workouts.',()=>s.totalWorkouts>=100,1000,'aura_ice'],
  ['quests','Quest Collector','Complete 10 quests.',()=>s.totalQuests>=10,200,null],
  ['quests','Quest Veteran','Complete 30 quests.',()=>s.totalQuests>=30,350,null],
  ['quests','Quest Legend','Complete 75 quests.',()=>s.totalQuests>=75,600,'title_dedicated'],
  ['quests','Weekly Winner','Claim a weekly reward.',()=>s.weeklyClaims>=1,250,'badge_weekly'],
  ['consistency','Showed Up','Reach a 3-day streak.',()=>s.streak>=3,200,null],
  ['consistency','Steady Steps','Reach a 7-day streak.',()=>s.streak>=7,350,'badge_streak7'],
  ['consistency','Two-Week Rhythm','Reach a 14-day streak.',()=>s.streak>=14,600,'aura_spark'],
  ['consistency','Monthly Momentum','Reach a 30-day streak.',()=>s.streak>=30,1000,'badge_streak30'],
  ['collection','First Style','Own 8 cosmetics.',()=>s.owned.length>=8,150,null],
  ['collection','Style Collector','Own 12 cosmetics.',()=>s.owned.length>=12,300,null],
  ['collection','Vault Regular','Open 3 crates.',()=>s.crates.filter(c=>c.opened).length>=3,300,null],
  ['collection','Rare Find','Own a Legendary cosmetic.',()=>s.owned.some(id=>itemById(id)?.rarity==='Legendary'),500,null],
  ['rebirth','A New Beginning','Complete your first Rebirth.',()=>s.rebirths>=1,500,'badge_rebirth'],
  ['rebirth','Second Wind','Complete 3 Rebirths.',()=>s.rebirths>=3,800,'frame_gold'],
  ['rebirth','Beyond the Beginning','Complete 5 Rebirths.',()=>s.rebirths>=5,1200,'frame_gold'],
  ['secret','The Full Wardrobe','Own 20 cosmetics.',()=>s.owned.length>=20,700,'face_cool'],
  ['secret','The Long Road','Reach level 100 and 50 workouts.',()=>s.level>=100&&s.totalWorkouts>=50,1500,'aura_legend'],
  ['rebirth','Tenfold Rebirth','Complete 10 Rebirths.',()=>s.rebirths>=10,2000,'aura_legend'],
  ['secret','The Completionist','Complete every other Accolade.',()=>s.accoladeDone.length>=31,2500,'title_completionist']
];

function updateAccolades(){
  syncWeek();
  accolades.forEach((a,i)=>{
    const id='acc-'+i;
    if(!s.accoladeDone.includes(id)&&a[3]()){
      s.accoladeDone.push(id);
      s.accoladeScore+=a[4];
      if(a[5])own(a[5],'Accolade reward');
      s.history.unshift({date:today(),text:'Accolade: '+a[1]});
      toast('🏅 '+a[1]);
      chime(true);
    }
  });
}

function drawAccolades(){
  const cats=['All','progress','training','quests','consistency','collection','rebirth','secret'];
  $('accoladeFilters').innerHTML=cats.map(c=>`<button class="btn category-btn ${activeAccolade===c?'primary':''}" data-af="${c}">${c==='All'?'All':c[0].toUpperCase()+c.slice(1)}</button>`).join('');
  document.querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{activeAccolade=b.dataset.af;drawAccolades()});
  const done=s.accoladeDone.length,total=accolades.length;
  $('accoladeCount').textContent=done+' / '+total;
  $('accoladeScore').textContent=(s.accoladeScore||0).toLocaleString();
  $('accoladeBar').style.width=(done/total*100)+'%';
  $('accoladeSummary').textContent=`${done} completed · ${Math.round(done/total*100)}%`;
  const arr=accolades.map((a,i)=>({a,i})).filter(x=>activeAccolade==='All'||x.a[0]===activeAccolade);
  $('accoladeList').innerHTML=arr.map(({a,i})=>{
    const id='acc-'+i,ok=s.accoladeDone.includes(id),reward=a[5]?itemById(a[5]):null;
    return `<div class="accolade-card ${ok?'done':''}">
      <div class="row"><b>${a[1]}</b><span class="tag">${ok?'✓ DONE':a[0].toUpperCase()}</span></div>
      <p class="small muted">${a[2]}</p>
      <div class="reward-line"><span class="small">🏅 ${a[4]} pts</span><span class="small">${reward?'🎁 '+reward.name:''}</span></div>
    </div>`;
  }).join('');
}

function equippedItem(type){return itemById(s.equipped[type==='emoji'?'face':type])||itemById('badge_starter')}
function drawMiniProfile(){
  const face=equippedItem('emoji'),aura=equippedItem('aura'),frame=equippedItem('frame'),title=equippedItem('title');
  $('profileEmojiIcon').textContent=face.icon;
  $('profileBadge').textContent=equippedItem('badge').icon;
  $('profileEmoji').style.setProperty('--frame',frame.id==='frame_gold'?'#e5bd56':frame.id==='frame_neon'?'#00c8ff':frame.id==='frame_steel'?'#9baec4':'#328ff0');
  const color=aura.id==='aura_ice'?'#a8edff':aura.id==='aura_legend'?'#c58cff':aura.id==='aura_spark'?'#43a6ff':'transparent';
  $('profileEmoji').style.setProperty('--aura-color',color);
  $('profileEmoji').style.setProperty('--aura-glow',color==='transparent'?'transparent':color);
  $('profileEmoji').style.setProperty('--aura-opacity',aura.id==='aura_none'?'0':'1');
  $('profileLevel').textContent='STR '+s.strengthLevel.toLocaleString();
  $('profileTitle').textContent=title.name.toUpperCase();
}

function drawCollection(){
  const types=['All','emoji','aura','badge','frame','title'];
  $('collectionFilters').innerHTML=types.map(t=>`<button class="btn category-btn ${activeCollection===t?'primary':''}" data-cf="${t}">${t==='All'?'All':t[0].toUpperCase()+t.slice(1)}</button>`).join('');
  document.querySelectorAll('[data-cf]').forEach(b=>b.onclick=()=>{activeCollection=b.dataset.cf;drawCollection()});
  const owned=items.filter(it=>['emoji','aura','badge','frame','title'].includes(it.type)&&s.owned.includes(it.id)&&(activeCollection==='All'||it.type===activeCollection));
  $('collectionCount').textContent=owned.length+' ITEMS';
  $('collectionGrid').innerHTML=owned.map(it=>{
    const key=it.type==='emoji'?'face':it.type,eq=s.equipped[key]===it.id;
    return `<div class="cosmetic-card ${eq?'equipped':''}">
      <div class="cosmetic-icon">${it.icon}</div>
      <div class="rarity">${it.rarity} · ${it.type}</div>
      <b>${it.name}</b>
      <p class="small muted">${it.desc}</p>
      <button class="btn ${eq?'':'primary'}" data-equip="${it.id}" style="width:100%;margin-top:7px" ${eq?'disabled':''}>${eq?'✓ Equipped':'Equip'}</button>
    </div>`;
  }).join('')||'<p class="small muted">Earn rewards to fill your collection.</p>';
  document.querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{
    const it=itemById(b.dataset.equip);
    if(!it||!s.owned.includes(it.id))return;
    s.equipped[it.type==='emoji'?'face':it.type]=it.id;
    chime();toast(it.name+' equipped');persist();
  });
}

function ensureMilestones(){
  for(let m=10;m<=100;m+=10){
    if(s.level>=m&&!s.claimedMilestones.includes(m)){
      s.claimedMilestones.push(m);
      s.crates.push({id:'milestone-'+m,name:'Milestone Crate',level:m,opened:false});
    }
  }
}
function weeklyLoot(){
  const pool=['face_cool','badge_weekly','aura_ice','frame_neon','face_happy','title_dedicated','face_nerd','aura_spark'];
  const n=Number((s.weekly.week||'0-0').split('-').pop())||0;
  return pool[n%pool.length];
}

function drawRewards(){
  syncWeek();
  $('streak').textContent=s.streak||0;
  if($('bestStreak'))$('bestStreak').textContent=s.bestStreak||0;
  $('weeklyBar').style.width=Math.min(100,(s.weekly.done/3)*100)+'%';
  $('weeklyText').textContent=`Complete 3 daily quests this week (${s.weekly.done}/3)`;
  $('weeklyClaim').disabled=s.weekly.done<3||s.weekly.claimed;
  $('weeklyClaim').textContent=s.weekly.claimed?'✓ Claimed':'Claim Weekly Reward';
  const wloot=itemById(weeklyLoot());
  $('weeklyRewardPreview').textContent=`Reward: ${wloot.icon} ${wloot.name} · ${wloot.rarity}`;
  $('crateCount').textContent=s.crates.filter(c=>!c.opened).length+' CRATES';
  $('shards').textContent=s.shards||0;
  $('cratelist').innerHTML=s.crates.length?s.crates.map((c,i)=>`
    <div class="quest">
      <div class="questinfo"><b>🎁 ${c.name}</b><p>Level ${c.level}${c.rewardName?' · '+c.rewardName:''}</p></div>
      <button class="btn ${!c.opened?'primary':''}" data-crate="${i}" ${c.opened?'disabled':''}>${c.opened?'✓ Opened':'Open'}</button>
    </div>`).join(''):'<p class="small muted">First crate unlocks at level 10.</p>';
  document.querySelectorAll('[data-crate]').forEach(b=>b.onclick=()=>{
    const c=s.crates[+b.dataset.crate];
    if(!c||c.opened)return;
    const loot=['face_cool','aura_spark','frame_steel','badge_weekly','title_dedicated','face_happy','aura_ice','face_nerd'];
    const pick=loot[(Math.max(1,c.level/10)-1)%loot.length];
    const got=own(pick,'Milestone crate');
    c.opened=true;
    c.rewardName=itemById(pick).name+(got?'':' (duplicate)');
    chime(true);
    toast(got?'🎁 '+itemById(pick).name:'Duplicate → shards');
    updateAccolades();persist();
  });
}

function render(){
  syncWeek();
  ensureMilestones();
  if(s.daily.date!==today())s.daily={date:today(),done:[]};

  $('strengthLevel').textContent='STRENGTH LEVEL '+s.strengthLevel.toLocaleString();
  $('strengthXPText').textContent=`${s.strengthXP.toLocaleString()} / ${strengthReq(s.strengthLevel).toLocaleString()} STRENGTH XP`;
  $('strengthXPBar').style.width=Math.min(100,(s.strengthXP/strengthReq(s.strengthLevel))*100)+'%';
  $('strengthTotalXP').textContent=s.strengthTotalXP.toLocaleString();
  $('level').textContent='LEVEL '+s.level;
  $('xp').textContent=s.xp;
  $('rebirths').textContent=s.rebirths;
  $('workouts').textContent=s.totalWorkouts;
  $('questCount').textContent=s.totalQuests;
  $('rank').textContent=rankName(s.level)+(s.rebirths?' · Rebirth '+s.rebirths:' · First Journey');
  const p=s.xp%100;
  $('xptext').textContent=s.level>=100?'MAX LEVEL':p+' / 100 XP';
  $('xpbar').style.width=s.level>=100?'100%':p+'%';

  const st=stage(),next=thresholds[st+1];
  $('petemoji').textContent=pets[st].emoji;
  $('petname').textContent=pets[st].name;
  $('petdesc').textContent=pets[st].desc;
  $('petstage').textContent='STAGE '+(st+1);
  $('petprogress').textContent=next?`LEVEL ${s.level} / ${next}`:'FULLY EVOLVED';
  $('petbar').style.width=next?Math.min(100,(s.level-thresholds[st])/(next-thresholds[st])*100)+'%':'100%';
  $('petnext').textContent=next?'Next evolution at level '+next:'Maximum evolution reached';
  $('legacy').textContent=s.legacy.length?'Previous: '+s.legacy.map(p=>p.name+' '+p.emoji).join(' · '):'Previous companions appear here after rebirth.';

  drawQuests();
  drawSessions();
  $('achievementlist').innerHTML=s.achievements.length?s.achievements.map(a=>`<div class="achievement">🏅 <b>${a.name}</b><div class="small muted">${a.desc}</div></div>`).join(''):'<p class="muted small">Your first achievement is waiting.</p>';
  $('history').innerHTML=s.history.length?s.history.slice(0,14).map(h=>`<div class="quest"><div class="questinfo"><b>${h.text}</b><p>${h.date}</p></div></div>`).join(''):'Your journey starts here.';
  $('rebirth').disabled=s.level<100;
  $('rebirth').textContent=s.level>=100?'✨ REBIRTH — NEW COMPANION':'🔒 Requires Level 100';

  drawMiniProfile();
  drawCollection();
  drawAccolades();
  drawRewards();
}

// ---------- EVENT BINDINGS ----------
function goTab(tab){
  document.querySelectorAll('main section').forEach(x=>x.hidden=x.id!==tab);
  document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('primary',x.dataset.tab===tab));
}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>goTab(b.dataset.tab));

$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'🔊':'🔇';if(sound)chime()};

$('rebirth').onclick=()=>{
  if(s.level<100)return;
  if(!confirm('Rebirth? Regular level resets. Strength Level, XP, workouts, cosmetics, accolades and history stay.'))return;
  const old=pets[stage()];
  s.legacy.push({name:old.name,emoji:old.emoji});
  s.rebirths++;
  s.petIndex=(s.petIndex+1)%pets.length;
  s.xp=0;s.level=1;
  s.daily={date:today(),done:[]};
  s.history.unshift({date:today(),text:'REBIRTH! A new companion joins you.'});
  own('badge_rebirth','Rebirth');
  unlock('rebirth-'+s.rebirths,'Rebirth '+s.rebirths,'Began a new journey.');
  updateAccolades();
  persist();
};

$('export').onclick=()=>{
  const blob=new Blob([JSON.stringify(s,null,2)],{type:'application/json'});
  const a=document.createElement('a');
  a.href=URL.createObjectURL(blob);
  a.download='project-strong-save.json';
  a.click();
  URL.revokeObjectURL(a.href);
  toast('Save exported');
};

$('reset').onclick=()=>{
  if(confirm('Reset ALL local progress? Export first if you want a backup.')){
    s=fresh();persist();toast('New adventure started');
  }
};

$('weeklyClaim').onclick=()=>{
  syncWeek();
  if(s.weekly.done<3||s.weekly.claimed)return;
  s.weekly.claimed=true;
  s.weeklyClaims=(s.weeklyClaims||0)+1;
  const prize=weeklyLoot();
  own(prize,'Weekly reward');
  award(60);
  updateAccolades();
  chime(true);
  persist();
  toast('🏆 Weekly reward: '+itemById(prize).name);
};

function cycleFace(){
  const faces=items.filter(x=>x.type==='emoji'&&s.owned.includes(x.id));
  if(!faces.length)return;
  const cur=s.equipped.face||'face_smile';
  const i=faces.findIndex(x=>x.id===cur);
  s.equipped.face=faces[(i+1)%faces.length].id;
  drawMiniProfile();
  localStorage.setItem(key,JSON.stringify(s));
  toast('Emoji: '+itemById(s.equipped.face).name);
}
$('profileEmoji').addEventListener('click',cycleFace);
$('profileEmoji').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cycleFace()}});

if('serviceWorker'in navigator){
  window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
}

// First-time onboarding
if(!s.seenOnboarding){
  setTimeout(()=>{
    toast('Welcome to Project Strong. Complete today’s session to begin.',4000);
    s.seenOnboarding=true;
    localStorage.setItem(key,JSON.stringify(s));
  },600);
}

ensureMilestones();
updateAccolades();
localStorage.setItem(key,JSON.stringify(s));
render();
})();

(()=>{
'use strict';
const $=id=>document.getElementById(id),key='psr-save-v2',today=()=>new Date().toLocaleDateString('en-CA');
const pets=[{name:'Sproutling',emoji:'🌱',desc:'A tiny companion ready to grow with you.'},{name:'Thornpaw',emoji:'🦊',desc:'A clever forest guardian.'},{name:'Bloomfang',emoji:'🐉',desc:'A powerful protector.'},{name:'Verdant Titan',emoji:'🐲',desc:'An ancient guardian of the wild.'},{name:'Embercub',emoji:'🐯',desc:'A brand-new companion born after rebirth.'}];
const thresholds=[1,5,20,50];
const missions=[['Warm-up','Do a few minutes of easy movement.',10],['Training Session','Complete today’s scheduled session, or choose recovery.',30],['Hydration Hero','Remember to drink water during the day.',10],['Recovery Champion','Make time to rest and get good sleep.',15]];
const sessions=[
['Day 1 · Upper Body','Chest, shoulders and arms',['Push-ups: 1–5 comfortable reps','Dumbbell floor press: 2 × 8','Light dumbbell shoulder press: 2 × 8','Dumbbell curls: 2 × 8']],
['Day 2 · Lower Body','Legs and balance',['Bodyweight squats: 2 × 10','Glute bridges: 2 × 10','Calf raises: 2 × 12','Easy standing balance practice']],
['Day 3 · Core & Stability','Core control',['Dead bugs: 2 × 6 each side','Plank: 2 comfortable holds','Easy mobility: 3 minutes']],
['Day 4 · Upper Body','Back and arms',['Dumbbell rows: 2 × 8 each side','Wall or regular push-ups: 2 comfortable sets','Dumbbell curls: 2 × 8','Light reverse fly: 2 × 8']],
['Day 5 · Full Body','Whole-body movement',['Bodyweight squats: 2 × 10','Dumbbell rows: 2 × 8','Push-ups: 1–5 comfortable reps','Glute bridges: 2 × 10']],
['Day 6 · Recovery','Rest and recharge',['Optional gentle stretching','Relax and recover','No workout required']],
['Day 7 · Recovery','Rest and recharge',['Optional easy movement','Get good sleep','No workout required']]
];
const items=[
{id:'badge_starter',name:'First Steps',type:'badge',icon:'🔰',rarity:'Common',desc:'Your first badge.',starter:true},
{id:'face_smile',name:'Classic Smile',type:'face',icon:'🙂',rarity:'Common',desc:'Your default profile expression.',starter:true},
{id:'face_cool',name:'Cool Look',type:'face',icon:'😎',rarity:'Rare',desc:'A relaxed, confident expression.'},
{id:'face_happy',name:'Big Grin',type:'face',icon:'😄',rarity:'Rare',desc:'A cheerful profile expression.'},
{id:'face_nerd',name:'Brainy',type:'face',icon:'🤓',rarity:'Epic',desc:'A clever little expression.'},
{id:'face_calm',name:'Calm Focus',type:'face',icon:'😌',rarity:'Epic',desc:'A focused, peaceful expression.'},
{id:'skin_blue',name:'Blue Training Suit',type:'skin',icon:'🔵',rarity:'Common',desc:'The classic Project Strong look.',starter:true},
{id:'hair_classic',name:'Classic Hair',type:'hair',icon:'💈',rarity:'Common',desc:'A clean everyday style.',starter:true},
{id:'acc_none',name:'No Accessory',type:'accessory',icon:'—',rarity:'Common',desc:'Keep it simple.',starter:true},
{id:'aura_none',name:'No Aura',type:'aura',icon:'◌',rarity:'Common',desc:'A calm look.',starter:true},
{id:'frame_blue',name:'Blue Frame',type:'frame',icon:'🟦',rarity:'Common',desc:'A blue profile border.',starter:true},
{id:'title_rookie',name:'Rookie',type:'title',icon:'🏷️',rarity:'Common',desc:'Your journey starts here.',starter:true},
{id:'badge_weekly',name:'Weekly Champion',type:'badge',icon:'📅',rarity:'Rare',desc:'Complete a weekly challenge.'},
{id:'skin_midnight',name:'Midnight Runner',type:'skin',icon:'🌑',rarity:'Rare',desc:'A dark training outfit.'},
{id:'aura_spark',name:'Electric Spark',type:'aura',icon:'⚡',rarity:'Rare',desc:'A bright electric aura.'},
{id:'frame_steel',name:'Steel Frame',type:'frame',icon:'🛡️',rarity:'Rare',desc:'A steel-blue profile frame.'},
{id:'title_dedicated',name:'Dedicated',type:'title',icon:'💠',rarity:'Rare',desc:'For showing up consistently.'},
{id:'badge_25',name:'Quarter Century',type:'badge',icon:'🏅',rarity:'Epic',desc:'Complete 25 workouts.'},
{id:'skin_ice',name:'Arctic Elite',type:'skin',icon:'❄️',rarity:'Epic',desc:'An icy elite outfit.'},
{id:'hair_flame',name:'Flame Crest',type:'hair',icon:'🔥',rarity:'Epic',desc:'A bold flame-inspired style.'},
{id:'aura_ice',name:'Arctic Halo',type:'aura',icon:'❄️',rarity:'Epic',desc:'A cool icy aura.'},
{id:'frame_neon',name:'Neon Circuit',type:'frame',icon:'💙',rarity:'Epic',desc:'A glowing neon profile frame.'},
{id:'title_elite',name:'Elite',type:'title',icon:'⭐',rarity:'Epic',desc:'Earned through difficult challenges.'},
{id:'badge_100',name:'Century Club',type:'badge',icon:'💯',rarity:'Legendary',desc:'Reach level 100.'},
{id:'skin_legend',name:'Legendary Vanguard',type:'skin',icon:'🦸',rarity:'Legendary',desc:'A legendary champion outfit.'},
{id:'aura_legend',name:'Nova Aura',type:'aura',icon:'🌌',rarity:'Legendary',desc:'A brilliant cosmic aura.'},
{id:'frame_gold',name:'Golden Legacy',type:'frame',icon:'👑',rarity:'Legendary',desc:'A golden profile frame.'},
{id:'title_completionist',name:'The Completionist',type:'title',icon:'🏆',rarity:'Mythic',desc:'Complete every accolade.'},
{id:'badge_rebirth',name:'Reborn',type:'badge',icon:'♻️',rarity:'Legendary',desc:'Complete your first Rebirth.'},
{id:'acc_headphones',name:'Pulse Headphones',type:'accessory',icon:'🎧',rarity:'Rare',desc:'A music-inspired accessory.'},
{id:'acc_crown',name:'Champion Crown',type:'accessory',icon:'👑',rarity:'Legendary',desc:'A crown for a legendary player.'}
];
const itemById=id=>items.find(x=>x.id===id);
const fresh=()=>({xp:0,level:1,rebirths:0,petIndex:0,legacy:[],history:[],achievements:[],totalQuests:0,totalWorkouts:0,daily:{date:today(),done:[]},sessionDone:[],crates:[],claimedMilestones:[],streak:0,lastCheckin:'',weekly:{week:'',done:0,claimed:false},avatar:{face:'🙂',hair:'hair_classic',skin:'skin_blue',accessory:'acc_none'},owned:items.filter(x=>x.starter).map(x=>x.id),equipped:{badge:'badge_starter',face:'face_smile',skin:'skin_blue',hair:'hair_classic',accessory:'acc_none',aura:'aura_none',frame:'frame_blue',title:'title_rookie'},shards:0,accoladeDone:[],accoladeScore:0});
let s;try{s=JSON.parse(localStorage.getItem(key))||fresh()}catch(e){s=fresh()}
const d=fresh();Object.keys(d).forEach(k=>{if(s[k]===undefined)s[k]=d[k]});
s.avatar=s.avatar||d.avatar;s.owned=Array.isArray(s.owned)?s.owned:d.owned;s.equipped=s.equipped||d.equipped;s.accoladeDone=Array.isArray(s.accoladeDone)?s.accoladeDone:[];s.accoladeScore=s.accoladeScore||0;s.shards=s.shards||0;s.crates=Array.isArray(s.crates)?s.crates:[];s.claimedMilestones=Array.isArray(s.claimedMilestones)?s.claimedMilestones:[];
Object.keys(d.equipped).forEach(k=>{if(!s.equipped[k])s.equipped[k]=d.equipped[k]});if(!s.equipped.face)s.equipped.face='face_smile';if(!s.owned.includes('face_smile'))s.owned.push('face_smile');
items.filter(x=>x.starter).forEach(x=>{if(!s.owned.includes(x.id))s.owned.push(x.id)});
let sound=true,activeAccolade='All',activeCollection='All';
function persist(){localStorage.setItem(key,JSON.stringify(s));render()}
function toast(t){$('toast').textContent=t;$('toast').classList.add('show');setTimeout(()=>$('toast').classList.remove('show'),2500)}
function chime(rare=false){if(!sound)return;try{let c=new(window.AudioContext||window.webkitAudioContext)(),notes=rare?[523,659,784,1047,1319]:[660,880,1047];notes.forEach((f,i)=>{let o=c.createOscillator(),g=c.createGain();o.type='sine';o.frequency.value=f;g.gain.setValueAtTime(.0001,c.currentTime+i*.13);g.gain.exponentialRampToValueAtTime(.12,c.currentTime+i*.13+.03);g.gain.exponentialRampToValueAtTime(.0001,c.currentTime+i*.13+.3);o.connect(g);g.connect(c.destination);o.start(c.currentTime+i*.13);o.stop(c.currentTime+i*.13+.32)});setTimeout(()=>c.close(),1800)}catch(e){}}
function unlock(id,name,desc){if(s.achievements.some(a=>a.id===id))return;s.achievements.push({id,name,desc});chime(true);toast('🏆 Achievement: '+name)}
function own(id,source='Reward'){if(!itemById(id))return false;if(s.owned.includes(id)){s.shards=(s.shards||0)+25;toast('Duplicate converted into 25 cosmetic shards!');return false}s.owned.push(id);const it=itemById(id);s.history.unshift({date:today(),text:source+' unlocked: '+it.name});return true}
function award(n){let before=s.level;s.xp+=n;s.level=Math.min(100,Math.floor(s.xp/100)+1);if(s.level>before){chime();unlock('level-'+s.level,'Level '+s.level,'Reached level '+s.level);for(let m=10;m<=100;m+=10){if(s.level>=m&&!s.claimedMilestones.includes(m)){s.claimedMilestones.push(m);s.crates.push({id:'milestone-'+m,name:'Milestone Crate',level:m,opened:false})}}}}
function checks(){if(s.totalWorkouts>=1)unlock('first','First Steps','Completed your first workout.');if(s.totalWorkouts>=10)unlock('ten','Dedicated Trainer','Completed 10 workouts.');if(s.totalWorkouts>=25)unlock('25','Consistency Champion','Completed 25 workouts.');if(s.totalQuests>=10)unlock('q10','Quest Hunter','Completed 10 quests.');if(s.level>=10)unlock('lvl10','Rising Legend','Reached level 10.')}
function stage(){let n=0;thresholds.forEach((v,i)=>{if(s.level>=v)n=i});return n}
function rankName(l){if(l>=100)return'Rebirth Ready';if(l>=91)return'Mythic';if(l>=81)return'Legend';if(l>=71)return'Grandmaster';if(l>=61)return'Master';if(l>=51)return'Champion';if(l>=41)return'Veteran';if(l>=31)return'Elite';if(l>=21)return'Warrior';if(l>=11)return'Apprentice';return'Rookie'}
function currentWeek(){let d=new Date(),one=new Date(d.getFullYear(),0,1);return d.getFullYear()+'-'+Math.ceil((((d-one)/86400000)+one.getDay()+1)/7)}
function syncWeek(){let w=currentWeek();if(!s.weekly||s.weekly.week!==w)s.weekly={week:w,done:0,claimed:false}}
function drawQuests(){if(s.daily.date!==today())s.daily={date:today(),done:[]};$('date').textContent=today();$('questlist').innerHTML=missions.map((m,i)=>`<div class="quest"><div class="questinfo"><b>${m[0]}</b><p>${m[1]} · +${m[2]} XP</p></div><button class="btn ${s.daily.done.includes(i)?'':'primary'}" data-q="${i}" ${s.daily.done.includes(i)?'disabled':''}>${s.daily.done.includes(i)?'✓ Done':'Claim'}</button></div>`).join('');document.querySelectorAll('[data-q]').forEach(b=>b.onclick=()=>{let i=+b.dataset.q;if(s.daily.done.includes(i))return;s.daily.done.push(i);s.totalQuests++;syncWeek();s.weekly.done=Math.min(3,(s.weekly.done||0)+1);if(s.lastCheckin!==today()){s.streak=(s.streak||0)+1;s.lastCheckin=today()}award(missions[i][2]);s.history.unshift({date:today(),text:'Quest: '+missions[i][0]});checks();updateAccolades();chime();persist()})}
function drawSessions(){$('sessions').innerHTML=sessions.map((x,i)=>`<div class="session"><b>${x[0]}</b><div class="small muted">${x[1]}</div><ul>${x[2].map(t=>'<li>'+t+'</li>').join('')}</ul><button class="btn ${s.sessionDone.includes(i)?'':'primary'}" data-s="${i}" ${s.sessionDone.includes(i)?'disabled':''}>${s.sessionDone.includes(i)?'✓ Completed':'Complete session'}</button></div>`).join('');document.querySelectorAll('[data-s]').forEach(b=>b.onclick=()=>{let i=+b.dataset.s;if(s.sessionDone.includes(i))return;s.sessionDone.push(i);if(i<5){s.totalWorkouts++;award(35);s.history.unshift({date:today(),text:'Workout: '+sessions[i][0]})}else{award(10);s.history.unshift({date:today(),text:'Recovery: '+sessions[i][0]})}checks();updateAccolades();chime();persist()})}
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
['consistency','Showed Up','Check in on 3 different days.',()=>s.streak>=3,200,null],
['consistency','Steady Steps','Check in on 7 different days.',()=>s.streak>=7,350,null],
['consistency','Two-Week Rhythm','Check in on 14 different days.',()=>s.streak>=14,600,'aura_spark'],
['consistency','Monthly Momentum','Check in on 30 different days.',()=>s.streak>=30,1000,'frame_neon'],
['collection','First Style','Own 8 cosmetics.',()=>s.owned.length>=8,150,null],
['collection','Style Collector','Own 12 cosmetics.',()=>s.owned.length>=12,300,null],
['collection','Vault Regular','Open 3 crates.',()=>s.crates.filter(c=>c.opened).length>=3,300,null],
['collection','Rare Find','Own a Legendary cosmetic.',()=>s.owned.some(id=>itemById(id)?.rarity==='Legendary'),500,null],
['rebirth','A New Beginning','Complete your first Rebirth.',()=>s.rebirths>=1,500,'badge_rebirth'],
['rebirth','Second Wind','Complete 3 Rebirths.',()=>s.rebirths>=3,800,'frame_gold'],
['rebirth','Beyond the Beginning','Complete 5 Rebirths.',()=>s.rebirths>=5,1200,'frame_gold'],
['secret','The Full Wardrobe','Own 20 cosmetics.',()=>s.owned.length>=20,700,'face_cool'],
['secret','The Long Road','Reach level 100 and complete 50 workouts.',()=>s.level>=100&&s.totalWorkouts>=50,1500,'aura_legend'],
['rebirth','Tenfold Rebirth','Complete 10 Rebirths.',()=>s.rebirths>=10,2000,'aura_legend'],
['secret','The Completionist','Complete every other Accolade.',()=>s.accoladeDone.length>=31,2500,'title_completionist']
];
function updateAccolades(){syncWeek();accolades.forEach((a,i)=>{let id='acc-'+i;if(!s.accoladeDone.includes(id)&&a[3]()){s.accoladeDone.push(id);s.accoladeScore+=a[4];if(a[5])own(a[5],'Accolade reward');s.history.unshift({date:today(),text:'Accolade completed: '+a[1]});toast('🏅 Accolade completed: '+a[1]);chime(true)}})}
function drawAccolades(){let cats=['All','progress','training','quests','consistency','collection','rebirth','secret'];$('accoladeFilters').innerHTML=cats.map(c=>`<button class="btn category-btn ${activeAccolade===c?'primary':''}" data-af="${c}">${c==='All'?'All':c[0].toUpperCase()+c.slice(1)}</button>`).join('');document.querySelectorAll('[data-af]').forEach(b=>b.onclick=()=>{activeAccolade=b.dataset.af;drawAccolades()});let done=s.accoladeDone.length,total=accolades.length;$('accoladeCount').textContent=done+' / '+total;$('accoladeScore').textContent=(s.accoladeScore||0).toLocaleString();$('accoladeBar').style.width=(done/total*100)+'%';$('accoladeSummary').textContent=done+' completed · '+Math.round(done/total*100)+'% completion';let arr=accolades.map((a,i)=>({a,i})).filter(x=>activeAccolade==='All'||x.a[0]===activeAccolade);$('accoladeList').innerHTML=arr.map(({a,i})=>{let id='acc-'+i,ok=s.accoladeDone.includes(id),reward=a[5]?itemById(a[5]):null;return `<div class="accolade-card ${ok?'done':''}" style="margin:9px 0"><div class="row"><b>${a[1]}</b><span class="tag">${ok?'✓ COMPLETE':a[0].toUpperCase()}</span></div><p class="small muted">${a[2]}</p><div class="reward-line"><span class="small">🏅 ${a[4]} points</span><span class="small">${reward?'🎁 '+reward.name:'No item reward'}</span></div></div>`}).join('')}
function equippedItem(type){return itemById(s.equipped[type])||itemById('badge_starter')}
function drawMiniProfile(){let face=equippedItem('face'),aura=equippedItem('aura'),frame=equippedItem('frame'),title=equippedItem('title');$('miniFace').textContent=face.icon;$('miniBadge').textContent=equippedItem('badge').icon;$('miniAvatar').style.setProperty('--frame',frame.id==='frame_gold'?'#e5bd56':frame.id==='frame_neon'?'#00c8ff':frame.id==='frame_steel'?'#9baec4':'#328ff0');let color=aura.id==='aura_ice'?'#a8edff':aura.id==='aura_legend'?'#c58cff':aura.id==='aura_spark'?'#43a6ff':'transparent';$('miniAvatar').style.setProperty('--aura-color',color);$('miniAvatar').style.setProperty('--aura-glow',color==='transparent'?'transparent':color);$('miniAvatar').style.setProperty('--aura-opacity',aura.id==='aura_none'?'0':'1');$('profileLevel').textContent='LEVEL '+s.level;$('profileTitle').textContent=title.name.toUpperCase();}
function drawCollection(){let types=['All','face','aura','badge','frame','title'];$('collectionFilters').innerHTML=types.map(t=>`<button class="btn category-btn ${activeCollection===t?'primary':''}" data-cf="${t}">${t==='All'?'All':t[0].toUpperCase()+t.slice(1)}</button>`).join('');document.querySelectorAll('[data-cf]').forEach(b=>b.onclick=()=>{activeCollection=b.dataset.cf;drawCollection()});let owned=items.filter(it=>['face','aura','badge','frame','title'].includes(it.type)&&s.owned.includes(it.id)&&(activeCollection==='All'||it.type===activeCollection));$('collectionCount').textContent=owned.length+' ITEMS';$('collectionGrid').innerHTML=owned.map(it=>{let eq=s.equipped[it.type]===it.id;return `<div class="cosmetic-card ${eq?'equipped':''}"><div class="cosmetic-icon">${it.icon}</div><div class="rarity">${it.rarity} · ${it.type}</div><b>${it.name}</b><p class="small muted">${it.desc}</p><button class="btn ${eq?'':'primary'}" data-equip="${it.id}" style="width:100%;margin-top:7px" ${eq?'disabled':''}>${eq?'✓ Equipped':'Equip'}</button></div>`}).join('')||'<p class="small muted">No items in this category yet. Earn rewards to fill your collection.</p>';document.querySelectorAll('[data-equip]').forEach(b=>b.onclick=()=>{let it=itemById(b.dataset.equip);if(!it||!s.owned.includes(it.id))return;s.equipped[it.type]=it.id;chime();toast(it.name+' equipped!');persist()})}
function ensureMilestones(){for(let m=10;m<=100;m+=10){if(s.level>=m&&!s.claimedMilestones.includes(m)){s.claimedMilestones.push(m);s.crates.push({id:'milestone-'+m,name:'Milestone Crate',level:m,opened:false})}}}
function weeklyLoot(){const pool=['face_cool','badge_weekly','aura_ice','frame_neon','face_happy','title_dedicated','face_nerd','aura_spark'];let n=Number((s.weekly.week||'0-0').split('-').pop())||0;return pool[n%pool.length]}
function drawRewards(){syncWeek();$('streak').textContent=s.streak||0;$('weeklyBar').style.width=Math.min(100,(s.weekly.done/3)*100)+'%';$('weeklyText').textContent='Complete any 3 daily quests this week ('+s.weekly.done+'/3).';$('weeklyClaim').disabled=s.weekly.done<3||s.weekly.claimed;$('weeklyClaim').textContent=s.weekly.claimed?'✓ Weekly reward claimed':'Claim weekly reward';let wloot=itemById(weeklyLoot());$('weeklyRewardPreview').textContent='This week’s reward: '+wloot.icon+' '+wloot.name+' · '+wloot.rarity;$('crateCount').textContent=s.crates.filter(c=>!c.opened).length+' CRATES';$('shards').textContent=s.shards||0;$('cratelist').innerHTML=s.crates.length?s.crates.map((c,i)=>`<div class="quest"><div class="questinfo"><b>🎁 ${c.name}</b><p>Unlocked at level ${c.level}${c.rewardName?' · Reward: '+c.rewardName:''}</p></div><button class="btn ${!c.opened?'primary':''}" data-crate="${i}" ${c.opened?'disabled':''}>${c.opened?'✓ Opened':'Open crate'}</button></div>`).join(''):'<p class="small muted">Your first crate unlocks at level 10.</p>';document.querySelectorAll('[data-crate]').forEach(b=>b.onclick=()=>{let c=s.crates[+b.dataset.crate];if(!c||c.opened)return;let loot=['face_cool','aura_spark','frame_steel','badge_weekly','title_dedicated','face_happy','aura_ice','face_nerd'];let pick=loot[(Math.max(1,c.level/10)-1)%loot.length];let got=own(pick,'Milestone crate');c.opened=true;c.rewardName=itemById(pick).name+(got?'':' (duplicate → shards)');chime(true);toast(got?'🎁 Unlocked: '+itemById(pick).name:'Duplicate converted into cosmetic shards!');updateAccolades();persist()})}
function render(){syncWeek();ensureMilestones();if(s.daily.date!==today())s.daily={date:today(),done:[]};$('level').textContent='LEVEL '+s.level;$('xp').textContent=s.xp;$('rebirths').textContent=s.rebirths;$('workouts').textContent=s.totalWorkouts;$('questCount').textContent=s.totalQuests;$('rank').textContent=rankName(s.level)+' · '+(s.rebirths?'Rebirth '+s.rebirths:'First Journey');let p=s.xp%100;$('xptext').textContent=s.level>=100?'MAX LEVEL':p+' / 100 XP';$('xpbar').style.width=s.level>=100?'100%':p+'%';let st=stage(),pet=pets[s.petIndex%pets.length],next=thresholds[st+1];$('petemoji').textContent=pets[st].emoji;$('petname').textContent=pets[st].name;$('petdesc').textContent=pets[st].desc;$('petstage').textContent='STAGE '+(st+1);$('petprogress').textContent=next?'LEVEL '+s.level+' / '+next:'FULLY EVOLVED';$('petbar').style.width=next?Math.min(100,(s.level-thresholds[st])/(next-thresholds[st])*100)+'%':'100%';$('petnext').textContent=next?'Next evolution at level '+next:'Maximum evolution reached!';$('legacy').textContent=s.legacy.length?'Previous companions: '+s.legacy.map(p=>p.name+' '+p.emoji).join(' · '):'Your previous pets will appear here after rebirth.';drawQuests();drawSessions();$('achievementlist').innerHTML=s.achievements.length?s.achievements.map(a=>`<div class="achievement">🏅 <b>${a.name}</b><div class="small muted">${a.desc}</div></div>`).join(''):'<p class="muted small">Your first achievement is waiting.</p>';$('history').innerHTML=s.history.length?s.history.slice(0,12).map(h=>`<div class="quest"><div class="questinfo"><b>${h.text}</b><p>${h.date}</p></div></div>`).join(''):'Your journey starts here.';$('rebirth').disabled=s.level<100;$('rebirth').textContent=s.level>=100?'✨ REBIRTH — GET A NEW COMPANION':'🔒 Requires Level 100';drawMiniProfile();drawCollection();drawAccolades();drawRewards()}
function goTab(tab){document.querySelectorAll('main section').forEach(x=>x.hidden=x.id!==tab);document.querySelectorAll('[data-tab]').forEach(x=>x.classList.toggle('primary',x.dataset.tab===tab));}
document.querySelectorAll('[data-tab]').forEach(b=>b.onclick=()=>goTab(b.dataset.tab));document.querySelectorAll('[data-goto]').forEach(b=>b.onclick=()=>goTab(b.dataset.goto));
$('sound').onclick=()=>{sound=!sound;$('sound').textContent=sound?'🔊':'🔇';if(sound)chime()};
$('rebirth').onclick=()=>{if(s.level<100)return;if(!confirm('Start Rebirth? Your level and companion stage reset, but your cosmetics, Accolades, score, achievements, and workout history stay.'))return;let old=pets[stage()];s.legacy.push({name:old.name,emoji:old.emoji});s.rebirths++;s.petIndex=(s.petIndex+1)%pets.length;s.xp=0;s.level=1;s.sessionDone=[];s.daily={date:today(),done:[]};s.history.unshift({date:today(),text:'REBIRTH! A new companion joined your adventure.'});own('badge_rebirth','Rebirth reward');unlock('rebirth-'+s.rebirths,'Rebirth '+s.rebirths,'Started a new adventure with a new companion.');updateAccolades();persist()};
$('export').onclick=()=>{let blob=new Blob([JSON.stringify(s,null,2)],{type:'application/json'}),a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='project-strong-save.json';a.click();URL.revokeObjectURL(a.href);toast('Save exported! Keep that file safe.')};
$('reset').onclick=()=>{if(confirm('Reset all local progress and cosmetics? Export your save first if you want a backup.')){s=fresh();persist();toast('New adventure started.')}};
$('weeklyClaim').onclick=()=>{syncWeek();if(s.weekly.done<3||s.weekly.claimed)return;s.weekly.claimed=true;s.weeklyClaims=(s.weeklyClaims||0)+1;let prize=weeklyLoot();own(prize,'Weekly challenge');award(50);updateAccolades();chime(true);persist();toast('🏆 Weekly reward unlocked: '+itemById(prize).name+'!')};
function cycleFace(){let faces=items.filter(x=>x.type==='face'&&s.owned.includes(x.id));if(!faces.length)return;let current=s.equipped.face||'face_smile',i=faces.findIndex(x=>x.id===current),next=faces[(i+1)%faces.length];s.equipped.face=next.id;s.avatar.face=next.icon;drawMiniProfile();localStorage.setItem(key,JSON.stringify(s));toast('Profile face: '+next.name)}
$('miniAvatar').addEventListener('click',cycleFace);$('miniAvatar').addEventListener('keydown',e=>{if(e.key==='Enter'||e.key===' '){e.preventDefault();cycleFace()}});
if('serviceWorker'in navigator)window.addEventListener('load',()=>navigator.serviceWorker.register('./sw.js').catch(()=>{}));
ensureMilestones();updateAccolades();localStorage.setItem(key,JSON.stringify(s));render();
})();
const STORE_KEY = 'rep-fitness-v1';
const $ = (selector, root = document) => root.querySelector(selector);
const $$ = (selector, root = document) => [...root.querySelectorAll(selector)];
const todayISO = () => { const d = new Date(); return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`; };
const dateLabel = value => new Intl.DateTimeFormat('en-US', { day: 'numeric', month: 'short', year: 'numeric' }).format(new Date(`${value}T12:00:00`));
const dateKey = date => `${date.getFullYear()}-${String(date.getMonth()+1).padStart(2,'0')}-${String(date.getDate()).padStart(2,'0')}`;
const RANKS = [
  { name: 'Cadet', factor: .1818, icon: '✦' }, { name: 'Orbital Ranger', factor: .28, icon: '⬟' },
  { name: 'Moonbreaker', factor: .38, icon: '☾' }, { name: 'Worldshaper', factor: .50, icon: '◈' },
  { name: 'Sunforged', factor: .65, icon: '☼' }, { name: 'Starborn', factor: .75, icon: '✧' },
  { name: 'Dimension Breaker', factor: .85, icon: '◇' }, { name: 'Universal Threat', factor: .93, icon: '☄' },
  { name: 'Multiversal Threat', factor: 1, icon: '✴' }
];
const RANK_FEATS = [
  { title: 'Beat one rogue pocket drone.', detail: 'A tiny training sim bot is your first Liftverse challenge.' },
  { title: 'Take on ten hologram sparring bots.', detail: 'Clear the orbital arena in a fictional combat simulation.' },
  { title: 'Break a moon-sized force field.', detail: 'Crack the shield around a simulated lunar outpost.' },
  { title: 'Reshape a simulated world.', detail: 'Turn a planet-scale training battlefield into your own terrain.' },
  { title: 'Forge a shield inside a virtual star.', detail: 'Hold steady through a stellar furnace simulation.' },
  { title: 'Outrun a collapsing starfield.', detail: 'Cross the simulation before the space around you folds in.' },
  { title: 'Break through a dimensional wall.', detail: 'Open a path between layers of the Liftverse training sim.' },
  { title: 'Defeat a universe-scale boss simulation.', detail: 'Take on a cosmic threat built to test your whole rank.' },
  { title: 'Collapse and rebuild a simulated multiverse.', detail: 'The final Liftverse feat: reshape every branch of a fictional reality.' }
];
const RANK_REWARDS = [
  { title: 'Cadet insignia', detail: 'Your first profile badge.', icon: '✦' },
  { title: 'Orbital frame', detail: 'A gold profile frame.', icon: '⬟' },
  { title: 'Streak revive I', detail: 'One saved calendar day.', icon: '🔥' },
  { title: 'Worldshaper backdrop', detail: 'A world-map profile glow.', icon: '◈' },
  { title: 'Sunforged aura', detail: 'A solar profile aura.', icon: '☼' },
  { title: 'Streak revive II', detail: 'A second saved calendar day.', icon: '✧' },
  { title: 'Dimensional arena', detail: 'A new fictional rank challenge.', icon: '◇' },
  { title: 'Monthly recap', detail: 'A personal training report.', icon: '☄' },
  { title: 'Cosmic rank card', detail: 'A downloadable share image.', icon: '✴' }
];
const GOAL_SLOTS = [3, 5, 7, 9, 12, 15, 18, 22, 25];
const EXERCISES = [
  'Barbell Bench Press','Dumbbell Bench Press','Incline Barbell Bench Press','Incline Dumbbell Press','Decline Bench Press','Close-Grip Bench Press','Paused Bench Press','Floor Press','Machine Chest Press','Smith Machine Bench Press','Cable Chest Fly','Dumbbell Fly','Pec Deck','Push-Up','Weighted Push-Up','Chest Dip','Weighted Dip','Dumbbell Pullover',
  'Conventional Deadlift','Sumo Deadlift','Romanian Deadlift','Dumbbell Romanian Deadlift','Trap-Bar Deadlift','Rack Pull','Good Morning','Barbell Row','Pendlay Row','Dumbbell Row','Single-Arm Cable Row','Seated Cable Row','Chest-Supported Row','T-Bar Row','Landmine Row','Lat Pulldown','Close-Grip Lat Pulldown','Straight-Arm Pulldown','Pull-Up','Chin-Up','Weighted Pull-Up','Assisted Pull-Up','Inverted Row','Face Pull','Back Extension','Reverse Fly','Reverse Pec Deck',
  'Barbell Back Squat','Front Squat','Goblet Squat','Hack Squat','Smith Machine Squat','Leg Press','Bulgarian Split Squat','Walking Lunge','Reverse Lunge','Step-Up','Leg Extension','Seated Leg Curl','Lying Leg Curl','Nordic Hamstring Curl','Hip Thrust','Barbell Glute Bridge','Cable Kickback','Standing Calf Raise','Seated Calf Raise','Single-Leg Calf Raise',
  'Standing Overhead Press','Seated Dumbbell Shoulder Press','Arnold Press','Machine Shoulder Press','Push Press','Dumbbell Lateral Raise','Cable Lateral Raise','Front Raise','Rear-Delt Raise','Upright Row','Dumbbell Shrug','Barbell Shrug',
  'Barbell Curl','Dumbbell Curl','Hammer Curl','Incline Dumbbell Curl','Preacher Curl','Cable Curl','Concentration Curl','EZ-Bar Curl','Reverse Curl','Triceps Pushdown','Rope Pushdown','Overhead Triceps Extension','Skull Crusher','Close-Grip Push-Up','Bench Dip','Wrist Curl','Reverse Wrist Curl',
  'Plank','Side Plank','Weighted Plank','Crunch','Cable Crunch','Bicycle Crunch','Hanging Knee Raise','Hanging Leg Raise','Ab Wheel Rollout','Russian Twist','Wood Chop','Pallof Press','Dead Bug','Bird Dog',
  'Barbell Clean','Power Clean','Hang Clean','Snatch','Kettlebell Swing','Kettlebell Goblet Squat','Kettlebell Turkish Get-Up','Farmer Carry','Sled Push','Battle Ropes','Burpee','Jump Rope','Treadmill Run','Stationary Bike','Rowing Machine','Elliptical','Stair Climber','Walking','Cycling','Box Jump','Mobility Flow'
];
const QUOTE_PEOPLE = {
  Arnold: [{ text: '“The last two or three or four repetitions… that’s what makes the muscle grow.”', source: 'Pumping Iron (1977)', url: 'https://cdn.muscleandstrength.com/articles/arnold-schwarzenegger-quotes-bodybuilding-motivation-success' }, { text: '“None of us can make it alone.”', source: 'University of Houston commencement', url: 'https://time.com/4779796/arnold-schwarzenegger-university-of-houston-uh-commencement-graduation/' }],
  Ronnie: [{ text: '“Lightweight, baby!”', source: 'Ronnie Coleman', url: 'https://www.youtube.com/watch?v=8puNABA4rxw' }, { text: '“Yeah buddy!”', source: 'Ronnie Coleman', url: 'https://www.gannikus.de/hot-stuff/ronnie-coleman-interview/' }],
  Jay: [{ text: '“Any dreams can come true through hard work and determination.”', source: 'Jay Cutler', url: 'https://fitnish.com/bodybuilding-motivational-video-ifbb-4-time-mr-olympia-jay-cutler/' }],
  Lee: [{ text: '“Stimulate, don’t annihilate.”', source: 'Lee Haney’s training philosophy', url: 'https://www.x-rep.com/36616/moment-of-bodybuilding-zen-20-lee-haney/' }]
};
let state = loadState();
let shownMonth = new Date(new Date().getFullYear(), new Date().getMonth(), 1);
let editingWorkoutId = null;
let pendingDeleteWorkoutId = null;
function loadState() {
  try { const saved = JSON.parse(localStorage.getItem(STORE_KEY)); return { workouts: saved?.workouts || [], goals: saved?.goals || [], weights: saved?.weights || [], bodyComp: saved?.bodyComp || null, quotePersonality: saved?.quotePersonality || 'Surprise me', profileName: saved?.profileName || 'Athlete', revivesUsed: Number(saved?.revivesUsed || 0), revivedDays: saved?.revivedDays || [] }; }
  catch { return { workouts: [], goals: [], weights: [], bodyComp: null, quotePersonality: 'Surprise me', profileName: 'Athlete', revivesUsed: 0, revivedDays: [] }; }
}
function save() { localStorage.setItem(STORE_KEY, JSON.stringify(state)); render(); }
function esc(value) { return String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c])); }
function showToast(message) { const el = $('#toast'); el.textContent = message; el.classList.add('show'); setTimeout(() => el.classList.remove('show'), 2400); }
function number(value) { return Number(value).toLocaleString('en-US', { maximumFractionDigits: 1 }); }
function exerciseMax(name) {
  const n = name.toLowerCase();
  if (/leg press/.test(n)) return 250;
  if (/hack squat/.test(n)) return 300;
  if (/deadlift|rack pull/.test(n)) return 360;
  if (/barbell back squat|front squat|smith machine squat/.test(n)) return 300;
  if (/hip thrust|glute bridge/.test(n)) return 300;
  if (/bench|chest press|floor press/.test(n)) return 220;
  if (/overhead press|shoulder press|push press|arnold press/.test(n)) return 140;
  if (/row|pulldown|pull-up|chin-up|dip/.test(n)) return 180;
  if (/leg extension|leg curl|hamstring curl|calf raise/.test(n)) return 120;
  if (/lateral raise|front raise|rear.delt|reverse fly|fly|curl|triceps|pushdown|extension|wrist|face pull/.test(n)) return 35;
  if (/plank|crunch|raise|twist|press|carry|swing|snatch|clean/.test(n)) return 100;
  return 100;
}
function getExerciseRanks() {
  const lifts = new Map();
  state.workouts.forEach(workout => (workout.exercises || []).forEach(exercise => {
    const name = (exercise.name || '').trim(), weight = Number(exercise.weight);
    if (!name || !Number.isFinite(weight) || weight <= 0) return;
    const key = name.toLowerCase(), found = lifts.get(key);
    if (!found || weight > found.best) lifts.set(key, { name, best: weight, max: exerciseMax(name) });
  }));
  return [...lifts.values()].map(lift => {
    const score = lift.best / lift.max;
    let index = -1;
    RANKS.forEach((rank,i) => { if (score >= rank.factor) index = i; });
    const current = index >= 0 ? RANKS[index] : null, next = RANKS[index + 1];
    const start = current?.factor || 0;
    const progress = next ? Math.max(0,Math.min(100,(score-start)/(next.factor-start)*100)) : 100;
    const rankScore=index<0?0:Math.min(RANKS.length-1,index+(next?progress/100:0));
    return { ...lift, index, current, next, nextWeight: next ? lift.max*next.factor : null, progress, rankScore };
  }).sort((a,b) => b.index-a.index || b.best-a.best || a.name.localeCompare(b.name));
}
function getOverallRank() {
  const lifts=getExerciseRanks(),rankedLifts=lifts.filter(lift=>lift.index>=0);
  const hasRank=rankedLifts.length>0,average=hasRank?rankedLifts.reduce((sum,lift)=>sum+lift.rankScore,0)/rankedLifts.length:0;
  const index=hasRank?Math.min(RANKS.length-1,Math.floor(average)):-1;
  return { lifts, rankedLifts, hasRank, average, index, rank:index>=0?RANKS[index]:null, next:index>=0?RANKS[index+1]:RANKS[0], overallPct:hasRank?Math.max(0,Math.min(100,average/(RANKS.length-1)*100)):0 };
}
function getGoalSlotLimit(index=getOverallRank().index) { return index<0?GOAL_SLOTS[0]:GOAL_SLOTS[Math.min(index,GOAL_SLOTS.length-1)]; }
function loggedDays() { return new Set([...state.workouts.map(w=>w.date),...(state.revivedDays||[])]); }
function availableRevives(index=getOverallRank().index) {
  const earned=(index>=2?1:0)+(index>=5?1:0);
  return Math.max(0,earned-Number(state.revivesUsed||0));
}
function reviveCandidate() {
  const days=loggedDays(),yesterday=new Date();yesterday.setDate(yesterday.getDate()-1);
  const previous=new Date(yesterday);previous.setDate(previous.getDate()-1);
  const candidate=dateKey(yesterday);
  return !days.has(candidate)&&days.has(dateKey(previous))?candidate:null;
}
function render() {
  const sessions = [...state.workouts].sort((a,b) => b.date.localeCompare(a.date));
  const profileName=state.profileName||'Athlete',initial=(Array.from(profileName.trim())[0]||'A').toUpperCase();
  $('#profileName').textContent=profileName;$('#sidebarProfileName').textContent=profileName;$$('.profile-initial').forEach(el=>el.textContent=initial);
  $('#workoutCount').textContent = sessions.length;
  $('#setCount').textContent = sessions.reduce((sum,w) => sum + (w.exercises||[]).reduce((n,e)=>n+Number(e.sets||0),0),0);
  const weights = [...state.weights].sort((a,b)=>a.date.localeCompare(b.date)), latest = weights.at(-1);
  $('#currentWeight').textContent = latest ? number(latest.weight) : '—';
  $('#chartCurrent').innerHTML = latest ? `${number(latest.weight)} <small>kg</small>` : '— <small>kg</small>';
  $('#weightFoot').innerHTML = latest ? `${dateLabel(latest.date)} <span>→</span>` : 'log your first check-in <span>→</span>';
  $('#workoutList').innerHTML = sessions.length ? sessions.slice(0,4).map(workoutSummary).join('') : `<div class="empty-state"><div><span class="empty-symbol">↗</span>No workouts logged yet.<br>Start your training story!</div></div>`;
  $('#allWorkouts').innerHTML = 'View all <span>↗</span>';
  $('#workoutList').dataset.expanded = 'false';
  $('#goalList').innerHTML = state.goals.length ? state.goals.map(g => { const pct=Math.max(0,Math.min(100,Number(g.current)/Number(g.target)*100)); return `<div class="goal-item"><div class="goal-title"><span>${esc(g.title)}</span><span class="goal-value">${esc(g.current)} / ${esc(g.target)} ${esc(g.unit)}</span></div><div class="goal-progress"><span style="width:${pct}%"></span></div><div class="goal-meta"><span>${Math.round(pct)}% complete</span><span>keep going!</span></div><button class="delete-goal" data-delete-goal="${esc(g.id)}" title="Delete goal">×</button></div>`; }).join('') : `<div class="empty-state"><div><span class="empty-symbol">◎</span>Your goals keep you on course.<br>Add your first mission!</div></div>`;
  renderRanks(); renderChart(weights); renderCalendar(); renderQuote();
}
function workoutSummary(w, details=false) {
  const sets=(w.exercises||[]).reduce((n,e)=>n+Number(e.sets||0),0);
  const info=(w.exercises||[]).map(e=>details?`${esc(e.name)} ${esc(e.sets)}×${esc(e.reps)}${e.weight?` · ${esc(e.weight)} kg`:''}`:esc(e.name)).join(' · ');
  return `<article class="workout-item"><div class="workout-badge">↗</div><div class="workout-info"><strong>${esc(w.name)}</strong><small>${dateLabel(w.date)} · ${esc(w.dayType||'Workout')}</small>${details?`<small class="workout-detail">${info}</small>`:''}</div><div class="workout-sets">${sets} sets<small>${(w.exercises||[]).length} exercises</small></div><div class="workout-actions"><button type="button" data-edit-workout="${esc(w.id)}" aria-label="Edit ${esc(w.name)}" title="Edit workout">✎</button><button type="button" data-delete-workout="${esc(w.id)}" aria-label="Delete ${esc(w.name)}" title="Delete workout">×</button></div></article>`;
}
function renderRanks() {
  const { lifts, rankedLifts, hasRank, average, index:rankIndex, rank, next, overallPct }=getOverallRank(),host=$('#rankGrid');
  host.innerHTML=lifts.length?lifts.map(lift=>{
    const title=lift.current?.name||'Training Arc';
    const subtitle=lift.current?(lift.next?`Next: ${lift.next.name} at ${number(lift.nextWeight)} kg`:'Top rank reached'):`Cadet begins at ${number(lift.max*RANKS[0].factor)} kg for this lift`;
    return `<article class="rank-card"><div class="rank-card-top"><span class="rank-emblem">${lift.current?.icon||'◌'}</span><span class="rank-weight">${number(lift.best)} <small>kg PR</small></span></div><div class="rank-exercise">${esc(lift.name)}</div><div class="rank-title">${esc(title)}</div><div class="rank-progress"><span style="width:${lift.progress}%"></span></div><div class="rank-next"><span>${esc(subtitle)}</span><b>${Math.round(lift.progress)}%</b></div></article>`;
  }).join(''):`<div class="rank-empty"><span class="rank-empty-icon">✧</span><div><strong>Your constellation is waiting.</strong><small>Log a weight on any exercise to reveal its rank and progression.</small></div></div>`;
  const withinRank=hasRank&&next?Math.round((average-rankIndex)*100):100;
  const detail=hasRank?`${withinRank}% toward ${next?.name||'top rank'} · average of ${rankedLifts.length} ranked ${rankedLifts.length===1?'lift':'lifts'}`:'Log a weighted lift at Cadet level to reveal your average rank.';
  const displayedRank=hasRank?rank.name:'Unranked';
  $('#profileAverageRank').textContent=displayedRank;$('#profileAverageDetail').textContent=hasRank?`${withinRank}% toward ${next?.name||'top rank'} · ${Math.round(overallPct)}% of full ladder`:'Log a weighted lift at Cadet level';$('#profileLiftCount').textContent=rankedLifts.length;
  const feat=hasRank?RANK_FEATS[rankIndex]:null;$('#profileFeatTitle').textContent=feat?feat.title:'Your first training simulation awaits.';$('#profileFeatDescription').textContent=feat?feat.detail:'Log a weighted exercise to unlock a Liftverse challenge.';
  $('#rankLadder').innerHTML=`<div class="rank-overall"><div><span class="rank-average-label">AVERAGE LIFT RANK</span><strong>${hasRank?rank.icon+' '+esc(rank.name):'Unranked'}</strong><small>${esc(detail)}</small></div><span class="rank-average-pct">${Math.round(overallPct)}<small>%</small></span></div><div class="rank-track-scroll"><div class="rank-track-wrap"><div class="rank-track"><div class="rank-track-fill" style="width:${overallPct}%"></div>${RANKS.map((r,i)=>`<div class="rank-stop ${i===0?'first':''} ${i===RANKS.length-1?'last':''}" style="left:${i/(RANKS.length-1)*100}%"><i></i><b>${esc(r.name)}</b><small>${Math.round(i/(RANKS.length-1)*100)}%</small></div>`).join('')}</div><div class="rank-marker" style="left:${overallPct}%"><span>YOU · ${Math.round(overallPct)}%</span><i></i></div></div></div>`;
  const profile=$('#profile');profile.dataset.rankTheme=String(rankIndex);
  profile.classList.toggle('reward-worldshaper',rankIndex>=3);profile.classList.toggle('reward-sunforged',rankIndex>=4);
  $$('.profile-avatar').forEach(el=>{el.classList.toggle('reward-cadet',rankIndex>=0);el.classList.toggle('reward-orbital',rankIndex>=1);el.classList.toggle('reward-starborn',rankIndex>=5);});
  const slotLimit=getGoalSlotLimit(rankIndex),goalButton=$('#addGoalBottom');
  $('#goalSlotsBadge').textContent=`${state.goals.length} / ${slotLimit} goal slots`;
  goalButton.disabled=state.goals.length>=slotLimit;
  goalButton.title=goalButton.disabled?'Reach a higher rank to unlock more goal slots.':'';
  $('#rewardGrid').innerHTML=RANK_REWARDS.map((reward,i)=>`<article class="reward-card ${rankIndex>=i?'unlocked':'locked'}"><span class="reward-icon">${reward.icon}</span><div><strong>${esc(reward.title)}</strong><small>${esc(reward.detail)}</small></div><span class="reward-state">${rankIndex>=i?'UNLOCKED':esc(RANKS[i].name)}</span></article>`).join('');
  const revives=availableRevives(rankIndex),candidate=reviveCandidate(),reviveButton=$('#useRevive');
  reviveButton.textContent=revives?`🔥 Use streak revive · ${revives} available`:'🔥 Streak revive locked';
  reviveButton.disabled=revives<1||!candidate;
  reviveButton.title=revives<1?'Reach Moonbreaker to unlock a revive.':candidate?'Cover the missed day before your last logged day.':'A revive is available when exactly one day is missing after a logged day.';
  $('#runChallenge').disabled=rankIndex<6;$('#monthlyRecap').disabled=rankIndex<7;$('#downloadRankCard').disabled=rankIndex<8;
  const notes=[];if(revives>0)notes.push(`${revives} revive${revives===1?'':'s'} available`);if(rankIndex<7)notes.push('Monthly recap unlocks at Universal Threat');if(rankIndex<8)notes.push('Rank card unlocks at Multiversal Threat');
  $('#rewardHint').textContent=notes.length?notes.join(' · '):'Every reward unlocked. Keep building your constellation.';
}
function renderChart(weights) {
  const host=$('#weightChart');
  if(weights.length<2){host.innerHTML='<div class="chart-empty">Log at least two check-ins to see your progress.</div>';$('#weightRange').textContent=weights.length?dateLabel(weights[0].date):'—';return;}
  const vals=weights.map(x=>Number(x.weight)),min=Math.min(...vals)-1,max=Math.max(...vals)+1,width=620,height=125;
  const pts=vals.map((v,i)=>[i/(vals.length-1)*width,height-((v-min)/(max-min||1))*(height-20)-10]);
  const line=pts.map((p,i)=>`${i?'L':'M'} ${p[0]} ${p[1]}`).join(' '),area=`${line} L ${width} ${height} L 0 ${height} Z`;
  const labels=weights.map((w,i)=>i===0||i===weights.length-1||(weights.length>4&&i===Math.floor((weights.length-1)/2))?`<text x="${pts[i][0]}" y="${height+13}" text-anchor="${i===0?'start':i===weights.length-1?'end':'middle'}">${esc(new Intl.DateTimeFormat('en-US',{day:'numeric',month:'short'}).format(new Date(`${w.date}T12:00:00`)))}</text>`:'').join('');
  host.innerHTML=`<svg viewBox="0 0 ${width} ${height+18}" preserveAspectRatio="none" role="img" aria-label="Body weight history"><defs><linearGradient id="fill" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#c39a43" stop-opacity=".23"/><stop offset="1" stop-color="#c39a43" stop-opacity="0"/></linearGradient></defs><path d="${area}" fill="url(#fill)"/><path d="${line}" fill="none" stroke="#b58a32" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>${pts.map(p=>`<circle cx="${p[0]}" cy="${p[1]}" r="3.5" fill="#b58a32" stroke="#fffdf8" stroke-width="2"/>`).join('')}<g fill="#82775f" font-size="9" font-family="DM Sans, sans-serif">${labels}</g></svg>`;
  $('#weightRange').textContent=`${dateLabel(weights[0].date)} — ${dateLabel(weights.at(-1).date)}`;
}
function renderCalendar() {
  const year=shownMonth.getFullYear(),month=shownMonth.getMonth();
  $('#calendarMonth').textContent=new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric'}).format(shownMonth);
  const logged=loggedDays(),revived=new Set(state.revivedDays||[]);
  const first=new Date(year,month,1),offset=(first.getDay()+6)%7,days=new Date(year,month+1,0).getDate();
  const cells=[]; ['M','T','W','T','F','S','S'].forEach(day=>cells.push(`<div class="calendar-weekday">${day}</div>`));
  for(let i=0;i<offset;i++)cells.push('<div class="calendar-day outside"></div>');
  for(let day=1;day<=days;day++){
    const d=new Date(year,month,day),key=dateKey(d),isGym=logged.has(key),isToday=key===todayISO();
    cells.push(`<div class="calendar-day ${isGym?'gym-day':''} ${revived.has(key)?'revived-day':''} ${isToday?'today':''}" aria-label="${dateLabel(key)}${revived.has(key)?', streak revive':isGym?', gym day':''}"><span>${day}</span>${isGym?`<b>${revived.has(key)?'✦':'🔥'}</b>`:''}</div>`);
  }
  $('#calendarGrid').innerHTML=cells.join('');
  const dates=[...logged].sort();let best=0,run=0,prev=null;
  dates.forEach(key=>{const d=new Date(`${key}T12:00:00`);if(prev&&Math.round((d-prev)/86400000)===1)run++;else run=1;best=Math.max(best,run);prev=d;});
  const today=new Date(`${todayISO()}T12:00:00`),yesterday=new Date(today);yesterday.setDate(yesterday.getDate()-1);
  let cursor=logged.has(dateKey(today))?today:yesterday,current=0;
  if(logged.has(dateKey(cursor))){while(logged.has(dateKey(cursor))){current++;cursor=new Date(cursor);cursor.setDate(cursor.getDate()-1);}}
  $('#currentStreak').textContent=current;$('#bestStreak').textContent=best;
  $('#profileCurrentStreak').textContent=current;$('#profileBestStreak').textContent=best;
}
function renderQuote() {
  const select=$('#quotePersonality');
  if(!select.options.length)select.innerHTML='<option>Surprise me</option>'+Object.keys(QUOTE_PEOPLE).map(p=>`<option>${p}</option>`).join('');
  select.value=state.quotePersonality||'Surprise me';
  const day=Math.floor(Date.now()/86400000),people=Object.keys(QUOTE_PEOPLE);
  const person=select.value==='Surprise me'?people[((day%people.length)+people.length)%people.length]:select.value;
  const quotes=QUOTE_PEOPLE[person],quote=quotes[((day%quotes.length)+quotes.length)%quotes.length];
  $('#dailyQuote').textContent=quote.text;$('#quoteCredit').innerHTML=`${esc(person)} <span>·</span> <a href="${esc(quote.url)}" target="_blank" rel="noopener">${esc(quote.source)} ↗</a>`;
}
function initializeFigure(){
  $('#figureBody').innerHTML=`<defs>
    <linearGradient id="bodyGold" x1="0" x2="1" y1="0" y2="0"><stop offset="0" stop-color="#8e6d2b"/><stop offset=".22" stop-color="#d4ba71"/><stop offset=".48" stop-color="#f0dea4"/><stop offset=".72" stop-color="#c09b48"/><stop offset="1" stop-color="#8b6725"/></linearGradient>
    <linearGradient id="bodyShade" x1="0" x2="0" y1="0" y2="1"><stop offset="0" stop-color="#fff5d2" stop-opacity=".72"/><stop offset="1" stop-color="#8e6b28" stop-opacity=".38"/></linearGradient>
    <linearGradient id="fatShade" x1="0" x2="1"><stop offset="0" stop-color="#8e6b28" stop-opacity=".12"/><stop offset=".5" stop-color="#fff4d0" stop-opacity=".54"/><stop offset="1" stop-color="#8e6b28" stop-opacity=".12"/></linearGradient>
    <filter id="bodyShadow" x="-25%" y="-15%" width="150%" height="140%"><feGaussianBlur in="SourceAlpha" stdDeviation="2.2" result="blur"/><feOffset dy="2" result="offset"/><feComponentTransfer><feFuncA type="linear" slope=".18"/></feComponentTransfer><feMerge><feMergeNode/><feMergeNode in="SourceGraphic"/></feMerge></filter>
  </defs>
  <g class="anatomy-base" filter="url(#bodyShadow)">
    <path class="body-skin" d="M80 34 C73 30 70 21 73 13 C76 4 85 1 91 2 C100 2 108 9 107 19 C107 27 103 33 97 36 L97 43 C104 46 113 48 120 54 C127 61 130 72 131 84 L127 112 Q125 124 117 131 L115 153 Q111 162 91 164 Q70 162 66 153 L64 131 Q56 124 54 112 L50 84 Q51 70 59 59 Q66 50 83 45 L83 39 Z"/>
    <path class="body-skin" d="M62 58 Q52 54 47 62 L36 86 Q33 92 37 99 L47 119 Q50 124 55 121 L60 117 L52 99 L65 82 Z M119 58 Q129 54 134 62 L145 86 Q148 92 144 99 L134 119 Q131 124 126 121 L121 117 L129 99 L116 82 Z"/>
    <path class="body-skin" d="M68 151 Q79 161 91 162 Q103 161 114 151 L115 169 L121 224 Q121 232 115 234 Q108 236 105 229 L94 178 L88 178 L76 229 Q73 236 66 234 Q60 232 61 224 L67 169 Z"/>
    <path class="neck-highlight" d="M82 39 Q91 43 98 39 L101 51 Q91 57 79 51 Z"/>
    <path class="body-edge" d="M59 64 Q55 89 63 111 M123 64 Q127 89 119 111 M72 154 Q91 163 109 154 M71 173 L65 222 M111 173 L117 222"/>
  </g>
  <g id="figureSoftness" class="figure-softness"><path d="M65 91 Q76 86 91 89 Q106 86 118 91 L116 127 Q109 139 91 141 Q73 139 66 127 Z"/></g>
  <g id="figureMuscles" class="figure-muscles">
    <path class="muscle-fill" d="M62 70 Q73 62 88 70 L88 86 Q75 92 65 83 Z M94 70 Q109 62 120 70 L117 83 Q107 92 94 86 Z"/>
    <path d="M89 70 L89 87 M91 70 L91 87 M70 91 Q80 88 88 92 L88 103 Q78 105 70 101 Z M94 92 Q102 88 112 91 L111 101 Q103 105 94 103 Z M71 106 Q80 103 88 107 L88 118 Q79 120 71 116 Z M94 107 Q102 103 111 106 L110 116 Q103 120 94 118 Z M74 121 Q81 119 88 122 L88 131 Q81 133 75 130 Z M94 122 Q101 119 108 121 L107 130 Q101 133 94 131 Z"/>
    <path d="M57 69 Q54 81 59 93 M123 69 Q126 81 121 93 M48 68 Q43 83 48 96 M134 68 Q139 83 134 96 M69 159 Q79 168 88 166 M113 159 Q103 168 94 166 M76 179 Q84 184 88 180 M106 180 Q111 184 116 179 M73 187 Q81 191 86 188 M107 188 Q112 191 118 187 M70 201 Q78 205 84 201 M109 201 Q114 205 120 201"/>
  </g>`;
}
function renderBodyComp(result) {
  if(!result)return;
  const fat=Number(result.bodyFat),weight=Number(result.weight),fatMass=weight*fat/100,lean=weight-fatMass;
  $('#bodyCompResult').innerHTML=`<div class="bf-result-top"><div><span>ESTIMATED BODY FAT</span><strong>${number(fat)}<small>%</small></strong></div><div><span>LEAN MASS</span><strong>${number(lean)}<small> kg</small></strong></div><div><span>FAT MASS</span><strong>${number(fatMass)}<small> kg</small></strong></div></div><small class="estimate-caption">Illustrative tape estimate · repeat measurements consistently</small>`;
  const scale=.91+Math.max(0,Math.min(50,fat))*.004;
  $('#figureBody').dataset.sex=result.sex||'male';
  $('#figureBody').style.transform=`scaleX(${scale})`;
  $('#figureMuscles').style.opacity=String(Math.max(.12,Math.min(.9,1-(fat-8)/38*.78)));
  $('#figureSoftness').style.opacity=String(Math.max(.02,Math.min(.9,(fat-5)/38*.8)));
  $('#figureLabel').textContent=`${number(fat)}% BODY FAT ESTIMATE`;
}
function setupBodyComp() {
  initializeFigure();
  const form=$('#bodyCompForm'),saved=state.bodyComp;
  function showHip(){const female=$('#bodyCompSex').value==='female',field=$('#hipField'),input=$('[name=hip]',field);field.hidden=!female;input.required=female;$('#measureHelp').textContent=female?'Measure the narrowest waist, widest point of hips, and neck below the larynx. Use cm.':'Measure abdomen at the navel and neck below the larynx. Use cm.';}
  $('#bodyCompSex').addEventListener('change',showHip);showHip();
  if(saved){Object.entries(saved).forEach(([key,value])=>{if(form.elements[key])form.elements[key].value=value;});showHip();renderBodyComp(saved);}
  else {const latest=[...state.weights].sort((a,b)=>a.date.localeCompare(b.date)).at(-1);if(latest)form.elements.weight.value=latest.weight;}
  form.addEventListener('submit',e=>{
    e.preventDefault();if(!form.reportValidity())return;
    const f=form.elements,cm=2.54,height=Number(f.height.value)/cm,waist=Number(f.waist.value)/cm,neck=Number(f.neck.value)/cm,hip=Number(f.hip.value||0)/cm;
    const term=f.sex.value==='male'?waist-neck:waist+hip-neck;
    if(term<=0){showToast('Check your waist, hip, and neck measurements.');return;}
    const bodyFat=f.sex.value==='male'?86.010*Math.log10(term)-70.041*Math.log10(height)+36.76:163.205*Math.log10(term)-97.684*Math.log10(height)-78.387;
    state.bodyComp={sex:f.sex.value,height:f.height.value,weight:f.weight.value,waist:f.waist.value,neck:f.neck.value,hip:f.hip.value,bodyFat:Math.max(2,Math.min(60,bodyFat))};
    localStorage.setItem(STORE_KEY,JSON.stringify(state));renderBodyComp(state.bodyComp);showToast('Body composition estimate updated.');
  });
}

$('#todayLabel').textContent=new Intl.DateTimeFormat('en-US',{weekday:'short',day:'numeric',month:'short'}).format(new Date());
$('#exerciseCatalog').innerHTML=EXERCISES.map(name=>`<option value="${esc(name)}"></option>`).join('');
const workoutDialog=$('#workoutDialog'),weightDialog=$('#weightDialog'),goalDialog=$('#goalDialog');
$$('[data-close]').forEach(button=>button.addEventListener('click',()=>{$(`#${button.dataset.close}`).close();}));
function addExerciseRow(data={}){
  const row=document.createElement('div');row.className='exercise-row';
  row.innerHTML=`<label class="field-label">Exercise<input data-field="name" list="exerciseCatalog" placeholder="Search or type exercise" value="${esc(data.name||'')}" required autocomplete="off" /></label><label class="field-label">Sets<input data-field="sets" type="number" min="1" max="99" placeholder="4" value="${esc(data.sets||'')}" required /></label><label class="field-label">Reps<input data-field="reps" type="number" min="1" max="999" placeholder="8" value="${esc(data.reps||'')}" required /></label><label class="field-label">Kg<input data-field="weight" type="number" min="0" step="0.5" placeholder="40" value="${esc(data.weight||'')}" /></label><button type="button" class="remove-row" title="Remove exercise">×</button>`;
  $('.remove-row',row).addEventListener('click',()=>{if($$('.exercise-row').length>1)row.remove();else showToast('Keep at least one exercise.');});$('#exerciseRows').append(row);
}
$('#openWorkout').addEventListener('click',()=>{editingWorkoutId=null;$('#workoutForm').reset();$('#exerciseRows').innerHTML='';addExerciseRow();$('#workoutForm [name=date]').value=todayISO();$('#workoutDialog h2').textContent='Log a workout';$('#workoutForm [type=submit]').textContent='Save workout';workoutDialog.showModal();});
function editWorkout(id){const workout=state.workouts.find(w=>w.id===id);if(!workout)return;editingWorkoutId=id;const form=$('#workoutForm');form.reset();form.elements.name.value=workout.name;form.elements.dayType.value=workout.dayType||'Push';form.elements.date.value=workout.date;$('#exerciseRows').innerHTML='';(workout.exercises||[]).forEach(exercise=>addExerciseRow(exercise));if(!workout.exercises?.length)addExerciseRow();$('#workoutDialog h2').textContent='Edit workout';form.querySelector('[type=submit]').textContent='Save changes';workoutDialog.showModal();}
$('#addExercise').addEventListener('click',()=>addExerciseRow());
function makeId(){return window.crypto&&typeof window.crypto.randomUUID==='function'?window.crypto.randomUUID():`rep-${Date.now()}-${Math.random().toString(16).slice(2)}`;}
$('#workoutForm').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;const exercises=$$('.exercise-row').map(r=>Object.fromEntries(['name','sets','reps','weight'].map(k=>[k,$(`[data-field="${k}"]`,r).value])));const data={name:form.elements.name.value.trim(),dayType:form.elements.dayType.value,date:form.elements.date.value,exercises};if(editingWorkoutId){const workout=state.workouts.find(w=>w.id===editingWorkoutId);if(workout)Object.assign(workout,data);editingWorkoutId=null;save();workoutDialog.close();showToast('Workout updated!');}else{state.workouts.push({id:makeId(),...data});save();workoutDialog.close();showToast('Workout saved!');}});
$('#addWeight').addEventListener('click',()=>{$('#weightForm').reset();$('#weightForm [name=date]').value=todayISO();weightDialog.showModal();});
$('#weightForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;state.weights.push({id:makeId(),weight:Number(f.elements.weight.value),date:f.elements.date.value});if(state.bodyComp){state.bodyComp.weight=f.elements.weight.value;$('#bodyCompForm').elements.weight.value=f.elements.weight.value;renderBodyComp(state.bodyComp);}save();weightDialog.close();showToast('Check-in saved!');});
$('#addGoalBottom').addEventListener('click',()=>{if(state.goals.length>=getGoalSlotLimit()){showToast('Reach a higher rank to unlock more goal slots.');return;}$('#goalForm').reset();$('#goalForm [name=current]').value=0;$('#goalForm [name=unit]').value='kg';goalDialog.showModal();});
$('#goalForm').addEventListener('submit',e=>{e.preventDefault();const f=e.currentTarget;if(!f.reportValidity())return;if(state.goals.length>=getGoalSlotLimit()){goalDialog.close();showToast('You have filled your current goal slots.');return;}state.goals.push({id:makeId(),title:f.elements.title.value.trim(),current:Number(f.elements.current.value),target:Number(f.elements.target.value),unit:f.elements.unit.value.trim()});save();goalDialog.close();showToast('Goal added!');});
$('#goalList').addEventListener('click',e=>{const btn=e.target.closest('[data-delete-goal]');if(btn){state.goals=state.goals.filter(g=>g.id!==btn.dataset.deleteGoal);save();showToast('Goal deleted.');}});
$('#allWorkouts').addEventListener('click',()=>{const list=$('#workoutList');if(list.dataset.expanded==='true'){render();return;}const items=[...state.workouts].sort((a,b)=>b.date.localeCompare(a.date));if(!items.length){showToast('Log your first workout.');return;}list.dataset.expanded='true';list.innerHTML=items.map(w=>workoutSummary(w,true)).join('');$('#allWorkouts').innerHTML='Show less <span>↑</span>';});
$('#workoutList').addEventListener('click',e=>{const edit=e.target.closest('[data-edit-workout]'),remove=e.target.closest('[data-delete-workout]');if(edit){editWorkout(edit.dataset.editWorkout);return;}if(remove){pendingDeleteWorkoutId=remove.dataset.deleteWorkout;$('#deleteWorkoutDialog').showModal();}});
$('#confirmDeleteWorkout').addEventListener('click',()=>{if(!pendingDeleteWorkoutId)return;state.workouts=state.workouts.filter(workout=>workout.id!==pendingDeleteWorkoutId);pendingDeleteWorkoutId=null;save();$('#deleteWorkoutDialog').close();showToast('Workout deleted. Stats and streaks updated.');});
$('#prevMonth').addEventListener('click',()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()-1,1);renderCalendar();});
$('#nextMonth').addEventListener('click',()=>{shownMonth=new Date(shownMonth.getFullYear(),shownMonth.getMonth()+1,1);renderCalendar();});
$('#thisMonth').addEventListener('click',()=>{shownMonth=new Date(new Date().getFullYear(),new Date().getMonth(),1);renderCalendar();});
$('#quotePersonality').addEventListener('change',e=>{state.quotePersonality=e.target.value;localStorage.setItem(STORE_KEY,JSON.stringify(state));renderQuote();});
$('#editProfile').addEventListener('click',()=>{$('#profileForm').elements.profileName.value=state.profileName||'Athlete';$('#profileDialog').showModal();});
$('#profileForm').addEventListener('submit',e=>{e.preventDefault();const form=e.currentTarget;if(!form.reportValidity())return;state.profileName=form.elements.profileName.value.trim()||'Athlete';save();$('#profileDialog').close();showToast('Profile updated.');});
$('#useRevive').addEventListener('click',()=>{
  const {index}=getOverallRank(),candidate=reviveCandidate();
  if(availableRevives(index)<1||!candidate){showToast('No eligible streak day to revive.');return;}
  $('#reviveMessage').textContent=`This covers ${dateLabel(candidate)} as a saved day. One revive will be spent and your streak will recalculate.`;
  $('#reviveDialog').showModal();
});
$('#confirmRevive').addEventListener('click',()=>{
  const candidate=reviveCandidate();if(!candidate||availableRevives(getOverallRank().index)<1){$('#reviveDialog').close();showToast('That streak gap can no longer be revived.');return;}
  state.revivedDays=[...new Set([...(state.revivedDays||[]),candidate])];state.revivesUsed=Number(state.revivesUsed||0)+1;save();$('#reviveDialog').close();showToast('Streak revived!');
});
$('#runChallenge').addEventListener('click',()=>{
  const {index,rank}=getOverallRank();if(index<6){showToast('The dimensional arena unlocks at Dimension Breaker.');return;}
  const feat=RANK_FEATS[index];$('#challengeTitle').textContent=`${rank.name} simulation`;
  $('#challengeDescription').textContent=`${feat.title} ${feat.detail} Picture your approach, then log the next session to keep progressing.`;
  $('#challengeDialog').showModal();
});
$('#monthlyRecap').addEventListener('click',()=>{
  if(getOverallRank().index<7){showToast('Monthly recap unlocks at Universal Threat.');return;}
  const now=new Date(),start=new Date(now.getFullYear(),now.getMonth(),1),startKey=dateKey(start),monthName=new Intl.DateTimeFormat('en-US',{month:'long',year:'numeric'}).format(now);
  const sessions=state.workouts.filter(w=>w.date>=startKey&&w.date.slice(0,7)===startKey.slice(0,7));
  const totalSets=sessions.reduce((sum,w)=>sum+(w.exercises||[]).reduce((n,e)=>n+Number(e.sets||0),0),0),exerciseCount=sessions.reduce((sum,w)=>sum+(w.exercises||[]).length,0);
  const monthBest=new Map(),previousBest=new Map(),volume=new Map();
  state.workouts.forEach(w=>(w.exercises||[]).forEach(e=>{const key=(e.name||'').toLowerCase(),weight=Number(e.weight||0),reps=Number(e.reps||0),sets=Number(e.sets||0);if(!key||weight<=0)return;const bucket=w.date>=startKey&&w.date.slice(0,7)===startKey.slice(0,7)?monthBest:previousBest;bucket.set(key,Math.max(bucket.get(key)||0,weight));if(bucket===monthBest)volume.set(e.name,(volume.get(e.name)||0)+weight*reps*sets);}));
  const prs=[...monthBest.entries()].filter(([key,best])=>best>(previousBest.get(key)||0)).map(([key,best])=>({name:sessions.flatMap(w=>w.exercises||[]).find(e=>(e.name||'').toLowerCase()===key)?.name||key,best})).sort((a,b)=>b.best-a.best).slice(0,5);
  const leaders=[...volume.entries()].sort((a,b)=>b[1]-a[1]).slice(0,3);
  $('#recapTitle').textContent=monthName;
  $('#recapContent').innerHTML=`<div class="recap-stats"><article><strong>${sessions.length}</strong><span>workouts</span></article><article><strong>${totalSets}</strong><span>sets</span></article><article><strong>${exerciseCount}</strong><span>exercise entries</span></article></div>${sessions.length?`<section class="recap-section"><h3>New logged bests</h3>${prs.length?`<ul>${prs.map(p=>`<li><span>${esc(p.name)}</span><strong>${number(p.best)} kg</strong></li>`).join('')}</ul>`:'<p>No new weight PRs logged this month. Keep stacking sessions.</p>'}</section><section class="recap-section"><h3>Highest training volume</h3>${leaders.length?`<ul>${leaders.map(([name,total])=>`<li><span>${esc(name)}</span><strong>${number(total)} kg total</strong></li>`).join('')}</ul>`:'<p>No weighted exercise volume to summarize yet.</p>'}</section>`:'<div class="empty-state recap-empty">No workouts logged this month yet. Your recap will fill in as you train.</div>'}`;
  $('#recapDialog').showModal();
});
$('#downloadRankCard').addEventListener('click',()=>{
  const overall=getOverallRank();if(overall.index<8){showToast('The cosmic rank card unlocks at Multiversal Threat.');return;}
  const canvas=document.createElement('canvas');canvas.width=1200;canvas.height=630;const ctx=canvas.getContext('2d');
  const bg=ctx.createLinearGradient(0,0,1200,630);bg.addColorStop(0,'#11110f');bg.addColorStop(.58,'#211b10');bg.addColorStop(1,'#0d1712');ctx.fillStyle=bg;ctx.fillRect(0,0,1200,630);
  ctx.strokeStyle='#9c7a32';ctx.lineWidth=2;ctx.strokeRect(34,34,1132,562);ctx.strokeStyle='#9c7a3266';ctx.lineWidth=1;ctx.beginPath();ctx.arc(1030,170,170,0,Math.PI*2);ctx.stroke();ctx.beginPath();ctx.arc(1030,170,128,0,Math.PI*2);ctx.stroke();
  ctx.fillStyle='#d9bb67';ctx.font='600 25px Arial';ctx.fillText('LIFTVERSE · COSMIC RANK CARD',76,95);
  ctx.fillStyle='#f4eddc';ctx.font='600 56px Arial';ctx.fillText(state.profileName||'Athlete',76,210);
  ctx.fillStyle='#e7c86e';ctx.font='700 54px Arial';ctx.fillText(`${overall.rank.icon} ${overall.rank.name}`,76,320);
  ctx.fillStyle='#c8bea5';ctx.font='24px Arial';ctx.fillText(`Average power ladder · ${Math.round(overall.overallPct)}%`,76,380);
  ctx.fillStyle='#f4eddc';ctx.font='600 28px Arial';ctx.fillText(`${$('#profileCurrentStreak').textContent} day current streak`,76,468);
  ctx.fillStyle='#a89d83';ctx.font='20px Arial';ctx.fillText(`${overall.rankedLifts.length} ranked lifts · ${new Intl.DateTimeFormat('en-US',{month:'short',year:'numeric'}).format(new Date())}`,76,525);
  const link=document.createElement('a');link.download='liftverse-rank-card.png';link.href=canvas.toDataURL('image/png');document.body.append(link);link.click();link.remove();showToast('Rank card downloaded.');
});
setupBodyComp();render();

$('#exportBackup').addEventListener('click',()=>{
  const backup={format:'liftverse-backup',version:1,exportedAt:new Date().toISOString(),data:state};
  const blob=new Blob([JSON.stringify(backup,null,2)],{type:'application/json'}),url=URL.createObjectURL(blob),link=document.createElement('a');
  link.href=url;link.download=`liftverse-backup-${todayISO()}.json`;document.body.append(link);link.click();link.remove();setTimeout(()=>URL.revokeObjectURL(url),1000);showToast('Backup downloaded to this device.');
});
$('#importBackup').addEventListener('click',()=>$('#backupFile').click());
$('#backupFile').addEventListener('change',async event=>{
  const input=event.currentTarget,file=input.files?.[0];if(!file)return;
  try{
    const parsed=JSON.parse(await file.text()),incoming=parsed?.data||parsed;
    if(!incoming||!Array.isArray(incoming.workouts)||!Array.isArray(incoming.goals)||!Array.isArray(incoming.weights))throw new Error('This file is not a Liftverse backup.');
    if(!window.confirm('Import this backup and replace the Liftverse data currently stored in this browser?'))return;
    state={workouts:incoming.workouts,goals:incoming.goals,weights:incoming.weights,bodyComp:incoming.bodyComp||null,quotePersonality:incoming.quotePersonality||'Surprise me',profileName:incoming.profileName||'Athlete',revivesUsed:Number(incoming.revivesUsed||0),revivedDays:Array.isArray(incoming.revivedDays)?incoming.revivedDays:[]};
    save();showToast('Backup imported.');
  }catch(error){showToast(error.message==='This file is not a Liftverse backup.'?error.message:'Could not read that backup file.');}
  finally{input.value='';}
});

let deferredInstallPrompt=null;
let reloadingForServiceWorker=false;
const installButton=$('#installApp');
const isStandalone=window.matchMedia('(display-mode: standalone)').matches||window.navigator.standalone===true;
if(isStandalone)installButton.hidden=true;
window.addEventListener('beforeinstallprompt',event=>{
  event.preventDefault();deferredInstallPrompt=event;
});
window.addEventListener('appinstalled',()=>{deferredInstallPrompt=null;installButton.hidden=true;showToast('Liftverse installed.');});
installButton.addEventListener('click',async()=>{
  if(deferredInstallPrompt){
    const promptEvent=deferredInstallPrompt;deferredInstallPrompt=null;await promptEvent.prompt();
    const choice=await promptEvent.userChoice;if(choice.outcome==='accepted')installButton.hidden=true;
    return;
  }
  $('#installGuideDialog').showModal();
});
if('serviceWorker' in navigator){
  navigator.serviceWorker.addEventListener('controllerchange',()=>{
    if(reloadingForServiceWorker)return;reloadingForServiceWorker=true;window.location.reload();
  });
  window.addEventListener('load',()=>{
    navigator.serviceWorker.register('./service-worker.js',{updateViaCache:'none'})
      .then(registration=>registration.update())
      .catch(()=>{});
  });
}

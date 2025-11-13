const LS_KEY = "music_rise_save_v20";

const COUNTRIES = [
  { code:"BR", name:"Brasil", flag:"🇧🇷", states:["SP","RJ","MG","BA","RS","SC","PR","PE","CE","PA","AM","DF"] },
  { code:"US", name:"United States", flag:"🇺🇸", states:["CA","NY","TX","FL","WA","IL","GA"] },
  { code:"GB", name:"United Kingdom", flag:"🇬🇧", states:["England","Scotland","Wales","N. Ireland"] },
  { code:"PT", name:"Portugal", flag:"🇵🇹", states:["Lisboa","Porto","Setúbal","Braga","Coimbra"] },
];
const GENRES = ["Pop","Trap","Funk","Sertanejo","Gospel","Rock","MPB","Lo-fi","House"];

// Fases da carreira / cenários cinematográficos
const STAGES = [
  { id:"home", name:"Home Studio", minFans:0, blurb:"Laptop, mic básico e muita criatividade.",
    layers:[
      "https://images.unsplash.com/photo-1511379938547-c1f69419868d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1517059224940-d4af9eec41e5?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511379938547-9b26f0d2a615?q=80&w=1600&auto=format&fit=crop"
    ]},
  { id:"indieStudio", name:"Indie Studio", minFans:1000, blurb:"Equipamentos melhores e primeiros singles sérios.",
    layers:[
      "https://images.unsplash.com/photo-1511671782779-c97d3d27a1d4?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1513863329455-6a59b73b16ee?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1600&auto=format&fit=crop"
    ]},
  { id:"proStudio", name:"Pro Studio", minFans:10000, blurb:"Grandes salas, engenharia de ponta, som polido.",
    layers:[
      "https://images.unsplash.com/photo-1517430816045-df4b7de11d1d?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1461782296612-3610270f78e1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?q=80&w=1600&auto=format&fit=crop"
    ]},
  { id:"indieLabel", name:"Selo Indie", minFans:25000, blurb:"Apoio de selo, press e colaborações criativas.",
    layers:[
      "https://images.unsplash.com/photo-1506157786151-b8491531f063?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506157726363-1e4d1a17f46f?q=80&w=1600&auto=format&fit=crop"
    ]},
  { id:"major", name:"Major Label", minFans:60000, blurb:"Orçamentos grandes, alcance global, riscos maiores.",
    layers:[
      "https://images.unsplash.com/photo-1519750783826-e2420f4d687f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483412269385-824e631920d8?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?q=80&w=1600&auto=format&fit=crop"
    ]},
  { id:"arena", name:"Arena Star", minFans:150000, blurb:"Turnês em arenas, hits nas paradas, legado.",
    layers:[
      "https://images.unsplash.com/photo-1518609571773-39b7d303a86f?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1483412033650-1015ddeb83d1?q=80&w=1600&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1506157726363-1e4d1a17f46f?q=80&w=1600&auto=format&fit=crop"
    ]},
];

const STUDIOS = [
  { id:"home", name:"Home Studio", quality:0.4, cost:200, weeks:1 },
  { id:"indie", name:"Indie Studio", quality:0.65, cost:1200, weeks:2 },
  { id:"pro", name:"Pro Studio", quality:0.85, cost:4000, weeks:3 },
];
const PRODUCERS = [
  { id:"prod_pop", name:"Luna Pop", style:"Pop", level:0.8, fee:1500 },
  { id:"prod_trap", name:"808 Marco", style:"Trap", level:0.82, fee:1700 },
  { id:"prod_funk", name:"DJ Favela", style:"Funk", level:0.78, fee:1300 },
  { id:"prod_gospel", name:"Soul Isaac", style:"Gospel", level:0.75, fee:1400 },
];
const MIXERS = [
  {id:"mix1", name:"A. Cohen", level:0.78, fee:800},
  {id:"mix2", name:"B. Lima", level:0.7, fee:600}
];
const MASTERS = [
  {id:"mast1", name:"Studio Sterling", level:0.82, fee:900},
  {id:"mast2", name:"Gold Ear", level:0.76, fee:700}
];

// Tendências simuladas de mercado
const MOCK_TRENDS = {
  genres:{ Pop:0.75, Trap:0.82, Funk:0.78, Sertanejo:0.70, Gospel:0.65, Rock:0.48, MPB:0.50, "Lo-fi":0.55, House:0.60 },
  bpmHotspots:[
    {center:75,width:8,weight:.7},
    {center:100,width:10,weight:.8},
    {center:128,width:12,weight:1.0},
    {center:140,width:10,weight:.6}
  ],
  themes:{
    "Amor & Superação":0.82,
    "Festa & Dança":0.78,
    "Fé & Esperança":0.66,
    "Autoestima":0.72,
    "Protesto social":0.58,
    "Motivacional":0.69
  },
  releaseCadence:{ optimalWeeks:4, penaltyPerWeekDelta:0.04 },
  shortVideoBoost:0.12,
  collabBoost:0.08,
};

// História (arcos e decisões)
const STORY_ARCS = [
  {
    id:"start_struggle",
    name:"Começo Difícil",
    text:"Você está dividindo o tempo entre trabalho, contas e o sonho de viver de música.",
    choices:[
      { id:"work_more", label:"Pegar mais bicos para pagar equipamentos", effects:{ money:+300, energy:-10, mental:-8 } },
      { id:"focus_music", label:"Reduzir bicos e focar no estúdio", effects:{ rep:+2, money:-150, mental:+4 } }
    ]
  },
  {
    id:"first_viral",
    name:"Primeiro viral",
    text:"Uma música sua começa a rodar em vídeos curtos. É a primeira vez que tantas pessoas te ouvem.",
    choices:[
      { id:"ride_trend", label:"Seguir a tendência e repetir a fórmula", effects:{ fans:+800, rep:-2, mental:-4 } },
      { id:"art_first", label:"Arriscar algo mais autoral no próximo single", effects:{ rep:+4, fans:+200, mental:+2 } }
    ]
  },
  {
    id:"label_offer",
    name:"Proposta de Selo",
    text:"Um selo indie te procura com uma proposta de contrato.",
    choices:[
      { id:"sign", label:"Assinar com o selo indie", effects:{ rep:+3, money:+500, mental:-3 }, flagContractHint:true },
      { id:"stay_indie", label:"Continuar independente", effects:{ rep:+1, mental:+5 } }
    ]
  }
];

// Equipe base
const DEFAULT_TEAM = [
  { id:"producer", role:"Produtor(a)", name:"Luna Pop", level:1, relation:50, tag:"Criativa, detalhista" },
  { id:"manager", role:"Manager", name:"Alex Rocha", level:1, relation:40, tag:"Negocia, fecha shows" },
  { id:"social", role:"Social Media", name:"Bia Flux", level:1, relation:60, tag:"Focada em Reels/TikTok" },
];

// Skill tree simples
const SKILLS = {
  artist:[
    { id:"vocals1", name:"Técnica Vocal I", desc:"+5 qualidade de performance", cost:1 },
    { id:"stage1", name:"Stage Presence I", desc:"+5 impacto em shows", cost:1 },
    { id:"versatility1", name:"Versatilidade I", desc:"+3 aceitação fora do seu gênero", cost:1 }
  ],
  biz:[
    { id:"negotiation1", name:"Negociação I", desc:"+5% dinheiro em contratos", cost:1 },
    { id:"marketing1", name:"Marketing Digital I", desc:"+4 aceitação ao usar Shorts/Reels", cost:1 },
    { id:"planning1", name:"Planejamento I", desc:"Menos perda de mental/energia ao trabalhar muito", cost:1 }
  ],
  fans:[
    { id:"story1", name:"Storytelling I", desc:"+3 aceitação em temas profundos", cost:1 },
    { id:"engagement1", name:"Engajamento I", desc:"+5% fãs ganhados por lançamento", cost:1 },
    { id:"community1", name:"Comunidade I", desc:"Fãs leais perdoam um flop", cost:1 }
  ]
};

// Contratos
const CONTRACT_TEMPLATES = [
  { id:"indie_fair", name:"Selo Indie Justo", type:"Indie", cut:0.18, advance:3000, albums:1, marketing:"Médio", fanBonus:0.05 },
  { id:"indie_risky", name:"Selo Indie 360", type:"Indie 360", cut:0.32, advance:6000, albums:2, marketing:"Alto", fanBonus:0.12 },
  { id:"major_heavy", name:"Major Tradicional", type:"Major", cut:0.45, advance:20000, albums:3, marketing:"Muito alto", fanBonus:0.18 }
];

// Rival base
const DEFAULT_RIVAL = {
  name:"Neon Echo",
  style:"Pop / Eletrônico",
  fans:8000,
  tension:30 // 0-100
};

let save = null;
let trendsData = MOCK_TRENDS;
let startState = { mode:"Solo", name:"Artista", country:"BR", state:"SP", genre:"Pop" };

const $ = sel => document.querySelector(sel);
const $$ = sel => Array.from(document.querySelectorAll(sel));
const clamp01 = x => Math.max(0,Math.min(1,x));
const money = v => "R$ "+(Math.round(v)).toLocaleString("pt-BR");

// ========= SAVE / INIT =========
function loadSave(){
  try{
    const raw = localStorage.getItem(LS_KEY);
    return raw? JSON.parse(raw): null;
  }catch{ return null; }
}
function persist(){
  try{
    localStorage.setItem(LS_KEY, JSON.stringify(save));
    showToast("Progresso salvo.");
  }catch{}
}

function defaultObjectives(){
  return [
    {id:"obj_quality75", label:"Grave uma música com qualidade ≥ 75.", done:false},
    {id:"obj_5kfans", label:"Alcance 5.000 fãs.", done:false},
    {id:"obj_3launch", label:"Lance 3 singles.", done:false},
    {id:"obj_first_show", label:"Faça um show em teatro ou arena.", done:false}
  ];
}

function defaultSave(){
  return {
    player:{
      mode:startState.mode,
      name:startState.name,
      country:startState.country,
      state:startState.state,
      genre:startState.genre,
      level:1,
      xp:0,
      fans:500,
      reputation:10,
      money:1000,
      energy:100,
      mental:100,
      weeksSinceLast:4,
      week:1,
      year:1,
      avatar:"https://images.unsplash.com/photo-1525182008055-f88b95ff7980?q=80&w=400&auto=format&fit=crop"
    },
    songs:[],
    launches:0,
    objectives:defaultObjectives(),
    premium:false,
    story:{
      currentIndex:0,
      resolved:[],
    },
    team:JSON.parse(JSON.stringify(DEFAULT_TEAM)),
    skillsUnlocked:[],
    skillPoints:0,
    contract:null,
    rival:JSON.parse(JSON.stringify(DEFAULT_RIVAL)),
    awards:[]
  };
}

// ========= STAGE / HERO =========
function stageByFans(fans){
  let cur = STAGES[0];
  STAGES.forEach(s=>{if(fans>=s.minFans)cur=s});
  return cur;
}
function setHero(fans){
  const s = stageByFans(fans);
  $("#stage-name").textContent=s.name;
  $("#stage-blurb").textContent=s.blurb;
  const [b,m,f]=s.layers;
  $("#hero-back").style.backgroundImage=`url('${b}')`;
  $("#hero-mid").style.backgroundImage=`url('${m}')`;
  $("#hero-front").style.backgroundImage=`url('${f}')`;
  const icons=$("#stage-icons");
  icons.innerHTML="";
  STAGES.forEach(st=>{
    const span=document.createElement("span");
    if(fans>=st.minFans) span.classList.add("active");
    icons.appendChild(span);
  });
  let current=STAGES[0], nextStage=null;
  for(const st of STAGES){if(fans>=st.minFans)current=st;}
  for(const st of STAGES){if(st.minFans>current.minFans){nextStage=st;break;}}
  const bar=$("#stage-progress");
  if(!nextStage){bar.style.width="100%";return;}
  const spanFans = nextStage.minFans-current.minFans;
  const rel = fans-current.minFans;
  const pct = clamp01(rel/spanFans)*100;
  bar.style.width = pct+"%";
}

function advanceTime(weeks){
  const p=save.player;
  p.week += weeks;
  p.weeksSinceLast += weeks;
  while(p.week>52){p.week-=52;p.year++;}
}

// ========= OBJETIVOS & AWARDS =========
function checkObjectives(){
  const p=save.player;
  const objs=save.objectives;
  objs.forEach(o=>{
    if(o.id==="obj_quality75"){
      if(save.songs.some(s=>s.qualidadeGravacao>=75))o.done=true;
    }else if(o.id==="obj_5kfans"){
      if(p.fans>=5000)o.done=true;
    }else if(o.id==="obj_3launch"){
      if(save.launches>=3)o.done=true;
    }else if(o.id==="obj_first_show"){
      if(save.awards.includes("Primeiro Show Grande"))o.done=true;
    }
  });
  updateAwards();
}
function renderObjectives(){
  const box=$("#obj-list");
  const objs=save.objectives;
  box.innerHTML = objs.map(o=>
    `<div class="obj ${o.done?'done':''}">
       <div class="obj-bullet"></div>
       <div class="obj-label">${o.label}<span>${o.done?'Concluído':'Em progresso'}</span></div>
     </div>`
  ).join("");
  const next=objs.find(o=>!o.done) || objs[objs.length-1];
  $("#milestone-text").textContent=next.label;
}

function updateAwards(){
  const p = save.player;
  const awards = new Set(save.awards);

  if(p.fans>=10000) awards.add("Revelação Nacional");
  if(p.fans>=50000 && p.reputation>=30) awards.add("Headliner de Festival");
  if(p.fans>=100000 && save.launches>=10) awards.add("Ícone da Geração");
  if(p.mental>=90 && p.week>52) awards.add("Equilíbrio Raro");
  // show grande
  if(!save.awards.includes("Primeiro Show Grande") && p.fans>=3000){
    // setado quando tocar teatro/arena em playShow
  }

  save.awards = Array.from(awards);
}

function renderAwards(){
  const box=$("#award-list");
  if(!save.awards.length){
    box.innerHTML = `<div class="sub">Nenhum prêmio conquistado ainda. Continue construindo sua história.</div>`;
    return;
  }
  box.innerHTML = save.awards.map(a=>
    `<div class="item">
       <div><b>${a}</b><div class="sub">Marco importante na sua carreira.</div></div>
     </div>`
  ).join("");
}

// ========= TOAST & EVENTOS =========
function showToast(msg){
  const t=$("#toast");t.textContent=msg;t.classList.add("show");
  setTimeout(()=>t.classList.remove("show"),1200);
}
function showEvent(title,body,tag,impact){
  $("#event-title").textContent=title;
  $("#event-body").textContent=body;
  $("#event-tag").textContent=tag;
  $("#event-impact").textContent=impact;
  $("#event").classList.add("show");
  setTimeout(()=>$("#event").classList.remove("show"),7000);
}
function hideEvent(){ $("#event").classList.remove("show"); }

// ========= STORY =========
function renderStory(){
  const s = save.story;
  const arc = STORY_ARCS[s.currentIndex] || STORY_ARCS[STORY_ARCS.length-1];
  $("#story-text").textContent = arc.text;
  $("#story-summary").innerHTML = `Você está na fase: <b>${arc.name}</b>.`;

  const box=$("#story-choices");
  box.innerHTML = "";
  arc.choices.forEach(ch=>{
    const btn=document.createElement("button");
    btn.className="btn small ghost story-choice-btn";
    btn.textContent=ch.label;
    btn.onclick = ()=> chooseStory(ch, arc);
    box.appendChild(btn);
  });
}

function chooseStory(choice, arc){
  const p=save.player;
  const eff = choice.effects || {};
  if(eff.money)p.money=Math.max(0,p.money+eff.money);
  if(eff.energy)p.energy=clamp01(p.energy+eff.energy||p.energy)/1*100;
  if(eff.mental)p.mental=clamp01(p.mental+eff.mental||p.mental)/1*100;
  if(eff.rep)p.reputation=Math.max(0,p.reputation+eff.rep);
  if(eff.fans)p.fans=Math.max(0,p.fans+eff.fans);
  if(choice.flagContractHint){
    showEvent(
      "Olho na indústria",
      "Essa decisão abriu portas para contratos futuros. Fique atento às propostas em Contratos.",
      "Indústria",
      "Impacto: novas oportunidades."
    );
  }
  save.story.resolved.push(arc.id);
  save.story.currentIndex = Math.min(save.story.currentIndex+1, STORY_ARCS.length-1);
  gainXP(15);
  advanceTime(1);
  persist();
  syncUI();
  renderStory();
}

// ========= SKILLS =========
function renderSkills(){
  $("#skill-points").textContent = save.skillPoints;

  function renderGroup(list, containerId){
    const box = $(containerId);
    box.innerHTML = "";
    list.forEach(sk=>{
      const unlocked = save.skillsUnlocked.includes(sk.id);
      const item=document.createElement("div");
      item.className="skill-item"+(unlocked?"":" locked");
      item.innerHTML = `
        <div>
          <div class="skill-name">${sk.name}</div>
          <div class="skill-tag">${sk.desc}</div>
        </div>
        <div>
          <span class="badge"><span class="badge-dot"></span>${sk.cost} pt</span>
          ${unlocked?'<div class="sub small">Ativo</div>':'<button class="btn small ghost">Desbloquear</button>'}
        </div>
      `;
      if(!unlocked){
        const btn=item.querySelector("button");
        btn.onclick=()=>{
          unlockSkill(sk);
        };
      }
      box.appendChild(item);
    });
  }

  renderGroup(SKILLS.artist,"#skills-artist");
  renderGroup(SKILLS.biz,"#skills-biz");
  renderGroup(SKILLS.fans,"#skills-fans");
}

function unlockSkill(sk){
  if(save.skillsUnlocked.includes(sk.id))return;
  if(save.skillPoints < sk.cost){
    showToast("Pontos insuficientes.");
    return;
  }
  save.skillPoints -= sk.cost;
  save.skillsUnlocked.push(sk.id);
  showEvent(
    "Nova habilidade",
    `Você desbloqueou: ${sk.name}`,
    "Skill",
    "Impacto: estatísticas ocultas melhoradas."
  );
  persist();
  renderSkills();
  syncUI();
}

function gainXP(amount){
  const p=save.player;
  p.xp += amount;
  while(p.xp>=100){
    p.xp-=100;
    p.level++;
    save.skillPoints++;
    showEvent(
      "Level Up",
      "Você subiu de nível! Ganhou 1 ponto de skill para distribuir.",
      "Evolução",
      `Nível atual: ${p.level}`
    );
  }
}

// ========= EQUIPE =========
function renderTeam(){
  const box=$("#team-list");
  box.innerHTML = save.team.map(m=>
    `<div class="team-card">
       <div>
         <b>${m.role}</b> — ${m.name}
         <div class="team-meta">Nível ${m.level} • Relação ${m.relation}%</div>
         <div class="team-meta">${m.tag}</div>
       </div>
       <button class="btn small ghost" onclick="spendTimeWith('${m.id}')">Fortalecer laço</button>
     </div>`
  ).join("");
}

function spendTimeWith(id){
  const m = save.team.find(t=>t.id===id);
  if(!m)return;
  const p=save.player;
  if(p.energy<10 || p.mental<15){
    showToast("Você está exausto. Vá em Saúde Mental primeiro.");
    return;
  }
  p.energy=Math.max(0,p.energy-10);
  p.mental=clamp01((p.mental+8)/100)*100;
  m.relation = Math.min(100,m.relation+8);
  if(m.relation>=80 && Math.random()<0.3){
    m.level++;
    showEvent(
      "Química em estúdio",
      `${m.name} está em sintonia com você. As produções devem melhorar.`,
      "Equipe",
      `Nível de ${m.role}: ${m.level}`
    );
  }
  gainXP(8);
  advanceTime(1);
  persist();
  syncUI();
  renderTeam();
}

// ========= COMPOR / GRAVAR / LANÇAR =========
function syncSongsUI(){
  const list=$("#song-list");
  list.innerHTML = save.songs.map(s=>
    `<div class="item">
       <div>
         <b>${s.title}</b>
         <div class="sub">${s.genre} · ${s.bpm} BPM · ${s.theme} · ${s.status}</div>
       </div>
       <div class="sub" style="text-align:right">
         Letra ${s.letraQualidade} · Arr ${s.arranjo} · Perf ${s.performance}<br>
         Grav ${s.qualidadeGravacao||0} · Aceit ${s.aceitacao||0}
       </div>
     </div>`
  ).join("") || `<p class="sub">Sem demos ainda.</p>`;
  $("#rec-song").innerHTML = save.songs.map(s=>`<option value="${s.id}">${s.title}</option>`).join("");
  $("#rel-song").innerHTML = $("#rec-song").innerHTML;
}

function addSong(){
  const title=$("#song-title").value || `Demo ${save.songs.length+1}`;
  const bpm=+$("#song-bpm").value || 100;
  const theme=$("#song-theme").value;
  const lyrics=$("#song-lyrics").value.trim();
  const arr=+$("#song-arr").value;
  const perf=+$("#song-perf").value;
  const letra=Math.min(100,50+Math.round((lyrics.length||0)/40));
  const song={
    id:crypto.randomUUID(),
    title,
    genre:save.player.genre,
    bpm,
    theme,
    letraQualidade:letra,
    arranjo:arr,
    performance:perf,
    qualidadeGravacao:0,
    aceitacao:0,
    status:"Composição"
  };
  save.songs.push(song);
  gainXP(10);
  advanceTime(1);
  persist();
  checkObjectives();
  syncUI();
  syncSongsUI();
  goTo('#record');
}

function selectFill(sel,arr,labelFn){
  sel.innerHTML = arr.map(o=>`<option value="${o.id}">${o.name}${labelFn? " "+labelFn(o):""}</option>`).join("");
}

function recSummary(){
  const st=STUDIOS.find(x=>x.id===$("#rec-studio").value);
  const pr=PRODUCERS.find(x=>x.id===$("#rec-producer").value);
  const mx=MIXERS.find(x=>x.id===$("#rec-mix").value);
  const ms=MASTERS.find(x=>x.id===$("#rec-master").value);
  const chem=pr.style===save.player.genre?0.1:0;
  const teamBoost = (save.team.find(t=>t.id==="producer")?.level || 1)*0.02;
  const base=0.35*(pr.level||.6)+0.2*(st.quality||.4)+0.15*(mx.level||.6)+0.1*(ms.level||.6)+0.1*(.7)+0.1*(chem+teamBoost)+0.1*(.6);
  const q=Math.round(clamp01(base)*100);
  const cost=st.cost+pr.fee+mx.fee+ms.fee;
  const weeks=st.weeks;
  $("#rec-summary").textContent=`Qualidade: ${q} / Custo: ${money(cost)} / Semanas: ${weeks}`;
  return {q,cost,weeks};
}

function doRecord(){
  const sel=$("#rec-song").value;
  if(!sel){alert("Nenhuma demo disponível.");return;}
  const {q,cost,weeks}=recSummary();
  const song=save.songs.find(s=>s.id===sel);
  const p=save.player;
  if(p.money < cost){
    showToast("Dinheiro insuficiente para essa sessão.");
    return;
  }
  song.qualidadeGravacao=q;
  song.status="Pronta para lançamento";
  p.money=Math.max(0,p.money-cost);
  p.energy=Math.max(0,p.energy-15);
  p.mental=Math.max(0,p.mental-5);
  gainXP(20);
  advanceTime(weeks);
  persist();
  checkObjectives();
  syncUI();
  syncSongsUI();
  goTo('#release');
}

// ========= TENDÊNCIAS / ACEITAÇÃO =========
function scoreBpm(bpm){
  const arr=trendsData.bpmHotspots;
  const s=arr.reduce((best,h)=>{
    const dist=Math.abs(bpm-h.center);
    const norm=clamp01(1-(dist/h.width));
    const weighted=norm*h.weight;
    return Math.max(best,weighted);
  },0);
  return clamp01(s);
}
function computeAcceptance({genre,bpm,theme,weeksSinceLast,strategy}){
  const T=trendsData;
  const W={genre:0.32,bpm:0.22,theme:0.24,cadence:0.12,marketing:0.10};
  const g=T.genres[genre] ?? 0.5;
  const b=scoreBpm(Number(bpm||100));
  const t=T.themes[theme] ?? 0.5;
  const c=clamp01(1-Math.abs((weeksSinceLast||4)-T.releaseCadence.optimalWeeks)*T.releaseCadence.penaltyPerWeekDelta);
  let m=0.5;
  if(strategy.includes("Shorts/Reels"))m+=T.shortVideoBoost;
  if(strategy.includes("Feat/Collab"))m+=T.collabBoost;
  // skill buffs
  if(save.skillsUnlocked.includes("marketing1"))m+=0.04;
  if(save.skillsUnlocked.includes("story1") && theme!=="Festa & Dança")t+=0.03;
  m=clamp01(m);
  // mental/energia peso
  const p=save.player;
  const mentalFactor = clamp01(p.mental/100);
  const energyFactor = clamp01(p.energy/100);
  const acceptance=clamp01(g*W.genre+b*W.bpm+t*W.theme*c*W.cadence+m*W.marketing)*mentalFactor*0.5 + energyFactor*0.1 + 0.4;
  const noise=(Math.random()-0.5)*0.06;
  return Math.round(clamp01(acceptance+noise)*100);
}

async function fetchTrendsLive(){
  if(!$("#rel-live").checked){trendsData=MOCK_TRENDS;return;}
  try{
    const r=await fetch("/api/trends",{cache:"no-store"});
    if(r.ok){trendsData=await r.json();}else{trendsData=MOCK_TRENDS;}
  }catch{trendsData=MOCK_TRENDS;}
}

function launchEvent(score){
  const p=save.player;
  if(score>=80){
    const fansBoost=Math.round(p.fans*0.07)+1000;
    p.fans += fansBoost;
    const extra=money(fansBoost*3);
    p.money += fansBoost*3;
    showEvent(
      "Playlist gigante!",
      "Sua faixa entrou em playlists editoriais e viralizou fortemente.",
      "Hype",
      `Impacto: +${fansBoost.toLocaleString("pt-BR")} fãs, ${extra}`
    );
  }else if(score>=60){
    showEvent(
      "Crítica positiva",
      "Blogs e fãs elogiam a autenticidade da música. Nada explosivo, mas sólido.",
      "Crítica",
      "Impacto: crescimento orgânico estável."
    );
  }else{
    p.reputation=Math.max(0,p.reputation-1);
    if(save.skillsUnlocked.includes("community1")){
      showEvent(
        "Fãs leais seguram",
        "O single não andou bem, mas seus fãs mais fiéis continuam apoiando.",
        "Comunidade",
        "Impacto: reputação pouco afetada."
      );
    }else{
      showEvent(
        "Lançamento frio",
        "O single não encontrou o público. Talvez seja hora de revisar tema, BPM ou estratégia.",
        "Alerta",
        "Impacto: reputação levemente abalada."
      );
    }
  }
}

async function launch(){
  await fetchTrendsLive();
  const id=$("#rel-song").value;
  if(!id){alert("Nenhuma faixa.");return;}
  const s=save.songs.find(x=>x.id===id);
  if(!s || !s.qualidadeGravacao){
    showToast("Grave a faixa antes de lançar.");
    return;
  }
  const p=save.player;
  const weeks=+$("#rel-weeks").value || p.weeksSinceLast;
  const strategy=[...document.querySelectorAll("#rel-strats .btn.gold")].map(b=>b.textContent);
  const strat=[...strategy];
  // feat com rival?
  if(save.rival && save.rival.tension<20 && Math.random()<0.3){
    strat.push("Feat/Collab");
  }
  const score=computeAcceptance({genre:s.genre,bpm:s.bpm,theme:s.theme,weeksSinceLast:weeks,strategy:strat});
  s.aceitacao=score;
  s.status="Lançado";
  const rawFans=(score-50)*25;
  let deltaFans=Math.round(rawFans);
  if(save.skillsUnlocked.includes("engagement1")) deltaFans = Math.round(deltaFans*1.05);
  p.fans=Math.max(0,p.fans+deltaFans);
  const baseCash=Math.max(0,Math.round(score*60));
  let cash = baseCash;
  if(save.contract){
    const ct = save.contract;
    const artistCut = (1-ct.cut);
    cash = Math.round(baseCash*artistCut);
    deltaFans = Math.round(deltaFans*(1+ct.fanBonus));
  }
  p.money += cash;
  p.weeksSinceLast=0;
  save.launches++;
  p.energy=Math.max(0,p.energy-15);
  p.mental=Math.max(0,p.mental-8);
  $("#rel-score").textContent=`Aceitação estimada: ${score} / 100`;
  launchEvent(score);
  gainXP(25);
  advanceTime(1);
  checkObjectives();
  persist();
  syncUI();
  syncSongsUI();
}

// ========= SHOWS =========
function showBaseMultiplier(type){
  switch(type){
    case "bar": return 0.5;
    case "club": return 0.8;
    case "theater": return 1.1;
    case "arena": return 1.4;
    default: return 1;
  }
}
function playShow(type){
  const p=save.player;
  if(p.energy<20 || p.mental<30){
    $("#show-result").textContent="Você está exausto. Cuide primeiro da saúde mental e energia.";
    return;
  }
  const performanceSkill = save.skillsUnlocked.includes("stage1")?1.1:1;
  const fansFactor = Math.log10(p.fans+10); // 0–5
  const base = showBaseMultiplier(type)*performanceSkill*(fansFactor/3);
  const mentalFactor = clamp01(p.mental/100);
  const quality = Math.round(clamp01(base*mentalFactor)*100);
  const newFans = Math.round(quality*2.5);
  p.fans += newFans;
  p.energy = Math.max(0,p.energy-25);
  p.mental = Math.max(0,p.mental-12);
  gainXP(18);
  if((type==="theater" || type==="arena") && !save.awards.includes("Primeiro Show Grande")){
    save.awards.push("Primeiro Show Grande");
  }
  advanceTime(1);
  persist();
  syncUI();
  $("#show-result").textContent = `Show (${type.toUpperCase()}) com impacto ${quality}/100. Você ganhou aproximadamente ${newFans.toLocaleString("pt-BR")} novos fãs.`;
  checkObjectives();
  renderAwards();
}

// ========= SAÚDE MENTAL =========
function doRest(mode){
  const p=save.player;
  let energyGain=0, mentalGain=0, weeks=1;
  if(mode==="light"){ energyGain=15; mentalGain=8; }
  if(mode==="family"){ energyGain=12; mentalGain=14; }
  if(mode==="therapy"){ energyGain=6; mentalGain=22; }
  if(mode==="retreat"){ energyGain=20; mentalGain=26; weeks=2; }
  if(save.skillsUnlocked.includes("planning1")){
    energyGain+=3;mentalGain+=3;
  }
  p.energy = Math.min(100,p.energy+energyGain);
  p.mental = Math.min(100,p.mental+mentalGain);
  advanceTime(weeks);
  gainXP(5);
  persist();
  syncUI();
  $("#mental-result").textContent = `Você tirou um tempo para ${mode === "light" ? "descansar" : mode === "family" ? "estar com a família" : mode === "therapy" ? "cuidar da mente" : "se desconectar"} e recuperou energia e saúde mental.`;
}

// ========= CONTRATOS =========
function renderContracts(){
  const cur = save.contract;
  $("#contract-current").innerHTML = cur
    ? `<b>Contrato atual:</b> ${cur.name} (${cur.type}) • Corte: ${Math.round(cur.cut*100)}% • Álbuns restantes: ${cur.albums}`
    : `Nenhum contrato assinado.`;
  const box=$("#contract-list");
  box.innerHTML = CONTRACT_TEMPLATES.map(ct=>
    `<div class="item">
       <div>
         <b>${ct.name}</b>
         <div class="sub">${ct.type} • Corte da gravadora: ${Math.round(ct.cut*100)}% • Avanço: ${money(ct.advance)}</div>
         <div class="sub">Álbuns: ${ct.albums} • Marketing: ${ct.marketing}</div>
       </div>
       <button class="btn small ghost" onclick="signContract('${ct.id}')">Assinar</button>
     </div>`
  ).join("");
}

function signContract(id){
  const p=save.player;
  const tpl=CONTRACT_TEMPLATES.find(c=>c.id===id);
  if(!tpl)return;
  if(save.contract){
    if(!confirm("Você já tem um contrato. Deseja substituir?"))return;
  }
  save.contract = {...tpl};
  p.money += tpl.advance;
  p.reputation += 3;
  showEvent(
    "Novo contrato",
    `Você assinou com: ${tpl.name}. Use isso com sabedoria.`,
    "Contrato",
    `Avanço recebido: ${money(tpl.advance)}`
  );
  gainXP(20);
  persist();
  renderContracts();
  syncUI();
}

// ========= RIVAL =========
function renderRival(){
  const r=save.rival;
  $("#rival-info").innerHTML = `
    Rival atual: <b>${r.name}</b> (${r.style})<br>
    Fãs: ${r.fans.toLocaleString("pt-BR")} • Tensão: ${r.tension} / 100
  `;
}
function handleRival(action){
  const r=save.rival;
  const p=save.player;
  if(action==="collab"){
    if(r.tension>40){
      showToast("Tensão alta demais para um feat agora.");
      return;
    }
    r.tension = Math.max(0,r.tension-10);
    const newFans = 1200;
    p.fans+=newFans;
    showEvent(
      "Feat inesperado!",
      `Você lançou um feat com ${r.name}. As fanbases se misturaram.`,
      "Colaboração",
      `Impacto: +${newFans.toLocaleString("pt-BR")} fãs, tensão reduzida.`
    );
    gainXP(22);
  }else if(action==="feud"){
    r.tension = Math.min(100,r.tension+15);
    const newFans = 600;
    p.fans += newFans;
    p.reputation = Math.max(0,p.reputation-2);
    showEvent(
      "Treta nas redes",
      `Você entrou em uma treta pública com ${r.name}. Alguns fãs amam, outros detestam.`,
      "Polêmica",
      `Impacto: +${newFans.toLocaleString("pt-BR")} fãs, reputação em risco.`
    );
    gainXP(15);
  }
  advanceTime(1);
  persist();
  syncUI();
  renderRival();
}

// ========= NAV / START =========
function goTo(hash){
  location.hash = hash;
  document.querySelector(hash)?.scrollIntoView({behavior:"smooth",block:"start"});
}

function openStart(){
  const s=$("#start");
  s.style.display="flex";
  const cg=$("#pick-genre"),co=$("#pick-country"),st=$("#pick-state");
  cg.innerHTML=GENRES.map(g=>`<option>${g}</option>`).join("");
  co.innerHTML=COUNTRIES.map(c=>`<option value="${c.code}">${c.flag} ${c.name}</option>`).join("");
  st.innerHTML=COUNTRIES[0].states.map(x=>`<option>${x}</option>`).join("");
  co.onchange=e=>{
    const c=COUNTRIES.find(x=>x.code===e.target.value);
    st.innerHTML=c.states.map(x=>`<option>${x}</option>`).join("");
  };
  document.getElementById("mode-solo").onclick=()=>{startState.mode="Solo";};
  document.getElementById("mode-band").onclick=()=>{startState.mode="Banda";};
}

function startGame(){
  startState.country=$("#pick-country").value;
  startState.state=$("#pick-state").value;
  startState.genre=$("#pick-genre").value;
  startState.name=$("#pick-name").value || "Artista";
  save=defaultSave();
  persist();
  syncUI();
  syncSongsUI();
  renderStory();
  renderTeam();
  renderSkills();
  renderContracts();
  renderRival();
  renderAwards();
  $("#start").style.display="none";
  goTo("#hub");
}

// ========= SYNC GERAL =========
function syncUI(){
  const p=save.player;
  $("#player-name").textContent=(p.name||"Artista")+" — "+p.mode;
  const c=COUNTRIES.find(x=>x.code===p.country)||COUNTRIES[0];
  $("#player-line").textContent=`${p.genre} · ${c.flag} ${p.state}`;
  $("#avatar-img").src=p.avatar;
  const tl=`Semana ${p.week} • Ano ${p.year}`;
  $("#timeline-label").textContent=tl;
  $("#timeline-small").textContent=tl;
  $("#stat-level").textContent="Lv "+p.level;
  $("#stat-fans").textContent=p.fans.toLocaleString("pt-BR");
  $("#stat-rep").textContent=p.reputation;
  $("#stat-money").textContent=money(p.money);
  $("#stat-energy").textContent=p.energy+"%";
  $("#stat-mental").textContent=p.mental+"%";
  $("#song-genre").value=p.genre;
  setHero(p.fans);
  renderObjectives();
  renderAwards();
}

// ========= INIT =========
function init(){
  $("#song-theme").innerHTML=Object.keys(MOCK_TRENDS.themes).map(t=>`<option>${t}</option>`).join("");
  save=loadSave() || defaultSave();
  selectFill($("#rec-studio"),STUDIOS);
  selectFill($("#rec-producer"),PRODUCERS,o=>`(${o.style})`);
  selectFill($("#rec-mix"),MIXERS);
  selectFill($("#rec-master"),MASTERS);
  // Estratégias
  const STRATS=["Shorts/Reels","Lives & Bastidores","Press","Ads em Plataformas"];
  const box=$("#rel-strats");
  STRATS.forEach(name=>{
    const b=document.createElement("button");
    b.className="btn small ghost";
    b.textContent=name;
    b.onclick=()=>{
      const on=b.classList.contains("gold");
      b.classList.toggle("gold",!on);
      b.classList.toggle("ghost",on);
    };
    box.appendChild(b);
  });
  // Primeira sync
  syncUI();
  syncSongsUI();
  renderStory();
  renderTeam();
  renderSkills();
  renderContracts();
  renderRival();
  recSummary();
  if(!location.hash)location.hash="#hub";
}

document.addEventListener("DOMContentLoaded", init);

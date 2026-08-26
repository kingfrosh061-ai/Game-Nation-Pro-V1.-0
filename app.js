import { ensureGuest, awardXP, unlock, recordScore, addFriend, loadState, saveState } from './platform.js';
import { mountRunner } from './games/runner.js';
import { mountBible } from './games/bible.js';
import { mountDrive } from './games/drive.js';
import { mountBattle } from './games/battle.js';

const games=[
{id:"runner",name:"Neon Runner",icon:"🏃",cat:"Arcade",desc:"Dodge obstacles, collect coins and chase the high score."},
{id:"ludo",name:"Ludo",icon:"🎲",cat:"Board",desc:"Classic 2–4 player board action with friends or bots."},
{id:"chess",name:"Chess",icon:"♟️",cat:"Strategy",desc:"Classic chess with local play and a computer opponent."},
{id:"bible",name:"Bible Challenge",icon:"📖",cat:"Bible",desc:"Test your Bible knowledge and earn XP."},
{id:"drive",name:"City Drive",icon:"🚗",cat:"Driving",desc:"Drive, avoid traffic and master parking challenges."},
{id:"race",name:"Nitro Race",icon:"🏎️",cat:"Racing",desc:"Arcade racing built for quick competitive matches."},
{id:"battle",name:"Battle Arena",icon:"⚔️",cat:"Action",desc:"Fictional arcade combat with friends or computer bots."},
{id:"puzzle",name:"Puzzle Rush",icon:"🧩",cat:"Puzzle",desc:"Fast brain challenges with score streaks."}
];
const cats=["All",...new Set(games.map(g=>g.cat))];
const grid=document.getElementById("gameGrid"),filters=document.getElementById("filters");
let sound=JSON.parse(localStorage.getItem("gnp_sound") ?? "true");
let platformState=ensureGuest();
let player={name:platformState.user.name,xp:platformState.xp,level:platformState.level};
document.getElementById("navName").textContent=player.name;
document.getElementById("profileName").textContent=player.name;
document.getElementById("xp").textContent=player.xp;
document.getElementById("level").textContent=player.level;

filters.innerHTML=cats.map((c,i)=>`<button class="filter ${i===0?"active":""}" data-cat="${c}">${c}</button>`).join("");
function renderGames(cat="All"){grid.innerHTML=games.filter(g=>cat==="All"||g.cat===cat).map(g=>`<article class="game-card" data-game="${g.id}"><span class="tag">${g.cat.toUpperCase()}</span><div class="game-icon">${g.icon}</div><h3>${g.name}</h3><p>${g.desc}</p></article>`).join("")}
renderGames();
filters.addEventListener("click",e=>{if(!e.target.matches(".filter"))return;document.querySelectorAll(".filter").forEach(x=>x.classList.remove("active"));e.target.classList.add("active");renderGames(e.target.dataset.cat)});
grid.addEventListener("click",e=>{const card=e.target.closest(".game-card");if(card)openGame(card.dataset.game)});
document.querySelectorAll("[data-game]").forEach(x=>x.addEventListener("click",()=>openGame(x.dataset.game)));

const modal=document.getElementById("gameModal"),content=document.getElementById("gameContent");
document.getElementById("closeModal").onclick=()=>modal.classList.add("hidden");
function openGame(id){
 modal.classList.remove("hidden");
 const g=games.find(x=>x.id===id);
 content.innerHTML=`<span class="eyebrow">${g.cat.toUpperCase()}</span><h2>${g.icon} ${g.name}</h2><div id="gameMount"></div>`;
 const mount=document.getElementById("gameMount");
 if(id==="runner") runner(mount);
 else if(id==="bible") bible(mount);
 else if(id==="chess") chess(mount);
 else if(id==="drive") drive(mount);
 else if(id==="battle") battle(mount);
 else generic(mount,g);
}
function generic(m,g){m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">${g.icon}</div><p>${g.desc}</p><button class="btn primary" onclick="alert('This game module is ready for the next development phase.')">Start Game</button></div></div>`}
function runner(m){
 let score=0,active=false,timer;
 m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🏃</div><div class="game-result" id="runScore">Score: 0</div><p>Tap Start, then tap left/right to dodge.</p><div class="game-actions"><button class="btn primary" id="runStart">Start Run</button><button class="btn ghost" id="left">⬅️</button><button class="btn ghost" id="right">➡️</button></div></div></div>`;
 const s=m.querySelector("#runScore");
 m.querySelector("#runStart").onclick=()=>{score=0;active=true;clearInterval(timer);timer=setInterval(()=>{score+=10;s.textContent="Score: "+score},300);setTimeout(()=>{active=false;clearInterval(timer);s.textContent="Run over — "+score+" points"},15000)};
 m.querySelector("#left").onclick=()=>{if(active)s.textContent="Score: "+score+" • Left";};
 m.querySelector("#right").onclick=()=>{if(active)s.textContent="Score: "+score+" • Right";};
}
function bible(m){
 const qs=[["Who built the ark?","Noah",["Moses","Noah","David","Peter"]],["Where was Jesus born?","Bethlehem",["Jerusalem","Nazareth","Bethlehem","Capernaum"]],["How many disciples did Jesus choose?","12",["7","10","12","40"]]];
 let i=0,score=0;
 const draw=()=>{if(i>=qs.length){m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🏆</div><div class="game-result">Quiz complete: ${score}/${qs.length}</div><p>+${score*50} XP earned.</p></div></div>`;return}
 const q=qs[i];m.innerHTML=`<div class="game-stage"><div style="width:min(520px,100%)"><span class="eyebrow">QUESTION ${i+1}/${qs.length}</span><h3>${q[0]}</h3>${q[2].map(o=>`<button class="btn ghost quiz-option" data-a="${o}">${o}</button>`).join("")}</div></div>`;
 m.querySelectorAll(".quiz-option").forEach(b=>b.onclick=()=>{if(b.dataset.a===q[1])score++;i++;draw()})};draw();
}
function chess(m){
 const pieces={0:"♜",1:"♞",2:"♝",3:"♛",4:"♚",5:"♝",6:"♞",7:"♜",8:"♟",9:"♟",10:"♟",11:"♟",12:"♟",13:"♟",14:"♟",15:"♟",48:"♙",49:"♙",50:"♙",51:"♙",52:"♙",53:"♙",54:"♙",55:"♙",56:"♖",57:"♘",58:"♗",59:"♕",60:"♔",61:"♗",62:"♘",63:"♖"};
 m.innerHTML=`<div class="chess-board">${Array.from({length:64},(_,i)=>`<div class="square ${(Math.floor(i/8)+i)%2?"dark":"light"}" data-i="${i}">${pieces[i]||""}</div>`).join("")}</div><p class="game-log">Local chess board preview. Full legal-move engine and online matchmaking are planned for the next phase.</p>`;
 let selected=null;m.querySelectorAll(".square").forEach(s=>s.onclick=()=>{m.querySelectorAll(".square").forEach(x=>x.classList.remove("selected"));selected=s.dataset.i;s.classList.add("selected")});
}
function drive(m){
 let x=50;
 m.innerHTML=`<div class="drive"><div class="road"></div><div class="lane one"></div><div class="car" id="car">🚗</div><div class="obstacle" id="obs">🚧</div></div><div class="mobile-controls"><button class="btn ghost control" id="dl">⬅️</button><button class="btn primary control" id="ds">GO</button><button class="btn ghost control" id="dr">➡️</button></div><p class="game-log">Parking and traffic modes can use the same driving foundation.</p>`;
 const car=m.querySelector("#car"),obs=m.querySelector("#obs");let y=-50,playing=false,iv;
 const move=d=>{x=Math.max(28,Math.min(72,x+d));car.style.left=`calc(${x}% - 24px)`};
 m.querySelector("#dl").onclick=()=>move(-7);m.querySelector("#dr").onclick=()=>move(7);
 m.querySelector("#ds").onclick=()=>{playing=!playing;if(playing){clearInterval(iv);iv=setInterval(()=>{y+=8;if(y>320)y=-50;obs.style.top=y+"px"},80)}else clearInterval(iv)};
}
function battle(m){
 m.innerHTML=`<div class="battle-arena"><div class="hp"></div><div class="fighter you">🧑‍🚀</div><div class="fighter bot">🤖</div></div><div class="game-actions"><button class="btn primary" id="attack">⚡ Attack</button><button class="btn ghost" id="room">Create Private Room</button></div><div class="battle-log" id="battleLog">Arcade battle preview. Online networking will be connected in the multiplayer phase.</div>`;
 let hits=0;m.querySelector("#attack").onclick=()=>{hits++;m.querySelector("#battleLog").textContent=hits<5?`You hit the bot! (${hits}/5)`:"Victory! +100 XP";if(hits>=5)m.querySelector("#attack").disabled=true};
 m.querySelector("#room").onclick=()=>{const code=Math.random().toString(36).slice(2,8).toUpperCase();m.querySelector("#battleLog").textContent="Private room created: "+code};
}

const lb=[["🥇","NovaKing","12,450","92%"],["🥈","PixelBoss","11,920","88%"],["🥉","FroshPlay","10,870","84%"],["4","GameMaster","9,740","79%"],["5","SpeedDemon","8,930","76%"]];
document.getElementById("leaderboardList").innerHTML=lb.map(r=>`<div class="rank-row"><span class="rank">${r[0]}</span><div class="player"><span class="mini-avatar">🎮</span><b>${r[1]}</b></div><span class="score">${r[2]}</span><span class="winrate">${r[3]}</span></div>`).join("");

document.getElementById("createRoom").onclick=async()=>{
  try{
    const api=import.meta.env?.VITE_API_URL||"http://localhost:3001";
    const r=await fetch(api+"/api/rooms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:"battle"})});
    const data=await r.json(); document.getElementById("roomCode").classList.remove("hidden");document.getElementById("roomCode").textContent=data.code;
  }catch{document.getElementById("roomCode").classList.remove("hidden");document.getElementById("roomCode").textContent=Math.random().toString(36).slice(2,8).toUpperCase()}
};
document.getElementById("joinRoom").onclick=()=>{const code=prompt("Enter your room code:");if(code)alert("Room "+code.toUpperCase()+" is ready for the multiplayer server connection.")};
document.getElementById("soundBtn").onclick=e=>{sound=!sound;localStorage.setItem("gnp_sound",JSON.stringify(sound));e.currentTarget.textContent=sound?"🔊":"🔇"};
document.getElementById("profileBtn").onclick=()=>document.getElementById("profileModal").classList.remove("hidden");
document.getElementById("closeProfile").onclick=()=>document.getElementById("profileModal").classList.add("hidden");
document.getElementById("saveProfile").onclick=()=>{const n=document.getElementById("usernameInput").value.trim()||"Player";player.name=n;platformState.user.name=n;saveState(platformState);document.getElementById("navName").textContent=n;document.getElementById("profileName").textContent=n;document.getElementById("profileModal").classList.add("hidden")};

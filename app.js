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
 if(id==="runner") mountRunner(mount);
 else if(id==="bible") mountBible(mount);
 else if(id==="drive") mountDrive(mount);
 else if(id==="battle") mountBattle(mount);
 else if(id==="chess") chess(mount);
 else if(id==="ludo") ludo(mount);
 else if(id==="race") race(mount);
 else if(id==="puzzle") puzzle(mount);
}
function generic(m,g){m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">${g.icon}</div><p>${g.desc}</p><button class="btn primary" onclick="alert('This game module is ready for the next development phase.')">Start Game</button></div></div>`}

function chess(m){
 const pieces={0:"♜",1:"♞",2:"♝",3:"♛",4:"♚",5:"♝",6:"♞",7:"♜",8:"♟",9:"♟",10:"♟",11:"♟",12:"♟",13:"♟",14:"♟",15:"♟",48:"♙",49:"♙",50:"♙",51:"♙",52:"♙",53:"♙",54:"♙",55:"♙",56:"♖",57:"♘",58:"♗",59:"♕",60:"♔",61:"♗",62:"♘",63:"♖"};
 m.innerHTML=`<div class="chess-board">${Array.from({length:64},(_,i)=>`<div class="square ${(Math.floor(i/8)+i)%2?"dark":"light"}" data-i="${i}">${pieces[i]||""}</div>`).join("")}</div><p class="game-log">Tap a piece, then tap a square to move it. This is a simple local board mode.</p>`;
 let selected=null;
 m.querySelectorAll(".square").forEach(s=>s.onclick=()=>{
   if(selected===null){selected=s.dataset.i;s.classList.add("selected");return}
   const from=m.querySelector(`[data-i="${selected}"]`);
   s.textContent=from.textContent; from.textContent=""; from.classList.remove("selected"); selected=null;
 });
}
function ludo(m){
 let pos=0;
 m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🎲</div><div class="game-result" id="ludoResult">Position: 0 / 30</div><button class="btn primary" id="roll">Roll Dice</button><p class="game-log" id="ludoLog">Reach 30 first.</p></div></div>`;
 m.querySelector("#roll").onclick=()=>{
   const roll=Math.floor(Math.random()*6)+1; pos=Math.min(30,pos+roll);
   m.querySelector("#ludoResult").textContent=`Position: ${pos} / 30`;
   m.querySelector("#ludoLog").textContent=pos===30?`🎉 You won! Rolled ${roll}.`:`You rolled ${roll}.`;
 };
}
function race(m){
 let distance=0, timer=null, running=false;
 m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🏎️</div><div class="game-result" id="raceResult">0 m</div><button class="btn primary" id="raceBtn">Start Race</button><p class="game-log">Tap BOOST repeatedly to reach 1000 m.</p><button class="btn ghost" id="boost" disabled>BOOST 🚀</button></div></div>`;
 const result=m.querySelector("#raceResult"),boost=m.querySelector("#boost"),btn=m.querySelector("#raceBtn");
 btn.onclick=()=>{distance=0;running=true;boost.disabled=false;btn.disabled=true;timer=setInterval(()=>{distance+=12;result.textContent=distance+" m";if(distance>=1000){clearInterval(timer);running=false;boost.disabled=true;btn.disabled=false;btn.textContent="Race Again";result.textContent="🏆 1000 m — You Win!"}},300)};
 boost.onclick=()=>{if(running){distance+=35;result.textContent=distance+" m"}};
}
function puzzle(m){
 let target=Math.floor(Math.random()*20)+1, tries=0;
 m.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🧩</div><h3>Guess the number (1–20)</h3><input id="guess" type="number" min="1" max="20" style="padding:12px;border-radius:10px;border:1px solid #333;background:#111624;color:white;width:100%;box-sizing:border-box"><button class="btn primary full" id="check" style="margin-top:12px">Check</button><p class="game-log" id="puzzleLog">You have unlimited tries.</p></div></div>`;
 const input=m.querySelector("#guess"),log=m.querySelector("#puzzleLog");
 m.querySelector("#check").onclick=()=>{const n=Number(input.value);tries++;if(n===target){log.textContent=`🎉 Correct in ${tries} tries!`;m.querySelector("#check").disabled=true}else if(n<target)log.textContent="Too low — try again.";else log.textContent="Too high — try again."};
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

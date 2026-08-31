import {getState,setName,finishGame} from "./platform.js";
import {mountRunner} from "./games/runner.js";
import {mountLudo} from "./games/ludo.js";
import {mountChess} from "./games/chess.js";
import {mountBible} from "./games/bible.js";
import {mountDrive} from "./games/drive.js";
import {mountRace} from "./games/race.js";
import {mountBattle} from "./games/battle.js";
import {mountPuzzle} from "./games/puzzle.js";

const games=[
{id:"runner",name:"Neon Runner",icon:"RUN",cat:"Arcade",desc:"Sprint through a neon city, dodge hazards and collect energy.",a:"#4637a8",b:"#16b6d9"},
{id:"ludo",name:"Ludo",icon:"LUDO",cat:"Board",desc:"Classic 2–4 player board rules with a computer opponent.",a:"#9c314e",b:"#e4a33d"},
{id:"chess",name:"Chess",icon:"CH",cat:"Strategy",desc:"Play legal chess locally against a simple computer.",a:"#534534",b:"#c5a875"},
{id:"bible",name:"Bible Challenge",icon:"BIBLE",cat:"Bible",desc:"Timed scripture quiz with streaks, XP and difficulty.",a:"#304b7a",b:"#57b9d6"},
{id:"drive",name:"City Drive",icon:"DRIVE",cat:"Driving",desc:"Steer through traffic, avoid crashes and beat the clock.",a:"#1d5d55",b:"#6bd18b"},
{id:"race",name:"Nitro Race",icon:"NITRO",cat:"Racing",desc:"Race AI rivals, use nitro and fight for first place.",a:"#8e3b27",b:"#e9b44c"},
{id:"battle",name:"Battle Arena",icon:"BATTLE",cat:"Action",desc:"Top-down arena combat against bots with health and score.",a:"#622f3c",b:"#b74f73"},
{id:"puzzle",name:"Puzzle Rush",icon:"PUZZLE",cat:"Puzzle",desc:"Fast reaction and memory challenges under pressure.",a:"#3f4c28",b:"#9acb54"}
];

const mounts={runner:mountRunner,ludo:mountLudo,chess:mountChess,bible:mountBible,drive:mountDrive,race:mountRace,battle:mountBattle,puzzle:mountPuzzle};
const grid=document.getElementById("gameGrid");
grid.innerHTML=games.map(g=>`<article class="game-card" data-game="${g.id}"><div class="game-art" style="--a:${g.a};--b:${g.b}"><span>${g.icon}</span></div><span class="game-tag">${g.cat}</span><h3>${g.name}</h3><p>${g.desc}</p></article>`).join("");

const modal=document.getElementById("gameModal"), mount=document.getElementById("gameMount");
function renderProfile(){
 const s=getState(); document.getElementById("navLevel").textContent=`LV ${s.level}`;
 document.getElementById("navXP").textContent=`${s.xp} XP`;
 document.getElementById("profileName").textContent=s.user.name;
 document.getElementById("levelText").textContent=`Level ${s.level}`;
 document.getElementById("xpText").textContent=`${s.xp%500}/500 XP`;
 document.getElementById("xpBar").style.width=`${(s.xp%500)/5}%`;
 document.getElementById("gamesPlayed").textContent=s.gamesPlayed;
 document.getElementById("bestScore").textContent=s.bestScore;
 document.getElementById("achievementCount").textContent=s.achievements.length;
 const rows=[["1",s.user.name,s.bestScore],["2","NeonFox",920],["3","LagosAce",810],["4","PixelKing",705],["5","GameMaster",640]];
 document.getElementById("leaderboardList").innerHTML=rows.map(r=>`<div class="rank"><strong>#${r[0]}</strong><span>${r[1]}</span><b>${r[2]}</b></div>`).join("");
}
function openGame(id){
 const g=games.find(x=>x.id===id); if(!g)return;
 document.getElementById("gameTitle").textContent=g.name; document.getElementById("gameCat").textContent=g.cat;
 mount.innerHTML=""; modal.classList.remove("hidden");
 const finish=(score,xp)=>{finishGame(id,score,xp);renderProfile()};
 mounts[id](mount,{finish});
}
document.addEventListener("click",e=>{
 const card=e.target.closest("[data-game]"); if(card)openGame(card.dataset.game);
 const launch=e.target.closest("[data-launch]"); if(launch)openGame(launch.dataset.launch);
});
document.getElementById("closeModal").onclick=()=>{modal.classList.add("hidden");mount.innerHTML=""};
document.getElementById("renameBtn").onclick=()=>{const n=prompt("Player name:",getState().user.name);if(n!==null){setName(n);renderProfile()}};
document.getElementById("createRoom").onclick=async()=>{
 const out=document.getElementById("roomOutput");out.classList.remove("hidden");
 try{const api=import.meta.env?.VITE_API_URL||"http://localhost:3001";const r=await fetch(api+"/api/rooms",{method:"POST",headers:{"Content-Type":"application/json"},body:JSON.stringify({game:"battle"})});const d=await r.json();out.textContent=`ROOM CODE: ${d.code}`;}
 catch{out.textContent=`ROOM CODE: ${Math.random().toString(36).slice(2,8).toUpperCase()} • local demo`}
};
document.getElementById("joinRoom").onclick=()=>{const c=prompt("Enter room code:");if(c){const out=document.getElementById("roomOutput");out.classList.remove("hidden");out.textContent=`JOIN REQUEST: ${c.toUpperCase()} • connect the V2 server to enable live rooms.`}};
renderProfile();

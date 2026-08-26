export function mountRunner(mount) {
  let score = 0, running = false, timer = null;
  mount.innerHTML = `
    <div class="runner-stage" tabindex="0">
      <div class="runner-road"><div class="runner-lane"></div><div class="runner-player">🏃</div><div class="runner-obstacle">🚧</div><div class="runner-coin">🪙</div></div>
    </div>
    <div class="game-hud"><b id="runnerScore">Score: 0</b><span id="runnerStatus">Ready</span></div>
    <div class="game-actions"><button class="btn primary" id="runnerStart">Start Run</button><button class="btn ghost" id="runnerLeft">⬅️</button><button class="btn ghost" id="runnerRight">➡️</button></div>
    <p class="game-log">Use the buttons, arrow keys or A/D. Dodge obstacles and collect coins.</p>`;
  const road=mount.querySelector(".runner-road"), player=mount.querySelector(".runner-player");
  const obstacle=mount.querySelector(".runner-obstacle"), coin=mount.querySelector(".runner-coin");
  let lane=1, obstacleY=-80, coinY=-250, scoreEl=mount.querySelector("#runnerScore"), status=mount.querySelector("#runnerStatus");
  const setLane=()=>player.style.left=(lane===0?"20%":lane===1?"50%":"80%");
  const move=d=>{lane=Math.max(0,Math.min(2,lane+d));setLane()};
  const stop=()=>{running=false;clearInterval(timer);status.textContent="Run over";localStorage.setItem("gnp_last_runner_score",score)};
  const tick=()=>{
    obstacleY+=7; coinY+=8;
    if(obstacleY>330){obstacleY=-80;score+=20}
    if(coinY>330){coinY=-250;score+=10}
    obstacle.style.top=obstacleY+"px";coin.style.top=coinY+"px";
    scoreEl.textContent="Score: "+score;
    if(obstacleY>220 && obstacleY<300 && lane===1){stop();status.textContent="Crash! Tap Start to try again."}
    if(coinY>220 && coinY<300){score+=25;coinY=-350}
  };
  mount.querySelector("#runnerStart").onclick=()=>{score=0;running=true;status.textContent="Running";clearInterval(timer);timer=setInterval(tick,80)};
  mount.querySelector("#runnerLeft").onclick=()=>running&&move(-1);
  mount.querySelector("#runnerRight").onclick=()=>running&&move(1);
  mount.querySelector(".runner-stage").onkeydown=e=>{if(e.key==="ArrowLeft"||e.key.toLowerCase()==="a")move(-1);if(e.key==="ArrowRight"||e.key.toLowerCase()==="d")move(1)};
  setLane();
}

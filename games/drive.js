export function mountDrive(mount) {
  let x=50, y=0, running=false, iv;
  mount.innerHTML=`<div class="drive"><div class="road"></div><div class="lane one"></div><div class="car" id="car">🚗</div><div class="obstacle" id="obs">🚧</div></div>
  <div class="mobile-controls"><button class="btn ghost control" id="dl">⬅️</button><button class="btn primary control" id="ds">GO</button><button class="btn ghost control" id="dr">➡️</button></div>
  <p class="game-log">Drive mode foundation: steer around obstacles. Parking levels will use this driving core.</p>`;
  const car=mount.querySelector("#car"),obs=mount.querySelector("#obs");
  const move=d=>{x=Math.max(30,Math.min(70,x+d));car.style.left=`calc(${x}% - 24px)`};
  mount.querySelector("#dl").onclick=()=>move(-7);mount.querySelector("#dr").onclick=()=>move(7);
  mount.querySelector("#ds").onclick=e=>{running=!running;e.target.textContent=running?"STOP":"GO";if(running){iv=setInterval(()=>{y+=8;if(y>320)y=-50;obs.style.top=y+"px"},80)}else clearInterval(iv)};
}

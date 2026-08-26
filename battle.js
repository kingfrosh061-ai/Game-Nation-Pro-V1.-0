export function mountBattle(mount) {
  let hits=0;
  mount.innerHTML=`<div class="battle-arena"><div class="hp"></div><div class="fighter you">🧑‍🚀</div><div class="fighter bot">🤖</div></div>
  <div class="game-actions"><button class="btn primary" id="attack">⚡ Attack</button><button class="btn ghost" id="room">Create Private Room</button></div>
  <div class="battle-log" id="battleLog">Arcade battle demo. Real-time server authority is a V0.3/V0.4 feature.</div>`;
  mount.querySelector("#attack").onclick=()=>{hits++;mount.querySelector("#battleLog").textContent=hits<5?`Bot hit! ${hits}/5`:"Victory! +100 XP";if(hits>=5)mount.querySelector("#attack").disabled=true};
  mount.querySelector("#room").onclick=()=>mount.querySelector("#battleLog").textContent="Private room: "+Math.random().toString(36).slice(2,8).toUpperCase();
}

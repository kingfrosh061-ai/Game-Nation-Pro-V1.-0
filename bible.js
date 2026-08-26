export function mountBible(mount) {
  const questions=[
    ["Who built the ark?","Noah",["Moses","Noah","David","Peter"]],
    ["Where was Jesus born?","Bethlehem",["Jerusalem","Nazareth","Bethlehem","Capernaum"]],
    ["How many disciples did Jesus choose?","12",["7","10","12","40"]],
    ["Who defeated Goliath?","David",["Saul","David","Samuel","Joshua"]],
    ["What is the first book of the Bible?","Genesis",["Exodus","Genesis","Matthew","Psalms"]]
  ];
  let i=0,score=0;
  const draw=()=>{
    if(i>=questions.length){mount.innerHTML=`<div class="game-stage"><div><div class="big-emoji">🏆</div><div class="game-result">You scored ${score}/${questions.length}</div><p>Reward: <b>${score*50} XP</b></p><button class="btn primary" id="again">Play Again</button></div></div>`;mount.querySelector("#again").onclick=()=>{i=0;score=0;draw()};return}
    const [q,a,opts]=questions[i];
    mount.innerHTML=`<div class="game-stage"><div class="quiz-wrap"><span class="eyebrow">BIBLE CHALLENGE • ${i+1}/${questions.length}</span><h3>${q}</h3>${opts.map(x=>`<button class="btn ghost quiz-option" data-a="${x}">${x}</button>`).join("")}</div></div>`;
    mount.querySelectorAll(".quiz-option").forEach(b=>b.onclick=()=>{if(b.dataset.a===a)score++;i++;draw()});
  }; draw();
}

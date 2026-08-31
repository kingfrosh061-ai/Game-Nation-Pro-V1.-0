const KEY="gnp_v2_state";
const base={user:{id:"local",name:"Player",avatar:"GN"},xp:0,level:1,gamesPlayed:0,bestScore:0,achievements:[],scores:{},settings:{sound:true}};
export function loadState(){try{return {...base,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return structuredClone(base)}}
export function saveState(s){localStorage.setItem(KEY,JSON.stringify(s))}
export function getState(){return loadState()}
export function setName(name){const s=loadState();s.user.name=(name||"Player").trim().slice(0,18)||"Player";saveState(s);return s}
export function finishGame(game,score,xp=Math.max(10,Math.floor(score/20))){const s=loadState();s.gamesPlayed++;s.bestScore=Math.max(s.bestScore||0,score||0);s.scores[game]=Math.max(s.scores[game]||0,score||0);s.xp+=(xp||0);s.level=1+Math.floor(s.xp/500);if(score>=500&&!s.achievements.includes("daily"))s.achievements.push("daily");saveState(s);return s}

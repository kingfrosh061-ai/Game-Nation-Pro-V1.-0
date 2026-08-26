const KEY="gnp_v1_state";
const defaultState={user:null,friends:[],xp:0,level:1,achievements:[],scores:{},settings:{sound:true}};
export function loadState(){try{return {...defaultState,...JSON.parse(localStorage.getItem(KEY)||"{}")}}catch{return {...defaultState}}}
export function saveState(s){localStorage.setItem(KEY,JSON.stringify(s))}
export function ensureGuest(){
  const s=loadState();
  if(!s.user)s.user={id:crypto.randomUUID?.()||String(Date.now()),name:"KingFrosh",avatar:"👑"};
  saveState(s);return s;
}
export function awardXP(amount){
  const s=ensureGuest();s.xp=(s.xp||0)+amount;s.level=1+Math.floor(s.xp/500);saveState(s);return s;
}
export function unlock(id){
  const s=ensureGuest();if(!s.achievements.includes(id))s.achievements.push(id);saveState(s);return s;
}
export function recordScore(game,score){
  const s=ensureGuest();s.scores[game]=Math.max(s.scores[game]||0,score);saveState(s);return s;
}
export function addFriend(name){
  const s=ensureGuest();if(name&&!s.friends.some(f=>f.name===name))s.friends.push({id:crypto.randomUUID?.()||Date.now(),name,status:"offline"});saveState(s);return s;
}

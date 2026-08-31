import express from "express";
import { WebSocketServer } from "ws";
import { createServer } from "http";
import crypto from "crypto";

const app=express();
const http=createServer(app);
const wss=new WebSocketServer({server:http});
const rooms=new Map();

app.use(express.json());
app.get("/api/health",(_,res)=>res.json({ok:true,service:"game-nation-pro",version:"2.0.0"}));
app.post("/api/rooms",(req,res)=>{
  const code=crypto.randomBytes(3).toString("hex").toUpperCase();
  rooms.set(code,{code,game:req.body?.game||"battle",players:[]});
  res.json({code,game:rooms.get(code).game});
});
app.get("/api/rooms/:code",(req,res)=>{
  const room=rooms.get(req.params.code.toUpperCase());
  if(!room)return res.status(404).json({error:"Room not found"});
  res.json({code:room.code,game:room.game,players:room.players.length});
});
wss.on("connection",ws=>{
  let roomCode=null,player=null;
  ws.on("message",raw=>{
    let msg;try{msg=JSON.parse(raw)}catch{return}
    if(msg.type==="join"){
      roomCode=String(msg.room||"").toUpperCase();
      player={id:crypto.randomUUID(),name:String(msg.name||"Player").slice(0,18)};
      const room=rooms.get(roomCode);
      if(!room){ws.send(JSON.stringify({type:"error",message:"Room not found"}));return}
      room.players.push(player);
      broadcast({type:"presence",players:room.players},roomCode);
    }
    if(msg.type==="state"&&roomCode)broadcast({type:"state",from:player?.id,payload:msg.payload},roomCode);
    if(msg.type==="chat"&&roomCode)broadcast({type:"chat",name:player?.name||"Player",text:String(msg.text||"").slice(0,240)},roomCode);
  });
  ws.on("close",()=>{
    if(roomCode&&rooms.has(roomCode)){
      const room=rooms.get(roomCode);
      room.players=room.players.filter(p=>p.id!==player?.id);
      broadcast({type:"presence",players:room.players},roomCode);
    }
  });
});
function broadcast(msg,code){
  for(const c of wss.clients)if(c.readyState===1)c.send(JSON.stringify(msg));
}
http.listen(process.env.PORT||3001,()=>console.log("Game Nation Pro multiplayer server running"));

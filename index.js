import express from "express";
import { WebSocketServer } from "ws";
import { createServer } from "http";
import crypto from "crypto";

const app=express();
const http=createServer(app);
const wss=new WebSocketServer({server:http});
const rooms=new Map();

app.use(express.json());
app.get("/api/health",(_,res)=>res.json({ok:true,service:"game-nation-pro",version:"1.0.0"}));
app.post("/api/rooms",(req,res)=>{
  const code=crypto.randomBytes(3).toString("hex").toUpperCase();
  rooms.set(code,{code,game:req.body?.game||"battle",players:[],createdAt:Date.now()});
  res.json({code,game:rooms.get(code).game});
});
app.get("/api/rooms/:code",(req,res)=>{
  const room=rooms.get(req.params.code.toUpperCase());
  if(!room)return res.status(404).json({error:"Room not found"});
  res.json({code:room.code,game:room.game,players:room.players.length});
});

wss.on("connection",ws=>{
  let roomCode=null, player=null;
  ws.on("message",raw=>{
    let msg; try{msg=JSON.parse(raw)}catch{return}
    if(msg.type==="join"){
      roomCode=String(msg.room||"").toUpperCase(); player={id:crypto.randomUUID(),name:String(msg.name||"Player").slice(0,18)};
      const room=rooms.get(roomCode);
      if(!room){ws.send(JSON.stringify({type:"error",message:"Room not found"}));return}
      room.players.push(player);
      ws.send(JSON.stringify({type:"joined",room:roomCode,player}));
      broadcast(roomCode,{type:"presence",players:room.players});
    }
    if(msg.type==="state" && roomCode){
      broadcast(roomCode,{type:"state",from:player?.id||null,payload:msg.payload});
    }
    if(msg.type==="chat" && roomCode){
      broadcast(roomCode,{type:"chat",name:player?.name||"Player",text:String(msg.text||"").slice(0,240)});
    }
  });
  ws.on("close",()=>{
    if(roomCode&&rooms.has(roomCode)){
      const room=rooms.get(roomCode);
      room.players=room.players.filter(p=>p.id!==player?.id);
      broadcast(roomCode,{type:"presence",players:room.players});
    }
  });
});
function broadcast(code,msg){
  for(const client of wss.clients) if(client.readyState===1) client.send(JSON.stringify(msg));
}
http.listen(process.env.PORT||3001,()=>console.log("Game Nation Pro server on port",process.env.PORT||3001));

(function(){const ch=()=>new BroadcastChannel("mockpeer");
class Ev{constructor(){this.h={}}on(e,f){(this.h[e]=this.h[e]||[]).push(f);return this}emit(e,...a){(this.h[e]||[]).forEach(f=>f(...a))}}
class Conn extends Ev{constructor(p,other,cid){super();this.p=p;this.peer=other;this.cid=cid;this.open=false}send(d){this.p.c.postMessage({k:"data",to:this.peer,cid:this.cid,d:JSON.parse(JSON.stringify(d))})}close(){if(!this.open)return;this.open=false;this.p.c.postMessage({k:"close",to:this.peer,cid:this.cid});this.emit("close")}}
class Peer extends Ev{constructor(id){super();if(typeof id!=="string")id="g"+Math.random().toString(36).slice(2);this.id=id;this.c=ch();this.conns={};this.open=false;
 this.c.onmessage=({data:m})=>{if(m.to!==this.id)return;
  if(m.k==="conn"){const c=new Conn(this,m.from,m.cid);this.conns[m.cid]=c;this.emit("connection",c);this.c.postMessage({k:"ack",to:m.from,cid:m.cid});setTimeout(()=>{c.open=true;c.emit("open")},50)}
  else if(m.k==="ack"){const c=this.conns[m.cid];c.acked=true;c.open=true;c.emit("open")}
  else if(m.k==="data"){const c=this.conns[m.cid];c&&c.emit("data",m.d)}
  else if(m.k==="close"){const c=this.conns[m.cid];if(c&&c.open){c.open=false;c.emit("close")}}};
 setTimeout(()=>{this.open=true;this.emit("open",this.id)},150)}
 connect(t){const cid=Math.random().toString(36).slice(2),c=new Conn(this,t,cid);this.conns[cid]=c;this.c.postMessage({k:"conn",to:t,from:this.id,cid});setTimeout(()=>{if(!c.acked)this.emit("error",{type:"peer-unavailable"})},1200);return c}
 destroy(){Object.values(this.conns).forEach(c=>c.close());this.c.close()}}
window.Peer=Peer})();

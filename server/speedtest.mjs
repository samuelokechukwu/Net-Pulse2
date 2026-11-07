// Standalone reference speed-test service for a dedicated VPS / hosting instance.
// Do NOT deploy this alongside Vercel's static web frontend. Bandwidth costs money.
import http from "node:http";
import {randomBytes} from "node:crypto";
const port=Number(process.env.PORT||8082);
const allowedOrigins=(process.env.ALLOWED_ORIGINS||"http://localhost:8081,http://localhost:19006").split(",").map(x=>x.trim()).filter(Boolean);
const maxDownload=8*1024*1024,maxUpload=2*1024*1024;
const downloadData=randomBytes(maxDownload);
const counters=new Map();
function reply(res,status,body,contentType="application/json"){res.writeHead(status,{"content-type":contentType,"cache-control":"no-store","content-length":Buffer.byteLength(body)});res.end(body);}
const server=http.createServer((req,res)=>{
 const origin=req.headers.origin||"";
 if(origin&&allowedOrigins.includes(origin)){res.setHeader("Access-Control-Allow-Origin",origin);res.setHeader("Vary","Origin");}
 if(req.method==="OPTIONS"){res.writeHead(204,{"Access-Control-Allow-Methods":"GET,POST,OPTIONS","Access-Control-Allow-Headers":"Content-Type","Access-Control-Max-Age":"3600"});res.end();return;}
 const addr=req.socket.remoteAddress||"unknown",now=Date.now(),recent=(counters.get(addr)||[]).filter(t=>now-t<60000);
 if(recent.length>=35){reply(res,429,JSON.stringify({error:"Rate limit"}));return;}
 recent.push(now);counters.set(addr,recent);
 if(counters.size>10000)counters.clear();
 const u=new URL(req.url||"/","http://localhost");
 if(req.method==="GET"&&u.pathname==="/health"){reply(res,200,JSON.stringify({status:"ok"}));return;}
 if(req.method==="GET"&&u.pathname==="/ping"){reply(res,200,JSON.stringify({ok:true,serverTime:now}));return;}
 if(req.method==="GET"&&u.pathname==="/download"){
  const size=Number(u.searchParams.get("bytes"));
  if(!Number.isSafeInteger(size)||size<1024||size>maxDownload){reply(res,400,JSON.stringify({error:"Invalid requested size"}));return;}
  res.writeHead(200,{"Content-Type":"application/octet-stream","Content-Length":size,"Cache-Control":"no-store, no-transform","Content-Encoding":"identity","X-Content-Type-Options":"nosniff"});
  res.end(downloadData.subarray(0,size));return;
 }
 if(req.method==="POST"&&u.pathname==="/upload"){
  let size=0,stopped=false;
  req.on("data",chunk=>{size+=chunk.length;if(size>maxUpload&&!stopped){stopped=true;reply(res,413,JSON.stringify({error:"Upload too large"}));req.destroy();}});
  req.on("end",()=>{if(!stopped)reply(res,200,JSON.stringify({bytes:size}));});return;
 }
 reply(res,404,JSON.stringify({error:"Not found"}));
});
server.requestTimeout=30000;
server.listen(port,"0.0.0.0",()=>console.log("NetPulse reference speed service listening on "+port));

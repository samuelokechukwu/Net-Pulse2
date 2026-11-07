declare const process: { env: Record<string, string | undefined> };
/**
 * Optional real speed test. Requires a dedicated, CORS-enabled HTTPS throughput server.
 * No measurement is fabricated or substituted from a single HTTP ping.
 * Speed is measured against this endpoint, not the carrier's theoretical maximum.
 */
export type SpeedResult = {downloadMbps:number;uploadMbps:number;latencyMs:number;jitterMs:number;failedRequests:number;server:string;at:string;bytesUsed:number};
const rawBase = typeof process !== "undefined" ? process.env.EXPO_PUBLIC_SPEEDTEST_BASE_URL : undefined;
export const speedServerUrl = (rawBase || "").trim().replace(/\/+$/,"");
const timeoutMs=20000;
async function timedRequest(url:string,init?:RequestInit){
 const controller=new AbortController();
 const timer=setTimeout(()=>controller.abort(),timeoutMs);
 const start=Date.now();
 try{
  const response=await fetch(url,{...init,cache:"no-store",signal:controller.signal});
  if(!response.ok)throw new Error("Speed server returned HTTP "+response.status);
  return {response,ms:Math.max(Date.now()-start,1)};
 }finally{clearTimeout(timer);}
}
export async function runSpeedTest(onProgress:(step:number,total:number,label:string)=>void):Promise<SpeedResult>{
 if(!speedServerUrl||!/^https:\/\//i.test(speedServerUrl))throw new Error("A secure speed-test server is not configured. Set EXPO_PUBLIC_SPEEDTEST_BASE_URL to your own HTTPS endpoint.");
 const testUrl=speedServerUrl;
 const samples:number[]=[];let failures=0;let transferred=0;let step=0;
 const total=9;
 for(let i=0;i<4;i++){
  onProgress(++step,total,"Checking latency");
  try{
   const {ms}=await timedRequest(testUrl+"/ping?nonce="+Date.now()+"-"+i);
   samples.push(ms);
  }catch{failures++;}
 }
 if(samples.length<2)throw new Error("Cannot reach the speed server reliably. Check the server URL, certificate, and CORS.");
 const latencyMs=samples.reduce((a,b)=>a+b,0)/samples.length;
 const differences=samples.slice(1).map((x,i)=>Math.abs(x-samples[i]));
 const jitterMs=differences.reduce((a,b)=>a+b,0)/Math.max(differences.length,1);
 let received=0;let downloadMs=0;
 for(const bytes of [2097152,4194304,8388608]){
  onProgress(++step,total,"Measuring download");
  const start=Date.now();
  const {response}=await timedRequest(testUrl+"/download?bytes="+bytes+"&nonce="+Date.now());
  const body=await response.arrayBuffer();
  const measured=Math.max(Date.now()-start,1);
  if(body.byteLength!==bytes)throw new Error("Download response size mismatch. Check server compression/proxy settings.");
  received+=body.byteLength;downloadMs+=measured;transferred+=body.byteLength;
 }
 let uploaded=0;let uploadMs=0;
 for(const bytes of [262144,1048576]){
  onProgress(++step,total,"Measuring upload");
  const payload="a".repeat(bytes);
  const start=Date.now();
  const {response}=await timedRequest(testUrl+"/upload",{method:"POST",headers:{"Content-Type":"text/plain"},body:payload});
  const json=await response.json() as {bytes?:number};
  if(json.bytes!==bytes)throw new Error("Upload receipt size mismatch.");
  uploaded+=bytes;uploadMs+=Math.max(Date.now()-start,1);transferred+=bytes;
 }
 return {downloadMbps:Math.round(received*8/downloadMs/1000*100)/100,uploadMbps:Math.round(uploaded*8/uploadMs/1000*100)/100,latencyMs:Math.round(latencyMs),jitterMs:Math.round(jitterMs),failedRequests:failures,server:testUrl,at:new Date().toISOString(),bytesUsed:transferred};
}

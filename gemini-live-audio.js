/* Optional Live speech adapter. Native speech remains the default. */
(()=>{"use strict";
const ss=window.speechSynthesis;if(!ss)return;
const nativeSpeak=ss.speak.bind(ss),nativeCancel=ss.cancel.bind(ss);
const prefix="ea-live-";const get=(k,d="")=>localStorage.getItem(prefix+k)||d;
let queue=[],active=null,epoch=0,ctx=null,source=null,controller=null;
function emit(u,type){try{u.dispatchEvent(new Event(type))}catch(_){}}
function cancel(){epoch++;queue=[];active=null;controller?.abort();controller=null;try{source?.stop()}catch(_){}source=null;nativeCancel()}
async function read(text,lang,rate,signal){
 const key=get("key");if(!key)throw Error("กรุณาตั้งค่า API Key");
 const response=await fetch("https://generativelanguage.googleapis.com/v1alpha/auth_tokens",{method:"POST",headers:{"Content-Type":"application/json","x-goog-api-key":key},body:JSON.stringify({uses:1,expireTime:new Date(Date.now()+120000).toISOString(),newSessionExpireTime:new Date(Date.now()+60000).toISOString()}),signal});
 if(!response.ok)throw Error("Live HTTP "+response.status);
 const token=await response.json();if(!token.name)throw Error("ไม่พบ Live token");
 return new Promise((resolve,reject)=>{
 const ws=new WebSocket("wss://generativelanguage.googleapis.com/ws/google.ai.generativelanguage.v1alpha.GenerativeService.BidiGenerateContentConstrained?access_token="+encodeURIComponent(token.name));
 let done=false,parts=[],sampleRate=24000,chain=Promise.resolve();
 const finish=(err)=>{if(done)return;done=true;clearTimeout(timer);signal.removeEventListener("abort",abort);ws.close();if(err)return reject(err);if(!parts.length)return reject(Error("ไม่มีเสียง"));resolve({parts,sampleRate})};
 const abort=()=>finish(Error("cancelled"));const timer=setTimeout(()=>finish(Error("Live timeout")),25000);signal.addEventListener("abort",abort,{once:true});if(signal.aborted)return abort();
 ws.onopen=()=>ws.send(JSON.stringify({setup:{model:"models/"+get("model","gemini-3.1-flash-live-preview").replace(/^models\//,""),generationConfig:{responseModalities:["AUDIO"],speechConfig:{voiceConfig:{prebuiltVoiceConfig:{voiceName:get("voice","Kore")}}}},systemInstruction:{parts:[{text:"Read only the supplied JSON text value verbatim. Never add words, explanations or greetings. Language: "+lang+". English accent: "+get("accent","American")+". Speak clearly for language learners."}]}}}));
 ws.onmessage=e=>{chain=chain.then(async()=>{if(done)return;const m=JSON.parse(typeof e.data==="string"?e.data:await e.data.text());if(m.error)return finish(Error(m.error.message||"Live error"));if(m.setupComplete)ws.send(JSON.stringify({realtimeInput:{text:JSON.stringify({text})}}));const c=m.serverContent;if(c){for(const p of c.modelTurn?.parts||[]){if(p.inlineData?.data&&/audio/i.test(p.inlineData.mimeType||"")){sampleRate=Number(p.inlineData.mimeType.match(/rate=(\d+)/)?.[1])||24000;parts.push(Uint8Array.from(atob(p.inlineData.data),x=>x.charCodeAt(0)))}}if(c.turnComplete)finish()}}).catch(finish)};
 ws.onerror=()=>finish(Error("Live connection failed"));ws.onclose=()=>finish(Error("Live closed"));
 });
}
async function pump(){if(active||!queue.length)return;const u=queue.shift(),id=epoch;active=u;controller=new AbortController();try{
 const result=await read(u.text,u.lang||"en-US",u.rate,controller.signal);if(id!==epoch)return;
 const size=result.parts.reduce((n,p)=>n+p.length,0),bytes=new Uint8Array(size);let pos=0;for(const p of result.parts){bytes.set(p,pos);pos+=p.length}
 const b=ctx.createBuffer(1,Math.floor(size/2),result.sampleRate),v=b.getChannelData(0),dv=new DataView(bytes.buffer);for(let i=0;i<v.length;i++)v[i]=dv.getInt16(i*2,true)/32768;
 source=ctx.createBufferSource();source.buffer=b;source.playbackRate.value=Math.max(.5,Math.min(1.5,Number(u.rate)||1));source.connect(ctx.destination);source.onended=()=>{if(id!==epoch)return;active=null;source=null;emit(u,"end");pump()};emit(u,"start");source.start();
 }catch(e){if(id!==epoch)return;window.dispatchEvent(new CustomEvent("ea-live-error",{detail:e.message}));active=null;const next=()=>{u.removeEventListener("end",next);u.removeEventListener("error",next);if(id===epoch){active=null;pump()}};active=u;u.addEventListener("end",next);u.addEventListener("error",next);try{nativeSpeak(u)}catch(_){next()}}
}
function speak(u){if(get("mode")!=="live"||!get("key"))return nativeSpeak(u);try{ctx=ctx||new (window.AudioContext||window.webkitAudioContext)();void ctx.resume().catch(()=>{});queue.push(u);pump()}catch(_){nativeSpeak(u)}}
try{ss.speak=speak;ss.cancel=cancel}catch(_){}
window.addEventListener("pagehide",cancel);
window.addEventListener("storage",e=>{if(e.key?.startsWith(prefix))cancel()});
function settings(){const host=document.getElementById("settingsView");if(!host)return;const panel=document.createElement("div");panel.className="panel";panel.innerHTML='<h3>Gemini Live — ระบบเสียงทดลอง</h3><p>ใช้ API Key ของ English Adventure เท่านั้น คีย์เก็บในเบราว์เซอร์นี้ ไม่ส่งขึ้น GitHub ระบบเดิมยังเป็นค่าเริ่มต้น</p><div class="field"><label>ระบบเสียง</label><select data-k="mode"><option value="native">ระบบเดิม</option><option value="live">Gemini Live (ทดลอง)</option></select></div><div class="field"><label>API Key</label><input data-k="key" type="password" autocomplete="off"></div><div class="field"><label>โมเดล</label><input data-k="model"></div><div class="field"><label>เสียง</label><select data-k="voice"><option>Kore</option><option>Aoede</option><option>Puck</option><option>Charon</option></select></div><div class="field"><label>สำเนียง</label><select data-k="accent"><option>American</option><option>British</option><option>Australian</option></select></div><button type="button" data-save>บันทึก</button> <button type="button" data-test>ทดสอบเสียง</button> <button type="button" data-delete>ลบคีย์</button><p role="status"></p>';
 const status=panel.querySelector("[role=status]"),fields=[...panel.querySelectorAll("[data-k]")],defaults={mode:"native",model:"gemini-3.1-flash-live-preview",voice:"Kore",accent:"American"};for(const f of fields)f.value=get(f.dataset.k,defaults[f.dataset.k]||"");
 panel.querySelector("[data-save]").onclick=()=>{cancel();for(const f of fields)localStorage.setItem(prefix+f.dataset.k,f.value.trim());status.textContent="บันทึกแล้ว"};
 panel.querySelector("[data-delete]").onclick=()=>{cancel();localStorage.removeItem(prefix+"key");localStorage.setItem(prefix+"mode","native");fields.find(f=>f.dataset.k==="key").value="";fields.find(f=>f.dataset.k==="mode").value="native";status.textContent="ลบคีย์แล้ว"};
 panel.querySelector("[data-test]").onclick=()=>{if(get("mode")!=="live"||!get("key")){status.textContent="เลือก Gemini Live และบันทึกคีย์ก่อน";return}cancel();status.textContent="กำลังทดสอบ";const u=new SpeechSynthesisUtterance("Hello! Welcome to English Adventure.");u.lang="en-US";u.onend=()=>{if(status.textContent==="กำลังทดสอบ")status.textContent="เล่นเสียงเสร็จแล้ว"};speak(u)};
 window.addEventListener("ea-live-error",e=>{status.textContent=e.detail+" — กลับไปใช้เสียงเดิม"});host.append(panel)}
 if(document.readyState==="loading")document.addEventListener("DOMContentLoaded",settings);else settings();
})();

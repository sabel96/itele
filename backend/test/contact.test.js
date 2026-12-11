import {test} from 'node:test';
import assert from 'node:assert/strict';
import {createApp} from '../src/app.js';
const payload={servicio:'ite',nombre:'Prueba',email:'prueba@example.com',municipio:'León',consent:true};
test('preview valida y no envía; rechaza origen, consentimiento y honeypot',async()=>{
const app=createApp({PUBLIC_ORIGIN:'http://localhost:4321',MAIL_MODE:'preview',TRUST_PROXY:'false'});
const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));
const url=`http://127.0.0.1:${server.address().port}/api/contact`;
const post=(body,origin='http://localhost:4321')=>fetch(url,{method:'POST',headers:{'Content-Type':'application/json',origin},body:JSON.stringify(body)});
try {assert.deepEqual(await (await post(payload)).json(),{ok:false,preview:true});assert.equal((await post(payload,'https://otro.example')).status,403);assert.equal((await post({...payload,consent:false})).status,400);assert.equal((await post({...payload,website:'spam'})).status,400);}finally{await new Promise(r=>server.close(r));}
});
test('SMTP simulado envía a destinatario configurado y usa Reply-To del solicitante',async()=>{
let sent;const app=createApp({PUBLIC_ORIGIN:'http://localhost:4321',MAIL_MODE:'smtp',TRUST_PROXY:'false',SMTP_USER:'contacta.itele@gmail.com',CONTACT_TO:'contacta.itele@gmail.com'},{sendMail:async mail=>{sent=mail;return {accepted:['contacta.itele@gmail.com']}}});const server=app.listen(0,'127.0.0.1');await new Promise(r=>server.once('listening',r));try{const res=await fetch(`http://127.0.0.1:${server.address().port}/api/contact`,{method:'POST',headers:{'Content-Type':'application/json',origin:'http://localhost:4321'},body:JSON.stringify(payload)});assert.deepEqual(await res.json(),{ok:true});assert.equal(sent.to,'contacta.itele@gmail.com');assert.equal(sent.replyTo.address,payload.email);}finally{await new Promise(r=>server.close(r));}
});

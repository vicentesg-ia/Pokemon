// Miniaturas de #005 Charmeleon. Uso: node herramientas/miniaturas-005.js <carpeta_bases> <carpeta_salida>
// Bases: b1.jpg (sonrisa, llama azul), b2.jpg (rugido), b3.jpg (desafiante), b4.jpg (cajón de crayón), card.png (foto real, Stormfront 102/100)
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const [inp,out]=process.argv.slice(2);
const b=(f,t)=>`data:image/${t};base64,`+fs.readFileSync(path.join(inp,f)).toString('base64');
const roar=b('b2.jpg','jpeg'), bold=b('b3.jpg','jpeg'), smirk=b('b1.jpg','jpeg'), sad=b('b4.jpg','jpeg'), card=b('card.png','png');
const base=`@import url('https://fonts.googleapis.com/css2?family=Anton&family=Cabin+Sketch:wght@700&display=swap');
*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;background:#05060a;position:relative}
.abs{position:absolute;inset:0}svg{position:absolute;left:0;top:0}
.price{position:absolute;font-family:Anton,Impact,sans-serif;line-height:1;color:#ffd21f;white-space:nowrap;-webkit-text-stroke:7px #000;paint-order:stroke fill;text-shadow:0 8px 0 #000,0 0 50px rgba(255,190,0,.6)}`;
const M={
 carta:(p)=>`<style>${base}
 .bg{background:#101216 url('${bold}') 205px 50%/auto 108% no-repeat;filter:saturate(1.25) brightness(1.18)}
 .sh{background:linear-gradient(90deg,#0b0c10 16%,rgba(11,12,16,.55) 42%,transparent 60%)}
 .gl{position:absolute;left:-60px;top:20px;width:640px;height:700px;background:radial-gradient(closest-side,rgba(255,120,20,.8),rgba(255,90,0,.25) 60%,transparent)}
 .card{position:absolute;left:62px;top:52px;height:616px;transform:rotate(-5deg);border-radius:16px;outline:7px solid #ffb21f;outline-offset:-2px;box-shadow:0 30px 60px #000,0 0 70px rgba(255,170,30,.9)}</style>
 <div class="abs bg"></div><div class="abs sh"></div><div class="gl"></div><img class="card" src="${card}">
 <div class="price" style="left:540px;top:548px;font-size:150px;transform:rotate(-3deg)">${p.now}</div>`,
 subida:(p)=>`<style>${base}
 .bg{background:url('${roar}') 50% 50%/cover;filter:saturate(1.25) brightness(1.12)}
 .sh{background:linear-gradient(90deg,rgba(6,9,16,.97) 30%,rgba(6,9,16,.75) 44%,transparent 58%)}</style>
 <div class="abs bg"></div><div class="abs sh"></div>
 <svg width="1280" height="720"><g stroke="rgba(255,255,255,.09)" stroke-width="2">${[120,240,360,480,600].map(y=>`<path d="M0 ${y}H700"/>`).join('')}</g>
 <path d="M30 640 L150 628 L240 645 L340 612 L440 622 L520 540 L575 330 L625 380 L690 -40 L690 720 L30 720Z" fill="rgba(40,220,90,.16)"/>
 <path d="M30 640 L150 628 L240 645 L340 612 L440 622 L520 540 L575 330 L625 380 L690 -40" fill="none" stroke="#000" stroke-width="30" stroke-linejoin="round" stroke-linecap="round"/>
 <path d="M30 640 L150 628 L240 645 L340 612 L440 622 L520 540 L575 330 L625 380 L690 -40" fill="none" stroke="#2fe36b" stroke-width="18" stroke-linejoin="round" stroke-linecap="round"/></svg>
 <div class="price" style="left:36px;top:170px;font-size:${p.now.length>7?146:158}px">${p.now}</div>`,
 cajon:(p)=>{const e=[];for(let y=0;y<=720;y+=18)e.push([640+34*Math.sin(y/61)+((y*37)%23)-60*(y/720-.5),y]);
 const pts=e.map(a=>a.map(n=>n.toFixed(0)).join(' ')).join(' L');
 return `<style>${base}
 .bg{background:url('${smirk}') 20px 0/auto 104% no-repeat;filter:saturate(1.25) brightness(1.15)}
 .was{position:absolute;left:46px;top:70px;font-family:'Cabin Sketch',cursive;font-weight:700;font-size:150px;line-height:1;color:#4a4a48;-webkit-text-stroke:3px #4a4a48;transform:rotate(-4deg)}</style>
 <div class="abs" style="background:#15171c"></div><div class="abs bg"></div>
 <svg width="1280" height="720"><defs><clipPath id="c"><path d="M0 0 L${pts} L0 720Z"/></clipPath><filter id="s"><feDropShadow dx="10" dy="0" stdDeviation="9" flood-opacity=".8"/></filter></defs>
 <path d="M0 0 L${pts} L0 720Z" fill="#fffaf0" transform="translate(13 0)" filter="url(#s)"/>
 <image href="${sad}" x="-60" y="-10" width="1310" height="732" preserveAspectRatio="none" clip-path="url(#c)"/></svg>
 <div class="was">${p.was}</div>
 <div class="price" style="right:56px;top:500px;font-size:${p.now.length>7?146:154}px;transform:rotate(-3deg)">${p.now}</div>`}
};
const P={es:{was:'500€',now:'41.000€'},en:{was:'$535',now:'$43,920'}};
(async()=>{const br=await chromium.launch();await Promise.all(Object.keys(M).flatMap(k=>Object.keys(P).map(async l=>{
 const p=await br.newPage({viewport:{width:1280,height:720}});await p.setContent(M[k](P[l]),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:path.join(out,`${k}_${l}.jpg`),type:'jpeg',quality:92});})));await br.close();})();

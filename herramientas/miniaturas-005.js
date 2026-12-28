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
 .bg{background:#0a0b10 url('${smirk}') 4px 0/auto 104% no-repeat;filter:saturate(1.25) brightness(1.15)}
 .sh{background:linear-gradient(90deg,rgba(8,9,14,.95) 10%,rgba(8,9,14,.6) 40%,transparent 58%)}
 .gl{position:absolute;left:-60px;top:20px;width:640px;height:700px;background:radial-gradient(closest-side,rgba(255,120,20,.8),rgba(255,90,0,.25) 60%,transparent)}
 .card{position:absolute;left:62px;top:52px;height:616px;width:448px;transform:rotate(-5deg);border-radius:18px;overflow:hidden;border:8px solid #ffb21f;box-shadow:0 30px 60px #000,0 0 70px rgba(255,170,30,.9)}
 .card img{width:100%;height:100%;filter:blur(17px) saturate(1.2);transform:scale(1.08)}</style>
 <div class="abs bg"></div><div class="abs sh"></div><div class="gl"></div><div class="card"><img src="${card}"></div>
 <div class="price" style="left:530px;top:530px;font-size:150px;transform:rotate(-3deg)">${p.now}</div>`,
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
 .yr{position:absolute;font-family:'Cabin Sketch',cursive;font-weight:700;font-size:72px;line-height:1}
 .was{position:absolute;left:46px;top:100px;font-family:'Cabin Sketch',cursive;font-weight:700;font-size:150px;line-height:1;color:#4a4a48;-webkit-text-stroke:3px #4a4a48;transform:rotate(-4deg)}</style>
 <div class="abs" style="background:#15171c"></div><div class="abs bg"></div>
 <svg width="1280" height="720"><defs><clipPath id="c"><path d="M0 0 L${pts} L0 720Z"/></clipPath><filter id="s"><feDropShadow dx="10" dy="0" stdDeviation="9" flood-opacity=".8"/></filter></defs>
 <path d="M0 0 L${pts} L0 720Z" fill="#fffaf0" transform="translate(13 0)" filter="url(#s)"/>
 <image href="${sad}" x="-60" y="-10" width="1310" height="732" preserveAspectRatio="none" clip-path="url(#c)"/></svg>
 <div class="yr" style="left:62px;top:34px;color:#4a4a48;-webkit-text-stroke:1.5px #4a4a48;transform:rotate(-4deg)">2025</div><div class="was">${p.was}</div>
 <div class="yr" style="right:${p.now.length>7?430:420}px;top:438px;color:#fff;-webkit-text-stroke:6px #000;paint-order:stroke fill;font-family:Anton;font-size:64px;transform:rotate(-3deg)">2026</div>
 <div class="price" style="right:56px;top:500px;font-size:${p.now.length>7?146:154}px;transform:rotate(-3deg)">${p.now}</div>`}
};
// Etiqueta roja (Vicente, 28-12-2026): anuncia las 3 cartas de casa. Solo en las versiones con 'extra'.
const etiqueta=(txt,pos,fs)=>txt?`<div style="position:absolute;${pos};background:#e0201b;color:#fff;font:${fs}px/1 Anton,Impact,sans-serif;padding:${fs*.16}px ${fs*.28}px ${fs*.2}px;border:5px solid #fff;border-radius:12px;box-shadow:0 8px 18px rgba(0,0,0,.7);white-space:nowrap">${txt}</div>`:'';
const POS={cajon:['left:22px;top:622px;transform:rotate(-2deg)',59],carta:['left:20px;top:34px;transform:rotate(-5deg)',62]};
// Las 3 cartas de casa (fotos reales, difuminadas y con «?»), pequeñas y pegadas a la etiqueta
const CASA=['base5-32','gym2-31','sv3pt5-169'].map(x=>'data:image/png;base64,'+fs.readFileSync(path.join(__dirname,'../videos/005-charmeleon/cartas',x+'.png')).toString('base64'));
const trio=(x,y,w,giro)=>`<div style="position:absolute;left:${x}px;top:${y}px;transform:rotate(${giro}deg)">`+CASA.map((s,i)=>`<div style="position:absolute;left:${i*w*.68}px;top:${i==1?0:w*.07}px;width:${w}px;height:${w*1.395}px;transform:rotate(${(i-1)*9}deg);border-radius:7px;overflow:hidden;border:4px solid #fff;box-shadow:0 6px 14px rgba(0,0,0,.75)"><img src="${s}" style="width:100%;height:100%;filter:blur(3px) saturate(1.35);transform:scale(1.1)"><div style="position:absolute;inset:0;display:grid;place-items:center;font:${w*.8}px/1 Anton,Impact,sans-serif;color:#fff;-webkit-text-stroke:8px #000;paint-order:stroke fill">?</div></div>`).join('')+'</div>';
const TRIO={cajon:[484,517,76,-2],carta:[530,116,84,-5]};
const P={en3:{was:'$535',now:'$50,400',extra:'+3 CARDS WITH POTENTIAL'},es3:{was:'500€',now:'47.000€',extra:'+3 CARTAS CON POTENCIAL'},es:{was:'500€',now:'47.000€'},en:{was:'$535',now:'$50,400'}};
(async()=>{const br=await chromium.launch();await Promise.all(Object.keys(M).flatMap(k=>Object.keys(P).map(async l=>{
 const p=await br.newPage({viewport:{width:1280,height:720}});await p.setContent(M[k](P[l])+(POS[k]&&P[l].extra?trio(...TRIO[k]):'')+(POS[k]?etiqueta(P[l].extra,...POS[k]):''),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(500);
 await p.screenshot({path:path.join(out,`${k}_${l}.jpg`),type:'jpeg',quality:92});})));await br.close();})();

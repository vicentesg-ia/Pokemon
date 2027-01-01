// Miniaturas de #006. Uso: node herramientas/miniaturas-006.js   (0 créditos: fotos reales + fondo propio)
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const C=path.join(__dirname,'../videos/006-charizard/cartas'), O=path.join(__dirname,'../videos/006-charizard/miniaturas');
const b=f=>'data:image/jpeg;base64,'+fs.readFileSync(path.join(C,f)).toString('base64');
const ed=b('base-1ed-psa10-21506649.jpg'), sh=b('shadowless-psa10-42821018.jpg'), jp=b('norarity-psa10-24909560.jpg');
let s=7;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const brasas=Array.from({length:70},()=>{const z=2+r()*7;return `<circle cx="${r()*1280}" cy="${r()*720}" r="${z}" fill="${r()>.5?'#ffb52e':'#ff6a1a'}" opacity="${.25+r()*.6}"/>`}).join('');
const fondo=`<div class="abs" style="background:radial-gradient(90% 80% at 50% 115%,#ff7a12 0,#c52c05 32%,#4a0d05 62%,#120504 100%)"></div><svg width="1280" height="720">${brasas}</svg>`;
const css=`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#120504}.abs{position:absolute;inset:0}svg{position:absolute;left:0;top:0;overflow:visible}
.t{position:absolute;font-family:Anton,Impact,sans-serif;line-height:1.04;color:#fff;white-space:nowrap;-webkit-text-stroke:14px #000;paint-order:stroke fill;text-shadow:0 8px 0 #000}.y{color:#ffd21f}
.c{position:absolute;overflow:hidden;border-radius:16px;box-shadow:0 20px 50px #000}.c img{position:absolute}`;
// recorte: muestra de la foto la zona [x,y,w,h] (fracciones) en una caja de ancho W
const rec=(src,asp,[x,y,w,h],W,st)=>{const iw=W/w,ih=iw*asp;return `<div class="c" style="width:${W}px;height:${ih*h}px;${st}"><img src="${src}" style="width:${iw}px;height:${ih}px;left:${-x*iw}px;top:${-y*ih}px"></div>`};
const A=4452/2653,S=3094/1862,J=1694/1007, carta=[.105,.262,.79,.66];
const M={
 sello:t=>fondo+rec(sh,S,carta,420,'left:40px;top:30px;transform:rotate(-3deg)')+rec(ed,A,carta,420,'right:40px;top:30px;transform:rotate(3deg)')
  +rec(ed,A,[.145,.606,.105,.058],330,'left:475px;top:110px;border:10px solid #ffe11f;border-radius:30px')
  +`<div class="t y" style="left:0;width:1280px;text-align:center;bottom:30px;font-size:132px">${t}</div>`,
 dato:t=>fondo+rec(jp,J,[.1,.26,.8,.66],400,'left:30px;top:70px;transform:rotate(-5deg)')
  +rec(jp,J,[.235,.6155,.535,.034],800,'right:30px;top:205px;border:10px solid #ffe11f;transform:rotate(-2deg)')
  +`<div class="t" style="left:475px;top:42px;font-size:118px">${t[0]}</div><div class="t y" style="left:475px;top:405px;font-size:${t[2]}px">${t[1]}</div>`,
 cuatro:t=>fondo+[0,1,2,3].map(i=>rec(ed,A,carta,370,`left:${30+i*78}px;top:${120-i*24}px;transform:rotate(${-9+i*5}deg)`)).join('')
  +`<div class="t" style="left:705px;top:105px;font-size:${t[2]}px">${t[0]}</div><div class="t y" style="left:705px;top:${t[2]>120?285:270}px;font-size:${t[3]}px">${t[1]}</div>`
};
const T={es:{sello:'¿VES EL SELLO?',dato:['ESTE DATO','ESTÁ MAL',190],cuatro:['LA MISMA','4 VENTAS',140,150]},en:{sello:'SEE THE STAMP?',dato:['THIS PART','IS WRONG',180],cuatro:['SAME CARD','SOLD 4×',124,166]}};
(async()=>{const br=await chromium.launch();await Promise.all(Object.keys(M).flatMap(k=>Object.keys(T).map(async l=>{const p=await br.newPage({viewport:{width:1280,height:720}});
 await p.setContent(`<style>${css}</style>`+M[k](T[l][k]),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);await p.screenshot({path:path.join(O,`${k}_${l}.jpg`),type:'jpeg',quality:92});})));await br.close();})();

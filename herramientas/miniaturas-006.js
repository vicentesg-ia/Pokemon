// Miniaturas de #006. Uso: python3 herramientas/fondos-lava.py <tmp> && node herramientas/miniaturas-006.js <tmp>   (0 créditos: fotos reales + fuego propio)
const { chromium } = require('playwright'); const fs=require('fs'); const path=require('path');
const L=process.argv[2], C=path.join(__dirname,'../videos/006-charizard/cartas'), O=path.join(__dirname,'../videos/006-charizard/miniaturas');
const b=(d,f)=>`data:image/${f.endsWith('png')?'png':'jpeg'};base64,`+fs.readFileSync(path.join(d,f)).toString('base64');
const IMG={ed:b(C,'base-1ed-psa10-21506649.jpg'),sh:b(C,'shadowless-psa10-42821018.jpg'),fuego:b(L,'fuego.jpg'),lava:b(L,'lava.png'),grieta:b(L,'grieta.png')};
let s=11;const r=()=>(s=(s*16807)%2147483647)/2147483647;
const chispas=(n,cx,cy,rad)=>'<svg class="f" viewBox="0 0 1280 720" style="mix-blend-mode:screen">'+Array.from({length:n},()=>{const a=r()*6.283,d=rad*(.25+r()),x=cx+Math.cos(a)*d*1.3,y=cy+Math.sin(a)*d,l=5+r()*26,w=1+r()*3.4,ang=a+(r()-.5)*.6;
 return `<line x1="${x}" y1="${y}" x2="${x+Math.cos(ang)*l}" y2="${y+Math.sin(ang)*l}" stroke="${['#fff2b0','#ffc24a','#ff8420'][r()*3|0]}" stroke-width="${w}" stroke-linecap="round" opacity="${.5+r()*.5}"/>`}).join('')+'</svg>';
const css=`@import url('https://fonts.googleapis.com/css2?family=Anton&display=swap');*{margin:0;box-sizing:border-box}body{width:1280px;height:720px;overflow:hidden;position:relative;background:#0a0203}
.f{position:absolute;inset:0;width:1280px;height:720px}.p{position:absolute}.t{position:absolute;font-family:Anton,Impact,sans-serif;line-height:1.06;white-space:nowrap;color:#fff;-webkit-text-stroke:16px #0a0203;paint-order:stroke fill;filter:drop-shadow(0 8px 0 #0a0203) drop-shadow(0 0 26px rgba(0,0,0,.8))}.y{color:#ffd91f}
.c{position:absolute;overflow:hidden}.c img{position:absolute}.c i{position:absolute;inset:0}`;
// carta recortada por su borde (fracciones medidas en cada foto)
const Z={ed:[4452/2653,.1135,.2775,.7690,.6410],sh:[3094/1862,.1190,.2775,.7645,.6410]};
const carta=(k,W,st,luz='',extra='')=>{const [a,x,y,w,h]=Z[k],iw=W/w,ih=iw*a;return `<div class="p" style="${st}"><div class="c" style="position:relative;width:${W}px;height:${ih*h}px;border-radius:${W*.045}px"><img src="${IMG[k]}" style="width:${iw}px;height:${ih}px;left:${-x*iw}px;top:${-y*ih}px"><i style="background:${luz}"></i>${extra}</div></div>`};
// sello ampliado: círculo centrado en el sello de la 1ª edición
const sello=(d,zoom,st)=>{const a=Z.ed[0],iw=d*zoom,ih=iw*a,cx=.1855,cy=.6315;return `<div class="p" style="width:${d}px;height:${d}px;border-radius:50%;overflow:hidden;${st}"><img src="${IMG.ed}" style="position:absolute;width:${iw}px;height:${ih}px;left:${d/2-cx*iw}px;top:${d/2-cy*ih}px"><div style="position:absolute;inset:0;border-radius:50%;box-shadow:inset 0 0 ${d*.16}px ${d*.05}px rgba(255,90,0,.75)"></div></div>`};
const fuego=(o=1,g='radial-gradient(70% 80% at 50% 45%,transparent 30%,rgba(8,0,2,.85) 100%)')=>`<img class="f" src="${IMG.fuego}" style="opacity:${o};object-fit:cover"><div class="f" style="background:${g}"></div>`;
const lava=(top,h)=>`<img class="p" src="${IMG.lava}" style="left:-40px;width:1360px;height:${h}px;top:${top}px">`;
const aura='filter:drop-shadow(0 0 10px #ffe9a0) drop-shadow(0 0 30px #ff9a1f) drop-shadow(0 0 70px #ff4a00);';
const M={
 gemelas:t=>fuego(.75)+carta('sh',560,'left:30px;top:26px;transform:perspective(1500px) rotateY(15deg) rotate(-3deg);filter:drop-shadow(0 20px 40px #000)','linear-gradient(100deg,rgba(10,14,40,.38),rgba(10,10,30,0) 70%,rgba(255,110,10,.30))')
  +carta('ed',560,'right:30px;top:26px;transform:perspective(1500px) rotateY(-15deg) rotate(3deg);'+aura,'linear-gradient(260deg,transparent 60%,rgba(255,130,10,.28))')
  +`<img class="p" src="${IMG.grieta}" style="left:465px;top:-20px;width:350px;height:760px;filter:drop-shadow(0 0 30px #ff5a00)">`+lava(480,330)+chispas(90,640,330,330)
  +`<div class="t y" style="left:0;width:1280px;text-align:center;bottom:22px;font-size:${t[1]}px">${t[0]}</div>`,
 sello:t=>fuego(1,'linear-gradient(90deg,rgba(8,0,2,.25),rgba(8,0,2,.72) 75%)')+carta('ed',520,'left:36px;top:24px;transform:perspective(1400px) rotateY(18deg) rotate(-4deg);'+aura)
  +lava(545,260)
  +`<svg class="f" viewBox="0 0 1280 720"><path d="M112 408 L 838 62 M112 482 L 838 436" stroke="#ffe11f" stroke-width="5" opacity=".9"/><circle cx="96" cy="445" r="40" fill="none" stroke="#ffe11f" stroke-width="8"/></svg>`
  +sello(430,11.5,'left:735px;top:34px;border:12px solid #ffe11f;box-shadow:0 0 60px 14px #ff6a00,0 0 140px 30px #ff3a00')+chispas(110,950,250,300)
  +`<div class="t" style="left:600px;width:680px;text-align:center;bottom:26px;font-size:${t[1]}px">${t[0]}</div>`,
 lava:t=>fuego(1)+carta('ed',610,'left:60px;top:40px;transform:perspective(1300px) rotateX(10deg) rotateY(14deg) rotate(-5deg);'+aura,'linear-gradient(0deg,rgba(255,80,0,.55) 18%,transparent 45%)')
  +lava(455,370)+chispas(120,760,420,420)
  +`<div class="t" style="left:745px;top:110px;font-size:${t[2]}px">${t[0]}</div><div class="t y" style="left:745px;top:${t[4]}px;font-size:${t[3]}px">${t[1]}</div>`
};
const T={es:{gemelas:['¿CUÁL ES?',176],sello:['TODO POR ESTO',112],lava:['MÍRALA','BIEN',170,235,290]},en:{gemelas:['WHICH ONE?',176],sello:['ALL FOR THIS',124],lava:['LOOK','CLOSER',200,176,325]}};
(async()=>{const br=await chromium.launch();await Promise.all(Object.keys(M).flatMap(k=>Object.keys(T).map(async l=>{s=11;const p=await br.newPage({viewport:{width:1280,height:720},deviceScaleFactor:1.5});
 await p.setContent(`<style>${css}</style>`+M[k](T[l][k]),{waitUntil:'load'});await p.evaluate(()=>document.fonts.ready);await p.waitForTimeout(600);await p.screenshot({path:path.join(O,`${k}_${l}.jpg`),type:'jpeg',quality:90});})));await br.close();})();

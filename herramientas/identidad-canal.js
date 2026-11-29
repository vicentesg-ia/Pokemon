// Identidad de los canales: foto de perfil (800×800) y banner (2560×1440), en ES y EN.
// El texto se escribe con las fuentes de crayón de los vídeos (Cabin Sketch + Gochi Hand), incrustadas.
// Uso: node herramientas/identidad-canal.js <fondo_perfil> <fondo_banner> <carpeta_salida>
const {chromium} = require('playwright');
const fs = require('fs');
const path = require('path');

const [fPerfil, fBanner, out] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const b64 = (f) => 'data:image/' + (f.endsWith('.png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64');
const ts = fs.readFileSync(path.join(__dirname, '../remotion/src/fuentes-b64.ts'), 'utf8');
const fuente = (n) => ts.match(new RegExp(`${n} = ['"\`]([^'"\`]+)`))[1];

const C = {papel: '#fbf6e6', tinta: '#22352a', rojo: '#c8442f', verde: '#3b8a3e', verdeOscuro: '#2c6e30'};
const CANALES = {
	es: {l1: 'Crónicas', l2: 'del', l3: 'Entrenador', mono: ['C', 'E'], lema: 'Una crónica por cada Pokémon'},
	en: {l1: 'Trainer', l2: '', l3: 'Chronicles', mono: ['T', 'C'], lema: 'One chronicle for every Pokémon'},
};

const css = `
@font-face{font-family:Crayon;font-weight:700;src:url(data:font/woff2;base64,${fuente('CABIN_SKETCH_B64')}) format('woff2')}
@font-face{font-family:Mano;src:url(data:font/woff2;base64,${fuente('GOCHI_HAND_B64')}) format('woff2')}
*{margin:0;box-sizing:border-box}
body{position:relative;overflow:hidden;background:#000}
.bg{position:absolute;inset:0;background-size:cover;background-position:center}
.crayon{font-family:Crayon;font-weight:700;color:${C.tinta};filter:url(#wax);line-height:.9;white-space:nowrap}
.mano{font-family:Mano;color:${C.rojo};white-space:nowrap}
.papel{position:absolute;background:${C.papel};filter:url(#rough);box-shadow:14px 18px 0 rgba(0,0,0,.30)}
`;
const filtros = `<svg width="0" height="0" style="position:absolute">
<filter id="rough"><feTurbulence type="fractalNoise" baseFrequency="0.035" numOctaves="2" seed="4"/><feDisplacementMap in="SourceGraphic" scale="7"/></filter>
<filter id="wax"><feTurbulence type="fractalNoise" baseFrequency="0.9" numOctaves="2" seed="7" result="n"/>
<feColorMatrix in="n" type="matrix" values="0 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 -1.1 1.45" result="holes"/>
<feComposite in="SourceGraphic" in2="holes" operator="in" result="tex"/>
<feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="1" seed="2" result="w"/><feDisplacementMap in="tex" in2="w" scale="2.5"/></filter></svg>`;

// Perfil: YouTube lo recorta en círculo. El papel del cuaderno (ampliado) llena todo el cuadro,
// un aro de crayón marca el borde del círculo y el texto ocupa el centro.
const huella = (x, y, r) => `<g transform="translate(${x} ${y}) rotate(${r}) scale(1.35)" fill="${C.verdeOscuro}" filter="url(#rough)" opacity=".85">
 <ellipse cx="0" cy="6" rx="9" ry="11"/><ellipse cx="-11" cy="-11" rx="4" ry="7" transform="rotate(-25 -11 -11)"/>
 <ellipse cx="0" cy="-15" rx="4" ry="7"/><ellipse cx="11" cy="-11" rx="4" ry="7" transform="rotate(25 11 -11)"/></g>`;
const fondoCirculo = (bg) => `<div class="bg" style="background-image:url('${bg}');background-size:230%"></div>
<svg width="800" height="800" style="position:absolute;inset:0">
 <circle cx="400" cy="400" r="372" fill="none" stroke="${C.verdeOscuro}" stroke-width="16" filter="url(#rough)" opacity=".9"/>
 <circle cx="400" cy="400" r="350" fill="none" stroke="${C.rojo}" stroke-width="5" stroke-dasharray="26 12" filter="url(#rough)" opacity=".8"/>
 ${[[230, 620, 125], [312, 668, 108], [400, 688, 90], [488, 668, 72], [570, 620, 55]].map(([x, y, r]) => huella(x, y, r)).join('')}
</svg>`;

const perfilNombre = (c, bg) => `${fondoCirculo(bg)}
<div style="position:absolute;left:0;right:0;top:${c.l2 ? 175 : 205}px;display:flex;flex-direction:column;align-items:center;transform:rotate(-4deg)">
 <div class="crayon" style="font-size:${c.l2 ? 138 : 168}px">${c.l1}</div>
 ${c.l2 ? `<div class="mano" style="font-size:72px;line-height:1">${c.l2}</div>` : '<div style="height:14px"></div>'}
 <div class="crayon" style="font-size:${c.l2 ? 118 : 132}px;color:${C.verdeOscuro}">${c.l3}</div>
</div>`;

const perfilMono = (c, bg) => `${fondoCirculo(bg)}
<div style="position:absolute;left:0;right:0;top:150px;display:flex;justify-content:center;transform:rotate(-5deg)">
 <span class="crayon" style="font-size:380px">${c.mono[0]}</span><span class="crayon" style="font-size:380px;color:${C.verdeOscuro};margin-left:-10px">${c.mono[1]}</span>
</div>`;

// Banner: todo lo importante dentro de la zona segura central de 1546×423 (lo que se ve en el móvil).
const banner = (c, bg) => `<div class="bg" style="background-image:url('${bg}')"></div>
<div class="papel" style="left:50%;top:50%;translate:-50% -50%;transform:rotate(-1.5deg);padding:26px 80px 34px;text-align:center">
 <div class="crayon" style="font-size:${c.l2 ? 136 : 160}px">${c.l1}${c.l2 ? ` <span class="mano" style="font-size:90px;filter:none">${c.l2}</span>` : ''} <span style="color:${C.verdeOscuro}">${c.l3}</span></div>
 <div class="mano" style="font-size:70px;margin-top:6px">${c.lema}</div>
</div>`;

(async () => {
	const br = await chromium.launch();
	const p = await br.newPage();
	const shot = async (html, w, h, f) => {
		await p.setViewportSize({width: w, height: h});
		await p.setContent(`<style>${css} body{width:${w}px;height:${h}px}</style>${filtros}${html}`);
		await p.evaluate(() => document.fonts.ready);
		await p.waitForTimeout(400);
		await p.screenshot({path: path.join(out, f), type: 'png'});
	};
	const bp = b64(fPerfil), bb = b64(fBanner);
	for (const [lang, c] of Object.entries(CANALES)) {
		await shot(perfilNombre(c, bp), 800, 800, `perfil-nombre-${lang}.png`);
		await shot(perfilMono(c, bp), 800, 800, `perfil-iniciales-${lang}.png`);
		await shot(banner(c, bb), 2560, 1440, `banner-${lang}.png`);
	}
	await br.close();
})();

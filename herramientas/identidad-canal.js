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
// Siluetas de Pokémon de 1ª generación dibujadas a mano (caja de 100×100, los pies en y=100).
const SIL = {
	bulbasaur: `<ellipse cx="44" cy="76" rx="30" ry="16"/><ellipse cx="78" cy="66" rx="19" ry="15"/>
	 <path d="M20 66 C18 40 34 26 42 18 C50 28 66 40 62 64 Z"/>
	 <path d="M70 54 L69 42 L78 51 Z"/><path d="M86 52 L91 41 L93 55 Z"/>
	 <rect x="18" y="80" width="12" height="20" rx="5"/><rect x="34" y="82" width="11" height="18" rx="5"/>
	 <rect x="56" y="80" width="12" height="20" rx="5"/><rect x="70" y="76" width="12" height="24" rx="5"/>`,
	pikachu: `<path d="M64 86 L84 78 L78 72 L98 56 L93 50 L72 63 L78 67 L60 77 Z"/>
	 <ellipse cx="48" cy="77" rx="18" ry="21"/><ellipse cx="48" cy="43" rx="22" ry="18"/>
	 <path d="M33 32 Q24 8 18 -12 Q34 4 44 27 Z"/><path d="M53 27 Q64 4 80 -10 Q74 10 64 33 Z"/>
	 <ellipse cx="40" cy="97" rx="8" ry="4"/><ellipse cx="57" cy="97" rx="8" ry="4"/>
	 <ellipse cx="38" cy="72" rx="5" ry="7"/>`,
	gengar: `<ellipse cx="50" cy="62" rx="34" ry="30"/>
	 <path d="M22 44 L14 8 L38 34 Z"/><path d="M62 34 L86 8 L78 44 Z"/>
	 <path d="M40 34 L46 18 L52 33 Z"/>
	 <path d="M17 54 L2 46 L16 66 Z"/><path d="M83 54 L98 46 L84 66 Z"/>
	 <ellipse cx="13" cy="74" rx="7" ry="10"/><ellipse cx="87" cy="74" rx="7" ry="10"/>
	 <ellipse cx="35" cy="94" rx="10" ry="7"/><ellipse cx="65" cy="94" rx="10" ry="7"/>
	 <path d="M28 66 Q50 86 72 66 Q50 74 28 66 Z" fill="${C.papel}"/>
	 <path d="M30 52 L42 50 L40 58 Z" fill="${C.rojo}"/><path d="M70 52 L58 50 L60 58 Z" fill="${C.rojo}"/>`,
};
const silueta = (n, x, y, alto) => `<g transform="translate(${x - alto / 2} ${y - alto}) scale(${alto / 100})" fill="${C.verdeOscuro}" filter="url(#suave)">${SIL[n]}</g>`;
const fondoCirculo = (bg) => `<div class="bg" style="background-image:url('${bg}');background-size:230%"></div>
<svg width="800" height="800" style="position:absolute;inset:0">
 <filter id="suave"><feTurbulence type="fractalNoise" baseFrequency="0.05" numOctaves="2" seed="3"/><feDisplacementMap in="SourceGraphic" scale="3"/></filter>
 <circle cx="400" cy="400" r="372" fill="none" stroke="${C.verdeOscuro}" stroke-width="16" filter="url(#rough)" opacity=".9"/>
 <circle cx="400" cy="400" r="350" fill="none" stroke="${C.rojo}" stroke-width="5" stroke-dasharray="26 12" filter="url(#rough)" opacity=".8"/>
 <path d="M205 690 Q400 706 595 690" stroke="${C.verdeOscuro}" stroke-width="5" fill="none" filter="url(#rough)" opacity=".7"/>
 ${silueta('bulbasaur', 268, 692, 118)}${silueta('pikachu', 400, 694, 140)}${silueta('gengar', 532, 692, 122)}
</svg>`;

const perfilNombre = (c, bg) => `${fondoCirculo(bg)}
<div style="position:absolute;left:0;right:0;top:${c.l2 ? 135 : 160}px;display:flex;flex-direction:column;align-items:center;transform:rotate(-4deg)">
 <div class="crayon" style="font-size:${c.l2 ? 138 : 168}px">${c.l1}</div>
 ${c.l2 ? `<div class="mano" style="font-size:72px;line-height:1">${c.l2}</div>` : '<div style="height:14px"></div>'}
 <div class="crayon" style="font-size:${c.l2 ? 118 : 132}px;color:${C.verdeOscuro}">${c.l3}</div>
</div>`;

const perfilMono = (c, bg) => `${fondoCirculo(bg)}
<div style="position:absolute;left:0;right:0;top:115px;display:flex;justify-content:center;transform:rotate(-5deg)">
 <span class="crayon" style="font-size:340px">${c.mono[0]}</span><span class="crayon" style="font-size:340px;color:${C.verdeOscuro};margin-left:-10px">${c.mono[1]}</span>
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

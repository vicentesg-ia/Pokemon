// Identidad de los canales: foto de perfil (800×800) y banner (2560×1440), en ES y EN.
// El texto se escribe con las fuentes de crayón de los vídeos (Cabin Sketch + Gochi Hand), incrustadas.
// Uso: node herramientas/identidad-canal.js <fondo_perfil> <fondo_banner> <carpeta_salida> [perfil | lado|mesa|tres carta1 carta2 ...]
//   Sin variante: perfil + banner clásico. Con variante "lado", "mesa" o "tres" y fotos reales de cartas: solo los banners con cartas.
const {chromium} = require('playwright');
const fs = require('fs');
const path = require('path');

const [fPerfil, fBanner, out, variante, ...cartas] = process.argv.slice(2);
fs.mkdirSync(out, {recursive: true});
const b64 = (f) => 'data:image/' + (f.endsWith('.png') ? 'png' : 'jpeg') + ';base64,' + fs.readFileSync(f).toString('base64');
const ts = fs.readFileSync(path.join(__dirname, '../remotion/src/fuentes-b64.ts'), 'utf8');
const fuente = (n) => ts.match(new RegExp(`${n} = ['"\`]([^'"\`]+)`))[1];

const C = {papel: '#fbf6e6', tinta: '#22352a', rojo: '#c8442f', verde: '#3b8a3e', verdeOscuro: '#2c6e30'};
const CANALES = {
	es: {l1: 'Crónicas', l2: 'del', l3: 'Entrenador', mono: ['C', 'E'], lema: 'Las cartas Pokémon y la historia que hay detrás', lema2: 'Las cartas Pokémon<br>y la historia que hay detrás'},
	en: {l1: 'Trainer', l2: '', l3: 'Chronicles', mono: ['T', 'C'], lema: 'The stories behind Pokémon cards', lema2: 'The stories behind<br>Pokémon cards'},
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

// Perfil con cartas (18-12-2026). Cartas dibujadas en crayón, sin arte oficial: en 98 px una foto no se distinguiría.
// "cartaGrande": las iniciales escritas sobre una carta inclinada. "abanico": el nombre y tres cartas (verde, azul, roja) en lugar de las huellas.
const cartaDibujo = (x, y, w, giro, color, estrella = true) => `<g transform="translate(${x} ${y}) rotate(${giro})" filter="url(#rough)">
 <rect x="${-w / 2 + 10}" y="${-w * 0.7 + 12}" width="${w}" height="${w * 1.4}" rx="${w * 0.07}" fill="rgba(0,0,0,.25)"/>
 <rect x="${-w / 2}" y="${-w * 0.7}" width="${w}" height="${w * 1.4}" rx="${w * 0.07}" fill="#e9c94a" stroke="${C.tinta}" stroke-width="${w * 0.025}"/>
 <rect x="${-w * 0.42}" y="${-w * 0.6}" width="${w * 0.84}" height="${w * 1.2}" rx="${w * 0.04}" fill="${color}" opacity=".92"/>
 <rect x="${-w * 0.34}" y="${-w * 0.45}" width="${w * 0.68}" height="${w * 0.5}" fill="${C.papel}" opacity=".55"/>
 ${estrella ? `<path d="M0 ${-w * 0.33} l${w * 0.05} ${w * 0.1} ${w * 0.11} 0 -${w * 0.09} ${w * 0.07} ${w * 0.04} ${w * 0.11} -${w * 0.11} -${w * 0.07} -${w * 0.11} ${w * 0.07} ${w * 0.04} -${w * 0.11} -${w * 0.09} -${w * 0.07} ${w * 0.11} 0z" fill="${C.papel}"/>` : ''}
 <line x1="${-w * 0.3}" y1="${w * 0.2}" x2="${w * 0.3}" y2="${w * 0.2}" stroke="${C.papel}" stroke-width="${w * 0.04}" opacity=".7"/>
 <line x1="${-w * 0.3}" y1="${w * 0.35}" x2="${w * 0.15}" y2="${w * 0.35}" stroke="${C.papel}" stroke-width="${w * 0.04}" opacity=".7"/>
</g>`;
const aro = `<circle cx="400" cy="400" r="372" fill="none" stroke="${C.verdeOscuro}" stroke-width="16" filter="url(#rough)" opacity=".9"/>
 <circle cx="400" cy="400" r="350" fill="none" stroke="${C.rojo}" stroke-width="5" stroke-dasharray="26 12" filter="url(#rough)" opacity=".8"/>`;
const perfilCartaGrande = (c, bg) => `<div class="bg" style="background-image:url('${bg}');background-size:230%"></div>
<svg width="800" height="800" style="position:absolute;inset:0">${aro}
 ${cartaDibujo(585, 440, 215, 14, C.verde)}</svg>
<div style="position:absolute;left:85px;top:185px;transform:rotate(-6deg)">
 <span class="crayon" style="font-size:300px">${c.mono[0]}</span><span class="crayon" style="font-size:300px;color:${C.verdeOscuro};margin-left:-8px">${c.mono[1]}</span>
</div>`;
const perfilAbanico = (c, bg) => `<div class="bg" style="background-image:url('${bg}');background-size:230%"></div>
<svg width="800" height="800" style="position:absolute;inset:0">${aro}
 ${cartaDibujo(350, 628, 96, -20, C.verde, false)}${cartaDibujo(450, 628, 96, 20, "#3f78b5", false)}${cartaDibujo(400, 608, 104, 0, C.rojo)}</svg>
<div style="position:absolute;left:0;right:0;top:${c.l2 ? 135 : 165}px;display:flex;flex-direction:column;align-items:center;transform:rotate(-4deg)">
 <div class="crayon" style="font-size:${c.l2 ? 130 : 160}px">${c.l1}</div>
 ${c.l2 ? `<div class="mano" style="font-size:66px;line-height:1">${c.l2}</div>` : '<div style="height:10px"></div>'}
 <div class="crayon" style="font-size:${c.l2 ? 112 : 126}px;color:${C.verdeOscuro}">${c.l3}</div>
</div>`;

// Banner: todo lo importante dentro de la zona segura central de 1546×423 (lo que se ve en el móvil).
const banner = (c, bg) => `<div class="bg" style="background-image:url('${bg}')"></div>
<div class="papel" style="left:50%;top:50%;translate:-50% -50%;transform:rotate(-1.5deg);padding:26px 80px 34px;text-align:center">
 <div class="crayon" style="font-size:${c.l2 ? 136 : 160}px">${c.l1}${c.l2 ? ` <span class="mano" style="font-size:90px;filter:none">${c.l2}</span>` : ''} <span style="color:${C.verdeOscuro}">${c.l3}</span></div>
 <div class="mano" style="font-size:70px;margin-top:6px">${c.lema}</div>
</div>`;

// Banners con cartas (desde el formato ranking, 18-12-2026). Siempre fotos reales de cartas.
// Escritorio ve una franja de 2560×423 (y 508-931); móvil, solo el centro de 1546×423 (x 507-2053).
const carta = (src, x, y, alto, giro) => `<img src="${src}" style="position:absolute;left:${x}px;top:${y}px;height:${alto}px;transform:rotate(${giro}deg);border-radius:${alto * 0.035}px;box-shadow:12px 16px 0 rgba(0,0,0,.30)">`;
// "lado": el papel en el centro (zona del móvil) y un abanico de cartas a cada lado (se ve en escritorio y TV).
const bannerLado = (c, bg, cs) => `<div class="bg" style="background-image:url('${bg}')"></div>
${carta(cs[0], 30, 575, 320, -12)}${carta(cs[1], 165, 545, 340, -3)}${carta(cs[2], 300, 565, 320, 7)}
${carta(cs[3], 2030, 565, 320, -7)}${carta(cs[4], 2165, 545, 340, 3)}${carta(cs[5], 2300, 575, 320, 12)}
<div class="papel" style="left:50%;top:50%;translate:-50% -50%;transform:rotate(-1.5deg);padding:26px 70px 34px;text-align:center">
 <div class="crayon" style="font-size:${c.l2 ? 128 : 150}px">${c.l1}${c.l2 ? ` <span class="mano" style="font-size:84px;filter:none">${c.l2}</span>` : ''} <span style="color:${C.verdeOscuro}">${c.l3}</span></div>
 <div class="mano" style="font-size:60px;margin-top:6px">${c.lema}</div>
</div>`;
// "mesa": todo dentro de la zona del móvil; el papel a la izquierda y tres cartas que asoman por la derecha.
const bannerMesa = (c, bg, cs) => `<div class="bg" style="background-image:url('${bg}')"></div>
<div class="papel" style="left:560px;top:528px;transform:rotate(-1.5deg);padding:22px 56px 30px;text-align:left">
 <div class="crayon" style="font-size:${c.l2 ? 112 : 132}px">${c.l1}${c.l2 ? ` <span class="mano" style="font-size:74px;filter:none">${c.l2}</span>` : ''}<br><span style="color:${C.verdeOscuro}">${c.l3}</span></div>
 <div class="mano" style="font-size:50px;margin-top:4px;line-height:1.05">${c.lema2}</div>
</div>
${carta(cs[0], 1470, 565, 320, -9)}${carta(cs[1], 1610, 540, 360, 0)}${carta(cs[2], 1760, 565, 320, 9)}`;

// "tres": como "lado" pero todo dentro de la zona del móvil (x 507-2053): dos cartas a la izquierda, una a la derecha.
const bannerTres = (c, bg, cs) => `<div class="bg" style="background-image:url('${bg}')"></div>
${carta(cs[0], 545, 575, 320, -9)}${carta(cs[1], 680, 555, 340, 4)}
<div class="papel" style="left:1300px;top:718px;translate:-50% -50%;transform:rotate(-1.5deg);padding:16px 48px 22px;text-align:center">
 <div class="crayon" style="font-size:${c.l2 ? 104 : 124}px">${c.l1}${c.l2 ? ` <span class="mano" style="font-size:74px;filter:none">${c.l2}</span>` : ''}<br><span style="color:${C.verdeOscuro}">${c.l3}</span></div>
 <div class="mano" style="font-size:46px;margin-top:2px;line-height:1.05">${c.lema2}</div>
</div>
${carta(cs[2], 1720, 555, 345, 7)}`;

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
	if (variante === 'perfil') {
		for (const [lang, c] of Object.entries(CANALES)) {
			await shot(perfilCartaGrande(c, bp), 800, 800, `perfil-carta-${lang}.png`);
			await shot(perfilAbanico(c, bp), 800, 800, `perfil-abanico-${lang}.png`);
		}
		return await br.close();
	}
	if (variante) {
		const cs = cartas.map(b64);
		for (const [lang, c] of Object.entries(CANALES))
			await shot(({lado: bannerLado, mesa: bannerMesa, tres: bannerTres})[variante](c, bb, cs), 2560, 1440, `banner-${variante}-${lang}.png`);
		return await br.close();
	}
	for (const [lang, c] of Object.entries(CANALES)) {
		await shot(perfilNombre(c, bp), 800, 800, `perfil-nombre-${lang}.png`);
		await shot(perfilMono(c, bp), 800, 800, `perfil-iniciales-${lang}.png`);
		await shot(banner(c, bb), 2560, 1440, `banner-${lang}.png`);
	}
	await br.close();
})();

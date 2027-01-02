import React from 'react';
import {AbsoluteFill, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig, Easing} from 'remotion';
import {C, FUENTE_CRAYON, FUENTE_MANO} from './estilo';
import type {Lang} from './componentes';

// =====================================================================
// Formato del ranking (BIBLIA §4, desde #004): tabla del top, líneas de
// precio con tramos verdes (sube) y rojos (baja), y gráficos por vídeo.
// =====================================================================

export type Tema = {img?: {pared: string; suelo: string}; particula?: string; halo?: string; fondo: string; brillo: string; acento: string; acento2: string; borde: string; cabecera: string; texto: string};
export const TEMAS: Record<string, Tema> = {
	fuego: {fondo: 'radial-gradient(ellipse at 50% 60%, #4a1405 0%, #230803 50%, #0a0302 100%)', brillo: 'rgba(255,120,20,0.35)', acento: '#ff6a00', acento2: '#ffb000', borde: 'rgba(255,140,40,0.9)', cabecera: '#ff6a00', texto: '#fff4e0'},
	// #006: pared de llamas y suelo de lava propios (herramientas/fondos-lava.py), en la carpeta del vídeo
	lava: {img: {pared: '006-charizard/ilustraciones/fuego.jpg', suelo: '006-charizard/ilustraciones/lava.webp'}, fondo: '#0a0302', brillo: 'rgba(255,120,20,0.30)', acento: '#ff6a00', acento2: '#ffb000', borde: 'rgba(255,140,40,0.9)', cabecera: '#e85500', texto: '#fff4e0'},
	agua: {particula: '#bfe9ff', halo: '#3aa0ff', fondo: 'radial-gradient(ellipse at 50% 60%, #0c4a7a 0%, #06243f 50%, #020b16 100%)', brillo: 'rgba(60,170,255,0.35)', acento: '#1f8fe0', acento2: '#7fd4ff', borde: 'rgba(110,200,255,0.9)', cabecera: '#1f78c0', texto: '#eaf7ff'},
	planta: {fondo: 'radial-gradient(ellipse at 50% 45%, #2c4a33 0%, #142218 55%, #070d09 100%)', brillo: 'rgba(242,181,28,0.30)', acento: '#3b8a3e', acento2: '#9ad46b', borde: 'rgba(120,200,110,0.9)', cabecera: '#3b8a3e', texto: '#f3ffe9'},
};
export const TEMA_ACTUAL = {v: 'planta'};
export const tema = () => TEMAS[TEMA_ACTUAL.v] ?? TEMAS.planta;

const VERDE = '#2f9e44';
const ROJO = '#d9381e';

// ---------- Fondo con brasas que suben ----------
export const FondoTema: React.FC = () => {
	const f = useCurrentFrame();
	const T = tema();
	return (
		<AbsoluteFill style={{background: T.fondo, overflow: 'hidden'}}>
			{T.img ? (
				<>
					<Img src={staticFile(T.img.pared)} style={{position: 'absolute', inset: 0, width: '100%', height: '100%', objectFit: 'cover', opacity: 0.5, transform: `scale(${1.08 + 0.05 * Math.sin(f / 90)}) translateY(${Math.sin(f / 60) * 12}px)`}} />
					<AbsoluteFill style={{background: 'radial-gradient(75% 85% at 50% 45%, rgba(8,1,2,0.35) 20%, rgba(8,1,2,0.85) 100%)'}} />
					<Img src={staticFile(T.img.suelo)} style={{position: 'absolute', left: -60 + Math.sin(f / 80) * 25, top: 790, width: 2040, height: 420, opacity: 0.8 + 0.15 * Math.sin(f / 22)}} />
				</>
			) : null}
			<AbsoluteFill style={{background: `radial-gradient(circle at 70% 75%, ${T.brillo}, transparent 50%)`}} />
			{TEMA_ACTUAL.v !== 'planta'
				? new Array(34).fill(0).map((_, i) => {
						const x0 = random(`bx${i}`) * 1920;
						const v = 0.6 + random(`bv${i}`) * 1.4;
						const y = 1100 - ((f * v + random(`by${i}`) * 1100) % 1150);
						const x = x0 + Math.sin((f + i * 30) / 35) * 18;
						const s = 3 + random(`bs${i}`) * 5;
						const o = 0.25 + 0.55 * Math.abs(Math.sin((f + i * 11) / 25));
						return <div key={i} style={{position: 'absolute', left: x, top: y, width: s, height: s, borderRadius: s, background: T.particula ?? '#ffb347', opacity: o, boxShadow: `0 0 10px ${T.halo ?? '#ff7a00'}`, filter: 'blur(0.5px)'}} />;
					})
				: null}
		</AbsoluteFill>
	);
};

// ---------- Datos del ranking de cada vídeo ----------
// Foto real de la McDonald's Black Label (cert 0018639134), del lote de Fanatics (Muse, 20-12-2026).
export const MCD_BL = 'cartas/mcd2002-4-bgs10bl.jpg';
export type FilaRanking = {n: number; carta: string; nombre: Record<Lang, string>; precio: Record<Lang, string>; eur?: string; usd: number};
export const RANKINGS: Record<string, {titulo: Record<Lang, string>; sub: Record<Lang, string>; filas: FilaRanking[]; siguiente?: Record<Lang, string>; lineal?: boolean}> = {
	'004': {
		titulo: {es: 'Las 7 cartas de Charmander mejor pagadas', en: "Charmander's 7 highest-selling cards"},
		sub: {es: 'Su venta más alta · solo TCG', en: 'Highest sale · TCG only'},
		siguiente: {es: 'Siguiente: Nº 005 Charmeleon', en: 'Up next: No. 005 Charmeleon'},
		filas: [
			{n: 1, carta: 'cartas/alt-snap-psa6-cert178180805.png', nombre: {es: 'Snap Charmander (1999) · PSA 6', en: 'Snap Charmander (1999) · PSA 6'}, precio: {es: '1.545.000$ ≈ 1.380.000€', en: '$1,545,000'}, usd: 1545000},
			{n: 2, carta: 'cartas/lc70-reverse-psa10-26261188.jpg', nombre: {es: 'Legendary Collection reverse (2002) · PSA 10', en: 'Legendary Collection reverse (2002) · PSA 10'}, precio: {es: '≈193.000€', en: '$216,000'}, usd: 216000},
			{n: 3, carta: MCD_BL, nombre: {es: "McDonald's Japón (2002) · Beckett 10 Black Label", en: "McDonald's Japan (2002) · Beckett 10 Black Label"}, precio: {es: '≈47.100€', en: '$52,800'}, usd: 52800},
			{n: 4, carta: 'cartas/ex14-48-rev-psa10-68768061-frente.jpg', nombre: {es: 'Crystal Guardians reverse (2006) · PSA 10', en: 'Crystal Guardians reverse (2006) · PSA 10'}, precio: {es: '≈37.200€', en: '$41,700'}, usd: 41700},
			{n: 5, carta: 'cartas/ex14-49-rev-psa10-69362603-frente.jpg', nombre: {es: 'Charmander δ eléctrico, reverse (2006) · PSA 10', en: 'Electric Charmander δ, reverse (2006) · PSA 10'}, precio: {es: '≈33.200€', en: '$37,200'}, usd: 37200},
			{n: 6, carta: 'cartas/ecard1-98-rev-psa10-44413040-frente.jpg', nombre: {es: 'Expedition reverse (2002) · PSA 10', en: 'Expedition reverse (2002) · PSA 10'}, precio: {es: '≈13.900€', en: '$15,600'}, usd: 15600},
			{n: 7, carta: 'cartas/norarity-psa10-28737365-frente.jpg', nombre: {es: 'Japonesa sin símbolo de rareza (1996) · PSA 10', en: 'Japanese No Rarity (1996) · PSA 10'}, precio: {es: '≈13.400€', en: '$15,019'}, usd: 15019},
		],
	},
	'005': {
		titulo: {es: 'Las 7 cartas de Charmeleon mejor pagadas', en: "Charmeleon's 7 highest-selling cards"},
		sub: {es: 'Solo TCG · Ventas al 26-12-2026', en: 'TCG only · Sales as of Dec. 26, 2026'},
		siguiente: {es: 'Siguiente: Nº 006 Charizard', en: 'Up next: No. 006 Charizard'},
		lineal: true,
		filas: [
			{n: 1, carta: 'cartas/sf102-psa10-28699798.jpg', nombre: {es: 'Stormfront 102/100 (2008) · PSA 10', en: 'Stormfront 102/100 (2008) · PSA 10'}, precio: {es: '50.400$ ≈ 47.000€', en: '$50,400'}, usd: 50400},
			{n: 2, carta: 'cartas/cg30-reverse-psa10-65721323.jpg', nombre: {es: 'Charmeleon δ eléctrico, Crystal Guardians reverse (2006) · PSA 10', en: 'Electric Charmeleon δ, Crystal Guardians reverse (2006) · PSA 10'}, precio: {es: '≈22.400€', en: '$24,000'}, usd: 24000},
			{n: 3, carta: 'cartas/lc37-reverse-psa10-65468790.jpg', nombre: {es: 'Legendary Collection reverse (2002) · PSA 10', en: 'Legendary Collection reverse (2002) · PSA 10'}, precio: {es: '≈18.600€', en: '$19,950'}, usd: 19950},
			{n: 4, carta: 'cartas/trr110-psa10-28889453.jpg', nombre: {es: 'EX Team Rocket Returns 110/109 (2004) · PSA 10', en: 'EX Team Rocket Returns 110/109 (2004) · PSA 10'}, precio: {es: '≈15.700€', en: '$16,800'}, usd: 16800},
			{n: 5, carta: 'cartas/jp5-norarity-psa10-43788169.jpg', nombre: {es: 'Set Base japonés, sin símbolo de rareza (1996) · PSA 10', en: 'Japanese Base Set, No Rarity (1996) · PSA 10'}, precio: {es: '≈13.300€', en: '$14,250'}, usd: 14250},
			{n: 6, carta: 'cartas/pk28-funda.jpg', nombre: {es: 'EX Power Keepers reverse (2007) · PSA 10', en: 'EX Power Keepers reverse (2007) · PSA 10'}, precio: {es: '≈7.500€', en: '$8,000'}, usd: 8000},
			{n: 7, carta: 'cartas/dragon99-psa10-42563277.jpg', nombre: {es: 'EX Dragon 99/97 (2003) · PSA 10', en: 'EX Dragon 99/97 (2003) · PSA 10'}, precio: {es: '≈7.500€', en: '$8,000'}, usd: 8000},
		],
	},
	'006': {
		titulo: {es: 'Las 7 cartas de Charizard más caras', en: "Charizard's 7 highest-selling cards"},
		sub: {es: 'Solo TCG · Ventas al 1-1-2027', en: 'TCG only · Sales as of Jan. 1, 2027'},
		siguiente: {es: 'Siguiente: Nº 007 Squirtle', en: 'Up next: No. 007 Squirtle'},
		lineal: true,
		filas: [
			{n: 1, carta: 'cartas/c-base-1ed.jpg', nombre: {es: 'Base Set, 1ª edición (1999) · PSA 10', en: 'Base Set, 1st Edition (1999) · PSA 10'}, precio: {es: 'US$1.380.000', en: '$1,380,000'}, eur: '≈ 1.304.000€', usd: 1380000},
			{n: 2, carta: 'cartas/c-jp-sin.jpg', nombre: {es: 'Japonesa sin símbolo de rareza (1996) · PSA 10', en: 'Japanese No Rarity Symbol (1996) · PSA 10'}, precio: {es: 'US$1.232.200', en: '$1,232,200'}, eur: '≈ 1.164.000€', usd: 1232200},
			{n: 3, carta: 'cartas/c-legendary.jpg', nombre: {es: 'Legendary Collection reverse (2002) · PSA 10', en: 'Legendary Collection reverse (2002) · PSA 10'}, precio: {es: 'US$600.000', en: '$600,000'}, eur: '≈ 567.000€', usd: 600000},
			{n: 4, carta: 'cartas/c-jp-estrella.jpg', nombre: {es: 'Base Set japonés (1996) · Beckett 10 Black Label', en: 'Japanese Base Set (1996) · Beckett 10 Black Label'}, precio: {es: 'US$518.500', en: '$518,500'}, eur: '≈ 490.000€', usd: 518500},
			{n: 5, carta: 'cartas/c-gs-en.jpg', nombre: {es: 'Gold Star, EX Dragon Frontiers (2006) · PSA 10', en: 'Gold Star, EX Dragon Frontiers (2006) · PSA 10'}, precio: {es: 'US$504.000', en: '$504,000'}, eur: '≈ 476.000€', usd: 504000},
			{n: 6, carta: 'cartas/c-gs-jp.jpg', nombre: {es: 'Gold Star japonesa, sin sello (2006) · PSA 10', en: 'Japanese Gold Star, no stamp (2006) · PSA 10'}, precio: {es: 'US$329.400', en: '$329,400'}, eur: '≈ 311.000€', usd: 329400},
			{n: 7, carta: 'cartas/c-gs-jp1ed.jpg', nombre: {es: 'Gold Star japonesa, 1ª edición (2006) · PSA 10', en: 'Japanese Gold Star, 1st Edition (2006) · PSA 10'}, precio: {es: 'US$268.400', en: '$268,400'}, eur: '≈ 254.000€', usd: 268400},
		],
	},
};

// Ancho de la barra: escala logarítmica (de 200 $ a 400.000 $ = ancho completo). La del nº 1 se sale del marco.
const anchoBarra = (usd: number, max: number, tope?: number) => (tope ? (max * usd) / tope : max * Math.max(0.05, (Math.log10(usd) - 2.3) / (5.6 - 2.3))); // desde #005 (tope): proporcional al precio, como pide la BIBLIA §4

// modo: intro | rev<N> (desvela la fila N) | hasta<N> (filas N..7 desveladas, quieto) | full | next
export const Ranking: React.FC<{video: string; modo: string; lang: Lang; raiz: string; luces?: {n: number; s: Record<Lang, number>; color?: string}[]}> = ({video, modo, lang, raiz, luces}) => {
	const f = useCurrentFrame();
	const {durationInFrames: d, fps} = useVideoConfig();
	const R = RANKINGS[video];
	const T = tema();
	const t = (x: number) => Math.round(x * d);

	const rev = modo.startsWith('rev') ? parseInt(modo.slice(3), 10) : null;
	const hasta = modo.startsWith('hasta') ? parseInt(modo.slice(5), 10) : null;
	const tapa = modo.endsWith('x'); // rev2x: se ve la carta, pero su precio sigue tapado
	const todo = modo === 'full' || modo === 'next';
	const intro = modo === 'intro';
	// fila n visible (0 = difuminada, 1 = nítida)
	const nitidez = (n: number) => {
		if (todo) return 1;
		if (rev !== null) {
			if (n > rev) return 1;
			if (n === rev) return interpolate(f, [Math.round(0.6 * fps), Math.round(1.2 * fps)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
			return 0;
		}
		if (hasta !== null) return n >= hasta ? 1 : 0;
		if (intro && n === 7) {
			// destello de la fila 7 cuando la voz dice su precio
			return interpolate(f, [t(0.17), t(0.2), t(0.33), t(0.37)], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		}
		return 0;
	};

	const X0 = 110;
	const Y0 = 60;
	const ANCHO = 1700;
	const CAB = 96;
	const FILA = 124;
	const BX = 260; // inicio de la barra (dentro del panel)
	const conEuros = lang === 'es' && R.filas.some((x) => x.eur); // desde #006: euros en pequeño junto al precio
	const BMAX = conEuros ? 860 : 1000;

	// cámara
	let escala = 1;
	let ty = 0;
	let tx = 0;
	if (modo === 'cae') {
		const e = spring({frame: f, fps, config: {damping: 13, mass: 0.9}});
		ty = (1 - e) * -1150;
		escala = 1.02 + 0.05 * (f / d);
	} else if (intro) {
		const p = interpolate(f, [0, t(0.7)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
		escala = 1.18;
		ty = interpolate(p, [0, 1], [-150, 120]);
	} else if (rev !== null) {
		const fila = rev - 1;
		const cy = Y0 + CAB + fila * FILA + FILA / 2;
		const p = interpolate(f, [0, d], [0, 1], {extrapolateRight: 'clamp'});
		escala = 1.0 + 0.06 * p;
		ty = (540 - cy) * 0.06 * p;
	} else if (modo === 'next') {
		const p = interpolate(f, [t(0.05), t(0.4)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
		escala = 1 - 0.46 * p;
		tx = -470 * p;
	} else {
		escala = interpolate(f, [0, d], [1, 1.06]);
	}

	const panel = (
		<div style={{position: 'absolute', left: X0, top: Y0, width: ANCHO, height: CAB + 7 * FILA + 20, border: `5px solid ${T.borde}`, borderRadius: 22, background: 'rgba(18,6,3,0.84)', boxShadow: `0 0 50px ${T.brillo}`}}>
			<div style={{height: CAB, background: T.cabecera, borderRadius: '16px 16px 0 0', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 34px'}}>
				<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 50, color: '#fff', textShadow: '0 3px 0 rgba(0,0,0,0.45)', whiteSpace: 'nowrap'}}>{R.titulo[lang]}</div>
				<div style={{fontFamily: FUENTE_MANO, fontSize: 40, color: '#fff3d6', whiteSpace: 'nowrap'}}>{R.sub[lang]}</div>
			</div>
			{R.filas.map((fila, i) => {
				const n = fila.n;
				const nit = nitidez(n);
				const borr = 1 - nit;
				const y = CAB + 10 + i * FILA;
				// las barras crecen de abajo arriba en la intro
				const ini = intro ? t(0.02 + (7 - n) * 0.05) : 0;
				const crece = intro ? interpolate(f, [ini, ini + 14], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 1;
				const w = anchoBarra(fila.usd, R.lineal ? (conEuros ? 900 : 1040) : BMAX, R.lineal ? R.filas[0].usd : undefined) * crece;
				const uno = n === 1;
				const eur = lang === 'es' && fila.eur ? <span style={{fontFamily: FUENTE_MANO, fontWeight: 400, fontSize: 40, marginLeft: 16}}>{fila.eur}</span> : null;
				const escondida = uno && nit < 0.5;
				const luz = luces?.find((l) => l.n === n);
				const brilloLuz = luz ? interpolate(f, [Math.round(luz.s[lang] * fps), Math.round(luz.s[lang] * fps) + 8], [0, 1.5], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
				const brilloRev = luz ? brilloLuz : rev === n ? interpolate(f, [Math.round(0.5 * fps), Math.round(0.9 * fps), Math.round(2.2 * fps)], [0, 1, 0.25], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
				return (
					<div key={n} style={{position: 'absolute', left: 0, top: y, width: ANCHO - 10, height: FILA - 8, background: brilloRev > 0 ? `rgba(${luz?.color ?? '255,170,40'},${0.28 * brilloRev})` : 'transparent', borderRadius: 14}}>
						<div style={{position: 'absolute', left: 22, top: 6, width: 80, textAlign: 'center', fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: uno ? 92 : 76, color: uno ? '#ffd21f' : T.texto, lineHeight: 1.15, textShadow: '0 3px 0 #000'}}>{n}</div>
						{escondida ? (
							<div style={{position: 'absolute', left: 122, top: 4, width: 74, height: 106, border: `4px dashed ${T.acento2}`, borderRadius: 8, background: '#0a0503', color: '#ffd21f', fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 64, textAlign: 'center', lineHeight: '100px'}}>?</div>
						) : (
							<Img src={staticFile(`${raiz}/${fila.carta}`)} style={{position: 'absolute', left: 122, top: 3, height: 108, width: 74, objectFit: 'cover', borderRadius: 6, filter: `blur(${7 * borr}px) brightness(${0.7 + 0.3 * nit})`, boxShadow: '0 4px 10px rgba(0,0,0,0.6)'}} />
						)}
						<div style={{position: 'absolute', left: BX, top: 4, fontFamily: FUENTE_MANO, fontSize: 38, color: T.texto, whiteSpace: 'nowrap', filter: `blur(${9 * borr}px)`, opacity: 0.4 + 0.6 * nit}}>{fila.nombre[lang]}</div>
						<div style={{position: 'absolute', left: BX, top: 58, height: 42, width: uno ? Math.min(w, 2400) : w, borderRadius: 12, background: `linear-gradient(90deg, ${T.acento}, ${T.acento2} 75%, #fff3a0)`, filter: `blur(${3 * borr}px)`, boxShadow: uno ? `0 0 30px ${T.acento2}` : 'none'}} />
						{!uno ? (
							<div style={{position: 'absolute', left: BX + w + 24, top: 46, fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 58, color: '#fff', whiteSpace: 'nowrap', filter: `blur(${12 * borr}px)`, textShadow: '0 3px 0 #000'}}>{tapa && n === rev ? '?????' : <>{fila.precio[lang]}{eur}</>}</div>
						) : (
							<div style={{position: 'absolute', right: 40, top: -6, fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 66, color: '#fff', whiteSpace: 'nowrap', filter: `blur(${14 * borr}px)`, textShadow: '0 0 6px #000, 0 4px 0 #000', opacity: escondida ? 0.8 : 1}}>{escondida ? '?????' : <>{fila.precio[lang]}{eur}</>}</div>
						)}
					</div>
				);
			})}
		</div>
	);

	const interrogacion = intro ? interpolate(f, [t(0.8), t(0.86)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;

	return (
		<AbsoluteFill>
			<FondoTema />
			<AbsoluteFill style={{transform: `translate(${tx}px, ${ty}px) scale(${escala})`, transformOrigin: '50% 50%'}}>
				{panel}
				{interrogacion > 0 ? (
					<div style={{position: 'absolute', left: X0 + 1300, top: Y0 + CAB - 40, fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 260, color: '#ffd21f', opacity: interrogacion, transform: `rotate(-8deg) scale(${0.6 + 0.4 * interrogacion})`, textShadow: '0 0 30px #ff8c00, 0 6px 0 #000', filter: 'url(#rough)'}}>?</div>
				) : null}
			</AbsoluteFill>
			{modo === 'next' ? <TablaSiguiente lang={lang} texto={R.siguiente?.[lang] ?? ''} /> : null}
		</AbsoluteFill>
	);
};

const TablaSiguiente: React.FC<{lang: Lang; texto: string}> = ({texto}) => {
	const f = useCurrentFrame();
	const {durationInFrames: d} = useVideoConfig();
	const T = tema();
	const t = (x: number) => Math.round(x * d);
	const ent = interpolate(f, [t(0.3), t(0.5)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	const q = interpolate(f, [t(0.62), t(0.7)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const fin = interpolate(f, [d - 14, d - 2], [1, 0.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return (
		<AbsoluteFill style={{opacity: ent * fin}}>
			<div style={{position: 'absolute', left: 1010 + (1 - ent) * 300, top: 170, width: 820, height: 700, border: `5px dashed ${T.borde}`, borderRadius: 22, background: 'rgba(18,6,3,0.7)'}}>
				{new Array(5).fill(0).map((_, i) => (
					<div key={i} style={{position: 'absolute', left: 40, top: 60 + i * 125, display: 'flex', alignItems: 'center', gap: 30, filter: 'blur(6px)', opacity: 0.6}}>
						<div style={{width: 60, height: 90, borderRadius: 6, background: '#5a3020'}} />
						<div style={{width: 200 + 380 * random(`nb${i}`), height: 36, borderRadius: 10, background: T.acento}} />
					</div>
				))}
				<div style={{position: 'absolute', left: 280, top: 140, width: 250, height: 350, border: `8px solid ${T.acento2}`, borderRadius: 20, filter: 'url(#rough)', opacity: q, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 240, color: '#ffd21f', textShadow: '0 0 30px #ff8c00'}}>?</div>
				</div>
			</div>
			<div style={{position: 'absolute', left: 1010, width: 820, top: 900, textAlign: 'center', fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 64, color: '#fff', textShadow: '0 4px 0 #000', whiteSpace: 'nowrap', opacity: q}}>{texto}</div>
		</AbsoluteFill>
	);
};

// ---------- Líneas de precio con tramos de colores ----------
type PuntoLinea = {x: number; y: number; fecha: Record<Lang, string>; precio?: Record<Lang, string>; nota?: Partial<Record<Lang, string>>; abajo?: boolean; grande?: boolean; dx?: number};
export type LineaDef = {
	titulo: Record<Lang, string>;
	pts: PuntoLinea[];
	desde?: number; // índice del primer punto que se anima (los anteriores ya están dibujados)
	carta?: string;
	cartaPos?: {left: number; top: number; alto: number; giro?: number};
	lema?: Record<Lang, string>;
	lemaPos?: React.CSSProperties;
	lemaColor?: 'verde' | 'rojo';
	tituloPos?: React.CSSProperties;
	retroceso?: number; // escala final de la cámara (para que quepa un punto que se sale del marco)
	contador?: {usd: number; es: (v: number) => string; en: (v: number) => string};
	ventana?: [number, number];
};

const fmtUsdEs = (v: number) => Math.round(v).toLocaleString('de-DE') + '$';
const fmtUsdEn = (v: number) => '$' + Math.round(v).toLocaleString('en-US');

export const LINEAS: Record<string, LineaDef> = {
	linea038: {
		titulo: {es: 'Promo 038 · Beckett 10 Black Label', en: 'Promo 038 · Beckett 10 Black Label'},
		pts: [
			{x: 300, y: 300, fecha: {es: 'jul. 2026', en: 'Jul 2026'}, precio: {es: '≈6.800€', en: '$7,632'}, nota: {es: 'Goldin · 63 pujas', en: 'Goldin · 63 bids'}, grande: true},
			{x: 780, y: 560, fecha: {es: 'sept.', en: 'Sept'}, precio: {es: '≈3.100€', en: '$3,500'}, dx: 90},
			{x: 1180, y: 630, fecha: {es: '25 oct.', en: 'Oct 25'}, precio: {es: '≈2.700€', en: '$2,979'}, dx: 60},
			{x: 1520, y: 690, fecha: {es: '29 oct.', en: 'Oct 29'}, precio: {es: '≈2.100€', en: '$2,372'}},
		],
		carta: 'cartas/038-bgs10bl-0020387930.jpg', cartaPos: {left: 1520, top: 70, alto: 380, giro: 4},
		lema: {es: '−69% en 3 meses', en: '−69% in 3 months'}, lemaPos: {left: 560, top: 110}, lemaColor: 'rojo',
		tituloPos: {left: 100, top: 40},
	},
	lineaTopsun: {
		titulo: {es: 'Topsun reverso azul · PSA 10', en: 'Topsun Blue Back · PSA 10'},
		pts: [
			{x: 280, y: 780, fecha: {es: 'abr. 2025', en: 'Apr 2025'}, precio: {es: '≈3.100€', en: '$3,480'}, dx: -30},
			{x: 760, y: 290, fecha: {es: 'oct. 2025', en: 'Oct 2025'}, precio: {es: '≈20.100€', en: '$22,500'}, grande: true},
			{x: 1240, y: 540, fecha: {es: 'sept. 2026', en: 'Sept 2026'}, precio: {es: '≈10.400€', en: '$11,700'}, dx: 100},
			{x: 1600, y: 700, fecha: {es: 'nov. 2026', en: 'Nov 2026'}, precio: {es: '≈6.100€', en: '$6,794'}},
		],
		carta: 'cartas/topsun-psa10-116387548-frente.jpg', cartaPos: {left: 1560, top: 60, alto: 360, giro: 4},
		tituloPos: {left: 100, top: 40},
	},
	lineaExp: {
		titulo: {es: 'Expedition #98 reverse · PSA 10 · la misma copia (cert. 44413040)', en: 'Expedition #98 reverse · PSA 10 · same copy (cert 44413040)'},
		pts: [
			{x: 300, y: 800, fecha: {es: 'mar. 2026', en: 'Mar 2026'}, precio: {es: '≈3.100€', en: '$3,450'}},
			{x: 1180, y: 330, fecha: {es: 'oct. 2026 · Fanatics', en: 'Oct 2026 · Fanatics'}, precio: {es: '≈13.900€', en: '$15,600'}, nota: {es: '22 pujas', en: '22 bids'}, grande: true},
		],
		carta: 'cartas/ecard1-98-rev-psa10-44413040-frente.jpg', cartaPos: {left: 1510, top: 110, alto: 560, giro: 4},
		lema: {es: '×4,5 en 7 meses', en: '4.5× in 7 months'}, lemaPos: {left: 160, top: 300}, lemaColor: 'verde',
		tituloPos: {left: 0, right: 0, bottom: 40, textAlign: 'center'},
		ventana: [0.12, 0.4],
	},
	lineaMcd: {
		titulo: {es: "McDonald's Japón 2002 · Nº 4 · julio de 2026", en: "McDonald's Japan 2002 · #4 · July 2026"},
		pts: [
			{x: 380, y: 720, dx: -80, fecha: {es: 'PSA 10 · eBay · 65 pujas', en: 'PSA 10 · eBay · 65 bids'}, precio: {es: '≈6.250€', en: '$7,000'}, nota: {es: 'récord en PSA 10', en: 'PSA 10 record'}},
			{x: 1060, y: 330, fecha: {es: 'Black Label · Fanatics · 61 pujas', en: 'Black Label · Fanatics · 61 bids'}, precio: {es: '52.800$', en: '$52,800'}, nota: {es: '≈47.100€', en: ''}, grande: true, dx: -60},
		],
		carta: MCD_BL, cartaPos: {left: 1460, top: 90, alto: 620, giro: 4},
		lema: {es: '×7,5 por la etiqueta', en: '7.5× for the label'}, lemaPos: {left: 860, top: 780}, lemaColor: 'verde',
		tituloPos: {left: 0, right: 0, bottom: 40, textAlign: 'center'},
		ventana: [0.1, 0.55],
	},
	lineaLC1: {
		titulo: {es: 'Legendary Collection reverse · PSA 10 · 2026', en: 'Legendary Collection reverse · PSA 10 · 2026'},
		pts: [
			{x: 220, y: 830, fecha: {es: 'mar.', en: 'Mar'}, precio: {es: '≈19.800€', en: '$22,200'}},
			{x: 460, y: 720, fecha: {es: 'abr.', en: 'Apr'}, precio: {es: '≈32.100€', en: '$36,000'}},
			{x: 700, y: 770, fecha: {es: 'jun.', en: 'Jun'}, abajo: true},
			{x: 1000, y: 330, fecha: {es: '21 sept. · Fanatics', en: 'Sept 21 · Fanatics'}, precio: {es: '2 × 216.000$', en: '2 × $216,000'}, nota: {es: '≈193.000€ cada una', en: ''}, grande: true},
		],
		carta: 'cartas/lc70-reverse-psa10-26261188.jpg', cartaPos: {left: 1600, top: 70, alto: 330, giro: 4},
		lema: {es: '×10 en 6 meses', en: '×10 in 6 months'}, lemaPos: {left: 140, top: 400}, lemaColor: 'verde',
		tituloPos: {left: 0, right: 0, bottom: 40, textAlign: 'center'},
	},
	lineaLC2: {
		titulo: {es: 'Legendary Collection reverse · PSA 10 · 2026', en: 'Legendary Collection reverse · PSA 10 · 2026'},
		pts: [
			{x: 220, y: 830, fecha: {es: 'mar.', en: 'Mar'}},
			{x: 460, y: 720, fecha: {es: 'abr.', en: 'Apr'}},
			{x: 700, y: 770, fecha: {es: 'jun.', en: 'Jun'}, abajo: true},
			{x: 1000, y: 330, fecha: {es: 'sept.', en: 'Sept'}, precio: {es: '≈193.000€', en: '$216,000'}},
			{x: 1230, y: 510, fecha: {es: 'oct.', en: 'Oct'}, precio: {es: '≈85.700€', en: '$96,000'}, abajo: true},
			{x: 1440, y: 540, fecha: {es: 'nov.', en: 'Nov'}, precio: {es: '≈75.000€', en: '$84,000'}},
			{x: 1650, y: 556, fecha: {es: 'nov.', en: 'Nov'}, precio: {es: '≈69.600€', en: '$78,000'}, abajo: true, grande: true, dx: -60},
		],
		desde: 3,
		carta: 'cartas/lc70-reverse-psa10-26261188.jpg', cartaPos: {left: 1600, top: 70, alto: 330, giro: 4},
		lema: {es: 'Menos de la mitad\nen 6 semanas', en: 'Less than half\nin 6 weeks'}, lemaPos: {left: 1060, top: 760, fontSize: 80}, lemaColor: 'rojo',
		tituloPos: {left: 0, right: 0, bottom: 40, textAlign: 'center'},
	},
	lineaSnap1: {
		titulo: {es: 'Snap Charmander', en: 'Snap Charmander'},
		pts: [
			{x: 300, y: 832, fecha: {es: 'nov. 2023 · PSA 7', en: 'Nov 2023 · PSA 7'}, precio: {es: '79.300$', en: '$79,300'}, nota: {es: '≈70.800€', en: ''}, abajo: true},
			{x: 1150, y: 351, fecha: {es: 'ago. 2026 · PSA 8', en: 'Aug 2026 · PSA 8'}, precio: {es: '640.500$', en: '$640,500'}, nota: {es: '≈572.000€', en: ''}, grande: true},
		],
		carta: 'cartas/alt-snap-psa6-cert178180805.png', cartaPos: {left: 120, top: 110, alto: 460, giro: -4},
		tituloPos: {right: 90, bottom: 40},
	},
	lineaSnap2: {
		titulo: {es: 'Snap Charmander', en: 'Snap Charmander'},
		pts: [
			{x: 300, y: 832, fecha: {es: 'PSA 7', en: 'PSA 7'}, precio: {es: '79.300$', en: '$79,300'}, abajo: true},
			{x: 1150, y: 351, fecha: {es: 'PSA 8', en: 'PSA 8'}, precio: {es: '640.500$', en: '$640,500'}, abajo: true, dx: -160},
			{x: 1500, y: -430, fecha: {es: '', en: ''}},
		],
		desde: 1,
		retroceso: 0.55,
		contador: {usd: 1545000, es: fmtUsdEs, en: fmtUsdEn},
		carta: 'cartas/alt-snap-psa6-cert178180805.png', cartaPos: {left: 120, top: 110, alto: 460, giro: -4},
		tituloPos: {right: 90, bottom: 40},
	},
};

const Aparece: React.FC<{inicio: number; children: React.ReactNode; style?: React.CSSProperties}> = ({inicio, children, style}) => {
	const f = useCurrentFrame();
	const p = interpolate(f, [inicio, inicio + 12], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	if (p <= 0) return null;
	const pasos = Math.floor(p * 9) / 9;
	return <div style={{clipPath: `inset(-20% ${100 - pasos * 100}% -20% -5%)`, ...style}}>{children}</div>;
};

export const LineaPrecio: React.FC<{nombre: string; lang: Lang; raiz: string}> = ({nombre, lang, raiz}) => {
	const f = useCurrentFrame();
	const {durationInFrames: d, fps} = useVideoConfig();
	const L = LINEAS[nombre];
	const t = (x: number) => Math.round(x * d);
	const desde = L.desde ?? 0;
	const [v0, v1] = L.ventana ?? [0.08, 0.6];
	const segs = L.pts.slice(1).map((p, i) => ({a: L.pts[i], b: p, i}));
	const nuevos = segs.filter((s) => s.i >= desde);
	const largo = (s: {a: PuntoLinea; b: PuntoLinea}) => Math.hypot(s.b.x - s.a.x, s.b.y - s.a.y);
	const total = nuevos.reduce((a, s) => a + largo(s), 0) || 1;
	const p = interpolate(f, [t(v0), t(v1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.sin)});
	let acum = 0;
	const prog: Record<number, number> = {};
	nuevos.forEach((s) => {
		const l = largo(s);
		prog[s.i] = Math.max(0, Math.min(1, (p * total - acum) / l));
		acum += l;
	});
	const visiblePunto = (k: number) => (k <= desde ? 1 : prog[k - 1] >= 0.98 ? 1 : 0);
	const ret = L.retroceso ? interpolate(f, [t(0.25), t(0.62)], [1, L.retroceso], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}) : 1;
	const T = tema();
	const papel = TEMA_ACTUAL.v === 'fuego' ? '#fbf3e4' : C.papel;
	const ult = L.pts[L.pts.length - 1];
	// punto proyectado con la cámara (origen abajo en el centro)
	const proy = (x: number, y: number) => ({x: 960 + (x - 960) * ret, y: 1080 + (y - 1080) * ret});
	const cont = L.contador ? interpolate(f, [t(0.6), t(0.72)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)}) : 0;
	return (
		<AbsoluteFill style={{background: `radial-gradient(ellipse at center, #fffaf0 0%, ${papel} 60%, #efe0c0 100%)`}}>
			<svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
				<rect width="100%" height="100%" filter="url(#papel)" />
			</svg>
			<AbsoluteFill style={{transform: `scale(${ret})`, transformOrigin: '50% 100%'}}>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					{segs.map((s) => {
						const sube = s.b.y < s.a.y;
						const l = largo(s);
						const pr = s.i < desde ? 1 : prog[s.i] ?? 0;
						return <path key={s.i} d={`M ${s.a.x} ${s.a.y} L ${s.b.x} ${s.b.y}`} stroke={sube ? VERDE : ROJO} strokeWidth={15 / ret} fill="none" strokeLinecap="round" filter="url(#rough)" strokeDasharray={l} strokeDashoffset={l * (1 - pr)} opacity={s.i < desde ? 0.55 : 1} />;
					})}
					{L.pts.map((pt, k) => (visiblePunto(k) && pt.fecha[lang] !== '' ? <circle key={k} cx={pt.x} cy={pt.y} r={13 / ret} fill={C.tinta} /> : null))}
				</svg>
				{L.pts.map((pt, k) => {
					if (!pt.precio && !pt.fecha[lang]) return null;
					if (!visiblePunto(k)) return null;
					const viejo = k < desde;
					const top = pt.abajo ? pt.y + 30 : pt.y - (pt.precio ? (pt.nota?.[lang] ? 210 : 165) : 80);
					return (
						<div key={k} style={{position: 'absolute', left: pt.x - 260 + (pt.dx ?? 0), top, width: 520, textAlign: 'center', opacity: viejo ? 0.6 : 1}}>
							<div style={{fontFamily: FUENTE_MANO, fontSize: 42, color: C.tinta, whiteSpace: 'nowrap'}}>{pt.fecha[lang]}</div>
							{pt.precio ? <div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: pt.grande ? 96 : 70, color: pt.grande ? C.rojo : C.tinta, whiteSpace: 'nowrap', lineHeight: 1.05, filter: 'url(#wax)'}}>{pt.precio[lang]}</div> : null}
							{pt.nota?.[lang] ? <div style={{fontFamily: FUENTE_MANO, fontSize: 38, color: C.tinta, whiteSpace: 'nowrap'}}>{pt.nota[lang]}</div> : null}
						</div>
					);
				})}
			</AbsoluteFill>
			{L.carta && L.cartaPos ? (
				<div style={{position: 'absolute', left: L.cartaPos.left, top: L.cartaPos.top, height: L.cartaPos.alto, opacity: interpolate(f, [t(0.02), t(0.1)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `rotate(${L.cartaPos.giro ?? 4}deg)`, filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.3))'}}>
					<Img src={staticFile(`${raiz}/${L.carta}`)} style={{height: '100%', borderRadius: 12}} />
				</div>
			) : null}
			<Aparece inicio={t(0.02)} style={{position: 'absolute', ...(L.tituloPos ?? {left: 100, top: 40}), fontFamily: FUENTE_MANO, fontSize: 52, color: C.tinta, whiteSpace: 'nowrap'}}>{L.titulo[lang]}</Aparece>
			{L.lema ? <Aparece inicio={t(0.66)} style={{position: 'absolute', fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 104, lineHeight: 1.05, color: L.lemaColor === 'verde' ? VERDE : ROJO, whiteSpace: 'pre', filter: 'url(#wax)', ...(L.lemaPos ?? {left: 180, top: 250})}}>{L.lema[lang]}</Aparece> : null}
			{L.contador && cont > 0 ? (() => {
				const q = proy(ult.x, ult.y);
				const v = L.contador!.usd * cont;
				return (
					<div style={{position: 'absolute', left: q.x - 640, top: q.y - 40, width: 720, textAlign: 'right'}}>
						<div style={{display: 'inline-block', background: papel, padding: '14px 40px 20px', boxShadow: '10px 14px 0 rgba(0,0,0,0.3)', transform: 'rotate(-2deg)', textAlign: 'center'}}>
							<div style={{fontFamily: FUENTE_MANO, fontSize: 42, color: C.tinta, whiteSpace: 'nowrap'}}>{lang === 'es' ? 'PSA 6 · Alt · 19 nov. 2026 · 58 pujas' : 'PSA 6 · Alt · Nov 19, 2026 · 58 bids'}</div>
							<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 120, color: C.rojo, lineHeight: 1.05, whiteSpace: 'nowrap'}}>{L.contador![lang](v)}</div>
							{lang === 'es' ? <div style={{fontFamily: FUENTE_MANO, fontSize: 46, color: C.tinta, whiteSpace: 'nowrap', opacity: cont}}>≈1.380.000€</div> : null}
						</div>
					</div>
				);
			})() : null}
		</AbsoluteFill>
	);
};

// ---------- Carta con zoom a un detalle (número, texto, sello) ----------
export type Nota = {t: number; es: string; en: string; color?: 'rojo' | 'verde' | 'tinta'; grande?: boolean};
export const ZoomCarta: React.FC<{src: string; lang: Lang; foco?: [number, number]; zoom?: number; zoomAt?: [number, number]; etiqueta?: Record<Lang, string>; notas?: Nota[]; brillo?: boolean; alto?: number; circulo?: {x: number; y: number; r: number; t: number}; dorso?: string; dorsoAt?: number; dorsoFin?: number; ratio?: number}> = ({ratio = 0.716, dorsoFin, src, lang, foco = [50, 50], zoom = 1, zoomAt = [0.2, 0.55], etiqueta, notas = [], brillo, alto = 880, circulo, dorso, dorsoAt}) => {
	const f = useCurrentFrame();
	const {durationInFrames: d, fps} = useVideoConfig();
	const t = (x: number) => Math.round(x * d);
	const ent = spring({frame: f, fps, config: {damping: 15, mass: 0.8}});
	const z = interpolate(f, [t(zoomAt[0]), t(zoomAt[1])], [1, zoom], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)});
	const giro = Math.sin(f / 50) * 4;
	const brilloX = (f * 6) % 900 - 300;
	const vuelta = dorso && dorsoAt !== undefined ? (dorsoFin !== undefined ? interpolate(f, [t(dorsoAt), t(dorsoAt) + 18, t(dorsoFin), t(dorsoFin) + 18], [0, 180, 180, 360], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)}) : interpolate(f, [t(dorsoAt), t(dorsoAt) + 18], [0, 180], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.inOut(Easing.cubic)})) : 0;
	const conNotas = notas.length > 0;
	const papel = TEMA_ACTUAL.v === 'fuego' ? '#fbf3e4' : C.papel;
	const caja = {w: Math.round(alto * ratio), h: alto};
	return (
		<AbsoluteFill>
			<FondoTema />
			<div style={{position: 'absolute', left: conNotas ? 170 : 960 - caja.w / 2, top: (1080 - alto) / 2 + 20, width: caja.w, height: caja.h, transform: `perspective(1600px) translateY(${(1 - ent) * 300}px) rotateY(${giro + vuelta}deg)`, opacity: ent, transformStyle: 'preserve-3d'}}>
				<div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 18, boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 90px rgba(255,140,30,0.45)', backfaceVisibility: 'hidden', background: '#111'}}>
					<Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'contain', transform: `scale(${z})`, transformOrigin: `${foco[0]}% ${foco[1]}%`}} />
					{brillo ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${brilloX / 9}%, rgba(255,255,255,0.4) ${brilloX / 9 + 8}%, rgba(255,140,255,0.22) ${brilloX / 9 + 12}%, transparent ${brilloX / 9 + 20}%)`, mixBlendMode: 'screen'}} /> : null}
					{circulo && f >= t(circulo.t) ? (
						<div style={{position: 'absolute', left: `${circulo.x}%`, top: `${circulo.y}%`, width: circulo.r * 2, height: circulo.r * 1.4, translate: '-50% -50%', border: `8px solid ${C.rojo}`, borderRadius: '50%', filter: 'url(#rough)', clipPath: `inset(0 ${100 - interpolate(f, [t(circulo.t), t(circulo.t) + 12], [0, 100], {extrapolateRight: 'clamp'})}% 0 0)`}} />
					) : null}
				</div>
				{dorso ? (
					<div style={{position: 'absolute', inset: 0, overflow: 'hidden', borderRadius: 18, transform: 'rotateY(180deg)', backfaceVisibility: 'hidden', background: '#111'}}>
						<Img src={staticFile(dorso)} style={{width: '100%', height: '100%', objectFit: 'contain'}} />
					</div>
				) : null}
			</div>
			{etiqueta ? (
				<Aparece inicio={10} style={{position: 'absolute', left: 60, top: 40, background: papel, padding: '10px 30px 14px', filter: 'url(#rough)', transform: 'rotate(-1.2deg)', fontFamily: FUENTE_MANO, fontSize: 40, color: C.tinta, whiteSpace: 'nowrap', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)'}}>{etiqueta[lang]}</Aparece>
			) : null}
			{conNotas ? (
				<div style={{position: 'absolute', left: 170 + caja.w + 90, right: 80, top: 0, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 34}}>
					{notas.map((n, i) => (
						<Aparece key={i} inicio={t(n.t)} style={{alignSelf: 'flex-start', background: papel, padding: n.grande ? '16px 40px 22px' : '12px 32px 16px', filter: 'url(#rough)', transform: `rotate(${i % 2 ? 1.2 : -1.2}deg)`, boxShadow: '8px 10px 0 rgba(0,0,0,0.35)', fontFamily: n.grande ? FUENTE_CRAYON : FUENTE_MANO, fontWeight: n.grande ? 700 : 400, fontSize: n.grande ? 76 : 48, lineHeight: 1.15, color: n.color === 'rojo' ? C.rojo : n.color === 'verde' ? C.verde : C.tinta}}>{n[lang]}</Aparece>
					))}
				</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------- Gráficos de #004 ----------
export const Grafico004: React.FC<{nombre: string; lang: Lang; raiz: string}> = ({nombre, lang, raiz}) => {
	const f = useCurrentFrame();
	const {durationInFrames: d, fps} = useVideoConfig();
	const t = (x: number) => Math.round(x * d);
	const es = lang === 'es';
	const papel = '#fbf3e4';
	const grande: React.CSSProperties = {fontFamily: FUENTE_CRAYON, fontWeight: 700, color: C.tinta, filter: 'url(#wax)', lineHeight: 1.05, whiteSpace: 'nowrap'};
	const mano: React.CSSProperties = {fontFamily: FUENTE_MANO, color: C.tinta, whiteSpace: 'nowrap'};
	const Papel: React.FC<{children: React.ReactNode}> = ({children}) => (
		<AbsoluteFill style={{background: `radial-gradient(ellipse at center, #fffaf0 0%, ${papel} 60%, #efe0c0 100%)`}}>
			<svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}><rect width="100%" height="100%" filter="url(#papel)" /></svg>
			{children}
		</AbsoluteFill>
	);
	const img = (s: string) => staticFile(`${raiz}/${s}`);

	if (nombre === 'funda004') {
		// 2.2: la funda se cierra sobre la carta y aparece la etiqueta con el 10
		const baja = interpolate(f, [t(0.3), t(0.38)], [-900, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.in(Easing.quad)});
		const diez = interpolate(f, [t(0.4), t(0.46)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		return (
			<Papel>
				<div style={{position: 'absolute', left: 230, top: 150, width: 520, height: 860}}>
					<div style={{position: 'absolute', left: 50, top: 200, width: 420, height: 586, borderRadius: 14, overflow: 'hidden', boxShadow: '0 12px 30px rgba(0,0,0,0.35)'}}>
						<Img src={img('cartas/norarity-carta.png')} style={{width: '100%', height: '100%'}} />
					</div>
					<div style={{position: 'absolute', left: 0, top: baja, width: 520, height: 860}}>
						<div style={{position: 'absolute', inset: 0, border: `10px solid ${C.tinta}`, borderRadius: 26, filter: 'url(#rough)', background: 'rgba(200,230,255,0.18)'}} />
						<div style={{position: 'absolute', left: 30, top: 30, right: 30, height: 140, border: `8px solid ${C.rojo}`, borderRadius: 10, background: '#fff', filter: 'url(#rough)', display: 'flex', alignItems: 'center', justifyContent: 'space-between', padding: '0 30px'}}>
							<div style={{...mano, fontSize: 34, whiteSpace: 'nowrap'}}>{es ? 'JAPÓN 1996 · Nº 4' : 'JAPAN 1996 · #4'}</div>
							<div style={{...grande, fontSize: 88, marginLeft: 16, color: C.rojo, opacity: diez, transform: `scale(${0.5 + 0.5 * diez})`}}>10</div>
						</div>
					</div>
				</div>
				<div style={{position: 'absolute', left: 860, top: 150, display: 'flex', flexDirection: 'column', gap: 46}}>
					<Aparece inicio={t(0.03)}><div style={{...grande, fontSize: 84}}>{es ? 'Japón, 1996' : 'Japan, 1996'}</div><div style={{...mano, fontSize: 52}}>{es ? 'sin símbolo de rareza' : 'no rarity symbol'}</div></Aparece>
					<Aparece inicio={t(0.14)}><div style={{...mano, fontSize: 56}}>{es ? 'PSA: nota del 1 al 10' : 'PSA: graded 1 to 10'}</div></Aparece>
					<Aparece inicio={t(0.44)}><div style={{...grande, fontSize: 80, color: C.verde}}>{es ? '10 = ni un fallo' : '10 = not a single flaw'}</div></Aparece>
					<Aparece inicio={t(0.6)}><div style={{...mano, fontSize: 60}}>{es ? '1.131 revisadas' : '1,131 graded'}</div><div style={{...grande, fontSize: 96, color: C.rojo}}>{es ? 'solo 60 con un 10' : 'only 60 got a 10'}</div></Aparece>
				</div>
			</Papel>
		);
	}

	if (nombre === 'sello004') {
		// 3.2: sello de 1ª edición y precios
		const c = interpolate(f, [t(0.05), t(0.12)], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		return (
			<Papel>
				<div style={{position: 'absolute', left: 140, top: 110, height: 860, width: 625, transform: 'rotate(-3deg)'}}>
					<Img src={img('cartas/base1-46.png')} style={{height: '100%', borderRadius: 16, boxShadow: '0 16px 40px rgba(0,0,0,0.35)'}} />
					<div style={{position: 'absolute', left: '0%', top: '55.5%', width: 150, height: 90, translate: '-10% -50%', border: `9px solid ${C.rojo}`, borderRadius: '50%', filter: 'url(#rough)', clipPath: `inset(0 ${100 - c}% 0 0)`}} />
				</div>
				<div style={{position: 'absolute', left: 860, top: 120, display: 'flex', flexDirection: 'column', gap: 40}}>
					<Aparece inicio={t(0.04)}><div style={{...grande, fontSize: 84, color: C.verde}}>{es ? '1ª edición = primera tirada' : '1st Edition = first print run'}</div></Aparece>
					<Aparece inicio={t(0.16)}><div style={{...mano, fontSize: 52}}>{es ? 'Sin sello' : 'No stamp'}</div><div style={{...grande, fontSize: 84}}>{es ? 'menos de 3€' : '~$3'}</div></Aparece>
					<Aparece inicio={t(0.3)}><div style={{...mano, fontSize: 52}}>{es ? 'Con sello · PSA 10' : 'Stamped · PSA 10'}</div><div style={{...grande, fontSize: 84, color: C.rojo}}>{es ? 'feb. 2026: ≈4.700€' : 'Feb 2026: $5,255'}</div><div style={{...grande, fontSize: 64}}>{es ? 'oct. 2026: ≈3.700-4.300€' : 'Oct 2026: $4,148-$4,845'}</div></Aparece>
					<Aparece inicio={t(0.62)}><div style={{...mano, fontSize: 56}}>{es ? 'casi 1.000 copias con un 10' : 'almost 1,000 copies with a 10'}</div></Aparece>
				</div>
				<Aparece inicio={t(0.16)} style={{position: 'absolute', left: 1630, top: 250, transform: 'rotate(3deg)'}}>
					<Img src={img('cartas/base1-46-ilimitada.png')} style={{height: 240, borderRadius: 10, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}} />
				</Aparece>
			</Papel>
		);
	}

	if (nombre === 'regalo004') {
		// 4.2: sin sello / con sello y 8 ventas casi iguales
		const puntos = [0.4, 0.62, 0.3, 0.55, 0.48, 0.7, 0.36, 0.58];
		return (
			<Papel>
				<div style={{position: 'absolute', left: 140, top: 90, display: 'flex', gap: 70, alignItems: 'flex-end'}}>
					<Aparece inicio={t(0.01)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
						<div style={{position: 'relative'}}>
							<Img src={img('cartas/svp-44.png')} style={{height: 470, borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}} />
						</div>
						<div style={{...mano, fontSize: 46}}>{es ? 'Sin sello' : 'No stamp'}</div>
						<div style={{...grande, fontSize: 74}}>{es ? '≈43€' : '~$48'}</div>
					</Aparece>
					<Aparece inicio={t(0.12)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16}}>
						<Img src={img('cartas/svp44-pc-carta.png')} style={{height: 470, borderRadius: 14, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}} />
						<div style={{...mano, fontSize: 46}}>{es ? 'Con sello' : 'Stamped'}</div>
						<div style={{...grande, fontSize: 74}}>{es ? '≈62€' : '~$70'}<span style={{...mano, fontSize: 40, marginLeft: 14}}>{es ? 'sin graduar' : 'ungraded'}</span></div>
					</Aparece>
				</div>
				<div style={{position: 'absolute', left: 1020, top: 120, width: 800}}>
					<Aparece inicio={t(0.25)}><div style={{...mano, fontSize: 50}}>{es ? 'Con sello y PSA 10 · jun.-sept. 2026' : 'Stamped, PSA 10 · Jun-Sept 2026'}</div></Aparece>
					<svg width={800} height={330} style={{marginTop: 20}}>
						<rect x={0} y={100} width={800} height={130} fill={C.verde} opacity={0.14} />
						{puntos.map((y, i) => {
							const ini = t(0.3 + i * 0.03);
							const o = interpolate(f, [ini, ini + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
							return <circle key={i} cx={60 + i * 95} cy={110 + y * 110} r={20} fill={C.rojo} opacity={o} />;
						})}
					</svg>
					<Aparece inicio={t(0.5)}><div style={{...grande, fontSize: 84, color: C.rojo}}>{es ? '≈5.400-5.800€' : '$6,100-$6,500'}</div><div style={{...mano, fontSize: 46}}>{es ? '8 ventas, casi el mismo precio' : '8 sales, almost the same price'}</div></Aparece>
					<Aparece inicio={t(0.68)} style={{marginTop: 30}}><div style={{...mano, fontSize: 52, color: C.tinta}}>{es ? 'casi 700 con un 10 en PSA' : 'almost 700 graded 10 by PSA'}</div></Aparece>
				</div>
			</Papel>
		);
	}

	if (nombre === 'cuadricula004a') {
		// 6.2: 50 casillas, 11 con un 10 (22 %)
		const lit = [3, 8, 12, 17, 21, 26, 30, 34, 39, 43, 47];
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center'}}><div style={{...grande, fontSize: 80, display: 'inline-block'}}>{es ? 'PSA 10: ≈465-590€' : 'PSA 10: $520-$660'}</div></Aparece>
				<div style={{position: 'absolute', left: 360, top: 200, display: 'grid', gridTemplateColumns: 'repeat(10, 108px)', gap: 12}}>
					{new Array(50).fill(0).map((_, i) => {
						const k = lit.indexOf(i);
						const ini = k >= 0 ? t(0.3 + k * 0.025) : 0;
						const on = k >= 0 ? interpolate(f, [ini, ini + 5], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}) : 0;
						return (
							<div key={i} style={{width: 108, height: 90, border: `5px solid ${C.tinta}`, borderRadius: 8, filter: 'url(#rough)', background: on > 0 ? `rgba(242,181,28,${on})` : 'transparent', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
								{on > 0 ? <span style={{...grande, fontSize: 54, color: C.rojo, opacity: on}}>10</span> : null}
							</div>
						);
					})}
				</div>
				<Aparece inicio={t(0.58)} style={{position: 'absolute', left: 0, right: 0, bottom: 70, textAlign: 'center'}}>
					<div style={{display: 'inline-block', background: papel, padding: '8px 40px 14px', boxShadow: '8px 10px 0 rgba(0,0,0,0.25)', filter: 'url(#rough)'}}>
						<span style={{...grande, fontSize: 76, color: C.rojo}}>{es ? '9.081 PSA 10 de 40.478' : '9,081 PSA 10s out of 40,478'}</span>
						<span style={{...mano, fontSize: 52, marginLeft: 30}}>{es ? '(más de 1 de cada 5)' : '(more than 1 in 5)'}</span>
					</div>
				</Aparece>
			</Papel>
		);
	}

	if (nombre === 'cuadricula004b') {
		// 8.3: 1.812 puntos, 36 dorados
		const cols = 66;
		const total = 1812;
		const w = 22;
		const h = 22;
		const filas = Math.ceil(total / cols);
		const x0 = (1920 - cols * w) / 2;
		const y0 = 200;
		const oro = new Array(36).fill(0).map((_, i) => Math.floor(random(`oro4${i}`) * total));
		const rects: React.ReactNode[] = [];
		for (let k = 0; k < total; k++) {
			const c = k % cols;
			const r = Math.floor(k / cols);
			rects.push(<circle key={k} cx={x0 + c * w + w / 2} cy={y0 + r * h + h / 2} r={7} fill="#b9ac94" opacity={0.6} />);
		}
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center'}}><span style={{...grande, fontSize: 84}}>{es ? 'PSA ha graduado 1.812' : 'PSA has graded 1,812'}</span></Aparece>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{rects}
					{oro.map((k, i) => {
						const ini = t(0.35 + Math.floor(i / 6) * 0.06);
						const o = interpolate(f, [ini, ini + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						const c = k % cols;
						const r = Math.floor(k / cols);
						return <circle key={`o${i}`} cx={x0 + c * w + w / 2} cy={y0 + r * h + h / 2} r={13} fill={C.oro} opacity={o} stroke="#fff6c8" strokeWidth={2} style={{filter: 'drop-shadow(0 0 8px #f2b51c)'}} />;
					})}
				</svg>
				<Aparece inicio={t(0.75)} style={{position: 'absolute', right: 110, bottom: 50, background: papel, padding: '6px 34px 12px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.3)'}}><span style={{...grande, fontSize: 92, color: C.rojo}}>{es ? 'solo 36 con un 10' : 'only 36 got a 10'}</span></Aparece>
				{filas ? null : null}
			</Papel>
		);
	}

	if (nombre === 'fundas004') {
		// 9.5: la copia vendida (6, dorada), otra con un 6 y 5 con mejor nota
		const fundas = [
			{nota: '6', oro: true, txt: es ? 'la vendida' : 'the one sold'},
			{nota: '6', oro: false, txt: ''},
			{nota: '8', oro: false, txt: es ? '≈572.000€' : '$640,500'},
			{nota: '>6', oro: false, txt: ''},
			{nota: '>6', oro: false, txt: ''},
			{nota: '>6', oro: false, txt: ''},
			{nota: '>6', oro: false, txt: ''},
		];
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center'}}><span style={{...grande, fontSize: 76}}>{es ? 'Certificado PSA: 2 copias con un 6 · 5 con mejor nota' : 'PSA cert: 2 copies graded 6 · 5 graded higher'}</span></Aparece>
				<div style={{position: 'absolute', left: 90, top: 280, display: 'flex', gap: 36}}>
					{fundas.map((fu, i) => {
						const ini = t(0.1 + i * 0.07);
						const o = interpolate(f, [ini, ini + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						const mejor = i >= 2;
						return (
							<div key={i} style={{opacity: o, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16, marginLeft: i === 2 ? 50 : 0}}>
								<div style={{width: 200, height: 330, border: `8px solid ${fu.oro ? C.oro : mejor ? C.verde : '#8d8577'}`, borderRadius: 18, filter: 'url(#rough)', background: fu.oro ? 'rgba(242,181,28,0.25)' : 'rgba(0,0,0,0.04)', display: 'flex', flexDirection: 'column', alignItems: 'center', paddingTop: 14, boxShadow: fu.oro ? '0 0 40px rgba(242,181,28,0.7)' : 'none'}}>
									<div style={{width: 160, height: 70, border: `5px solid ${C.rojo}`, borderRadius: 8, display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
										<span style={{...grande, fontSize: 56, color: mejor ? C.verde : C.tinta}}>{fu.nota}</span>
									</div>
								</div>
								<div style={{...mano, fontSize: 40, height: 50}}>{fu.txt}</div>
							</div>
						);
					})}
				</div>
				<Aparece inicio={t(0.55)} style={{position: 'absolute', left: 940, top: 780}}><span style={{...grande, fontSize: 80, color: C.verde}}>{es ? '↑ mejor conservadas' : '↑ better preserved'}</span></Aparece>
			</Papel>
		);
	}

	if (nombre === 'valor004') {
		// 9.6: pagado frente a valor estimado
		return (
			<AbsoluteFill>
				<FondoTema />
				<div style={{position: 'absolute', left: 170, top: 90, height: 900, transform: 'rotate(-3deg)'}}>
					<Img src={img('cartas/alt-snap-psa6-cert178180805.png')} style={{height: '100%', borderRadius: 16, boxShadow: '0 30px 80px rgba(0,0,0,0.7), 0 0 90px rgba(255,140,30,0.5)'}} />
				</div>
				<div style={{position: 'absolute', left: 820, top: 110, display: 'flex', flexDirection: 'column', gap: 46}}>
					<Aparece inicio={t(0.03)} style={{alignSelf: 'flex-start', background: papel, padding: '14px 44px 20px', filter: 'url(#rough)', boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', transform: 'rotate(-1.5deg)'}}>
						<div style={{...mano, fontSize: 48}}>{es ? 'Pagado' : 'Paid'}</div>
						<div style={{...grande, fontSize: 110, color: C.rojo}}>{es ? '1.545.000$' : '$1,545,000'}</div>
						{es ? <div style={{...mano, fontSize: 46}}>≈1.380.000€</div> : null}
					</Aparece>
					<Aparece inicio={t(0.1)} style={{alignSelf: 'flex-start', background: papel, padding: '14px 44px 20px', filter: 'url(#rough)', boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', transform: 'rotate(1.5deg)'}}>
						<div style={{...mano, fontSize: 48}}>{es ? 'Valor estimado por Alt' : "Alt's estimated value"}</div>
						<div style={{...grande, fontSize: 96}}>{es ? '190.130$' : '$190,130'}</div>
						{es ? <div style={{...mano, fontSize: 46}}>≈170.000€</div> : null}
					</Aparece>
					<Aparece inicio={t(0.66)} style={{alignSelf: 'flex-start', background: papel, padding: '12px 40px 16px', filter: 'url(#rough)', boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', transform: 'rotate(-1deg)'}}>
						<div style={{...mano, fontSize: 48}}>{es ? '¿Venta privada de ≈2.300.000€?' : 'Private sale of ~$2.57M?'}</div>
						<div style={{...grande, fontSize: 64, color: C.rojo}}>{es ? 'Sin confirmar' : 'Unconfirmed'}</div>
					</Aparece>
				</div>
			</AbsoluteFill>
		);
	}

	if (nombre === 'fechas004') {
		// 5.2: las ventas del top, de julio a noviembre de 2026
		const X = (dia: number) => 200 + (dia / 152) * 1520;
		const Y = 500;
		const meses = es ? ['jul.', 'ago.', 'sept.', 'oct.', 'nov.'] : ['Jul', 'Aug', 'Sept', 'Oct', 'Nov'];
		const ventas = [
			{n: 3, dia: 11, src: MCD_BL, cx: 309, arriba: true},
			{n: 2, dia: 82, src: 'cartas/lc70-reverse-psa10-26261188.jpg', cx: 1015, arriba: false},
			{n: 4, dia: 106, src: 'cartas/ex14-48-rev-psa10-68768061-frente.jpg', cx: 1170, arriba: true},
			{n: 5, dia: 114, src: 'cartas/ex14-49-rev-psa10-69362603-frente.jpg', cx: 1300, arriba: false},
			{n: 6, dia: 117, src: 'cartas/ecard1-98-rev-psa10-44413040-frente.jpg', cx: 1400, arriba: true},
			{n: 1, dia: 141, src: 'cartas/alt-snap-psa6-cert178180805.png', cx: 1580, arriba: false},
			{n: 7, dia: 145, src: 'cartas/norarity-psa10-28737365-frente.jpg', cx: 1680, arriba: true},
		];
		const linea = interpolate(f, [t(0.03), t(0.3)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 30, textAlign: 'center'}}><span style={{...grande, fontSize: 72}}>{es ? 'Cuándo se vendieron · 2026' : 'When they sold · 2026'}</span></Aparece>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					<path d={`M 200 ${Y} L ${200 + 1520 * linea} ${Y}`} stroke={C.tinta} strokeWidth={10} strokeLinecap="round" filter="url(#rough)" />
					{[0, 31, 62, 92, 123].map((d0, i) => <line key={i} x1={X(d0)} y1={Y - 22} x2={X(d0)} y2={Y + 22} stroke={C.tinta} strokeWidth={6} opacity={linea > i / 5 ? 1 : 0} />)}
					{ventas.map((v, i) => {
						const ini = t(0.12 + i * 0.05);
						const o = interpolate(f, [ini, ini + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						const y2 = v.arriba ? Y - 70 : Y + 70;
						return <g key={i} opacity={o}><circle cx={X(v.dia)} cy={Y} r={14} fill={C.rojo} /><path d={`M ${X(v.dia)} ${Y} L ${v.cx} ${y2}`} stroke={C.rojo} strokeWidth={5} /></g>;
					})}
				</svg>
				{[0, 31, 62, 92, 123].map((d0, i) => (
					<div key={i} style={{position: 'absolute', left: X(d0) + 10, top: Y + 22, ...mano, fontSize: 40, opacity: linea > i / 5 ? 0.8 : 0}}>{meses[i]}</div>
				))}
				{ventas.map((v, i) => {
					const ini = t(0.12 + i * 0.05);
					const o = interpolate(f, [ini, ini + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
					const alto = 250;
					return (
						<div key={i} style={{position: 'absolute', left: v.cx - 95, top: v.arriba ? Y - 70 - alto - 56 : Y + 70, width: 190, display: 'flex', flexDirection: v.arriba ? 'column' : 'column-reverse', alignItems: 'center', gap: 6, opacity: o}}>
							<div style={{...grande, fontSize: 46, color: C.rojo}}>{es ? `Nº ${v.n}` : `No. ${v.n}`}</div>
							<Img src={img(v.src)} style={{height: alto, maxWidth: 190, objectFit: 'contain', borderRadius: 8, boxShadow: '0 8px 20px rgba(0,0,0,0.3)', filter: v.n <= 3 ? 'blur(16px) saturate(0.6)' : undefined}} />
							{v.n <= 3 && <div style={{position: 'absolute', ...(v.arriba ? {bottom: 70} : {top: 70}), left: 0, right: 0, textAlign: 'center', ...grande, fontSize: 110, color: C.tinta}}>?</div>}
						</div>
					);
				})}
				<Aparece inicio={t(0.62)} style={{position: 'absolute', right: 70, bottom: 36, background: papel, padding: '8px 34px 12px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.3)'}}><span style={{...grande, fontSize: 62, color: C.rojo}}>{es ? 'No es un consejo de inversión' : 'Not investment advice'}</span></Aparece>
			</Papel>
		);
	}

	if (nombre === 'brillo004') {
		// 6.4: mira dónde está el brillo (4 reverse del top) y la esquina sin símbolo de la nº 7
		const cartas = [
			{src: 'cartas/ecard1-98-rev-psa10-44413040-frente.jpg', n: 6},
			{src: 'cartas/ex14-49-rev-psa10-69362603-frente.jpg', n: 5},
			{src: 'cartas/ex14-48-rev-psa10-68768061-frente.jpg', n: 4},
			{src: 'cartas/lc70-reverse-psa10-26261188.jpg', n: 2},
		];
		const esq = interpolate(f, [t(0.6), t(0.66)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const circ = interpolate(f, [t(0.72), t(0.78)], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 40, textAlign: 'center'}}><span style={{...grande, fontSize: 72}}>{es ? 'Antes de emocionarte: mira dónde está el brillo' : 'Before you get excited: check where the shine is'}</span></Aparece>
				<div style={{position: 'absolute', left: 0, right: 0, top: 170, display: 'flex', justifyContent: 'center', gap: 60, opacity: 1 - 0.6 * esq}}>
					{cartas.map((c, i) => {
						const ini = t(0.16 + i * 0.06);
						const o = interpolate(f, [ini, ini + 8], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						return (
							<div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 12, opacity: o}}>
								<div style={{position: 'relative', height: 470, padding: 14, border: `8px solid ${C.verde}`, borderRadius: 26, filter: 'url(#rough)'}}>
									<Img src={img(c.src)} style={{height: '100%', borderRadius: 10, boxShadow: '0 10px 26px rgba(0,0,0,0.3)'}} />
								</div>
								<div style={{...grande, fontSize: 50, color: C.verde}}>{es ? `Nº ${c.n} · reverse` : `No. ${c.n} · reverse`}</div>
							</div>
						);
					})}
				</div>
				{esq > 0 ? (
					<div style={{position: 'absolute', left: 260, top: 300, width: 1400, opacity: esq, display: 'flex', alignItems: 'center', gap: 60, background: papel, padding: '30px 40px', boxShadow: '12px 16px 0 rgba(0,0,0,0.3)', transform: 'rotate(-1deg)'}}>
						<div style={{position: 'relative', height: 420}}>
							<Img src={img('cartas/norarity-esquina.png')} style={{height: '100%', borderRadius: 10}} />
							<div style={{position: 'absolute', left: '89%', top: '83%', width: 130, height: 90, translate: '-50% -50%', border: `9px solid ${C.rojo}`, borderRadius: '50%', filter: 'url(#rough)', clipPath: `inset(0 ${100 - circ}% 0 0)`}} />
						</div>
						<div style={{display: 'flex', flexDirection: 'column', gap: 20}}>
							<div style={{...grande, fontSize: 64, whiteSpace: 'pre'}}>{es ? 'Japonesa antigua:\nmira la esquina' : 'Old Japanese card:\ncheck the corner'}</div>
							<div style={{...grande, fontSize: 54, color: C.rojo, whiteSpace: 'pre'}}>{es ? 'Sin símbolo =\nprimera tirada' : 'No symbol =\nfirst print run'}</div>
						</div>
					</div>
				) : null}
			</Papel>
		);
	}

	if (nombre === 'sellos004') {
		// 6.4: busca el sello
		const cartas = [
			{src: 'cartas/base1-46.png', txt: es ? '1ª edición' : '1st Edition', marca: 'circulo', cx: 7, cy: 55.5},
			{src: 'cartas/svp44-pc-psa10-109148770.jpg', txt: es ? 'Pokémon Center' : 'Pokémon Center', marca: 'ok', cx: 50, cy: 50},
			{src: 'cartas/svp-44.png', txt: es ? 'sin sello' : 'no stamp', marca: 'x', cx: 50, cy: 50},
		];
		return (
			<Papel>
				<Aparece inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center'}}><span style={{...grande, fontSize: 84}}>{es ? 'Antes de emocionarte: busca el sello' : 'Before you get excited: check the stamp'}</span></Aparece>
				<div style={{position: 'absolute', left: 0, right: 0, top: 200, display: 'flex', justifyContent: 'center', gap: 110}}>
					{cartas.map((c, i) => {
						const ini = t(0.2 + i * 0.22);
						const o = interpolate(f, [ini - 10, ini], [0.35, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						const m = interpolate(f, [ini, ini + 12], [0, 100], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						return (
							<div key={i} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 20, opacity: o}}>
								<div style={{position: 'relative', height: 600}}>
									<Img src={img(c.src)} style={{height: '100%', borderRadius: 12, boxShadow: '0 12px 30px rgba(0,0,0,0.3)'}} />
									{c.marca === 'circulo' ? <div style={{position: 'absolute', left: `${c.cx}%`, top: `${c.cy}%`, width: 120, height: 76, translate: '-40% -50%', border: `8px solid ${C.rojo}`, borderRadius: '50%', filter: 'url(#rough)', clipPath: `inset(0 ${100 - m}% 0 0)`}} /> : null}
									{c.marca === 'x' ? <svg width="100%" height="100%" viewBox="0 0 100 100" preserveAspectRatio="none" style={{position: 'absolute', inset: 0, clipPath: `inset(0 ${100 - m}% 0 0)`}}><path d="M10 10 L90 90 M90 10 L10 90" stroke={C.rojo} strokeWidth={6} filter="url(#rough)" /></svg> : null}
									{c.marca === 'ok' ? <div style={{position: 'absolute', left: -20, bottom: -20, ...grande, fontSize: 120, color: C.verde, clipPath: `inset(0 ${100 - m}% 0 0)`}}>✓</div> : null}
								</div>
								<div style={{...grande, fontSize: 60, color: c.marca === 'x' ? C.rojo : C.verde}}>{c.txt}</div>
							</div>
						);
					})}
				</div>
			</Papel>
		);
	}
	return <Papel>{null}</Papel>;
};

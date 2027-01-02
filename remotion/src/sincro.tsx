import React from 'react';
import {AbsoluteFill, Easing, Img, interpolate, random, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FUENTE_CRAYON, FUENTE_MANO} from './estilo';
import {FondoTema, tema} from './ranking';
import type {Lang} from './componentes';

// =====================================================================
// Escenas sincronizadas con la voz (desde #005). Todos los textos y
// tiempos están en plan.json: cada tiempo es {es, en} en segundos desde
// el inicio del plano, sacado de audio/palabras.json por generar-plan.py.
// =====================================================================
export type T2 = {es: number; en: number};
type Txt = Record<Lang, string>;
type Color = 'rojo' | 'verde' | 'tinta' | 'gris';
const VERDE = '#2f9e44';
const ROJO = '#d9381e';
const GRIS = '#7d766b';
const col = (c?: Color) => (c === 'rojo' ? C.rojo : c === 'verde' ? VERDE : c === 'gris' ? GRIS : C.tinta);
const PAPEL = '#fbf3e4';
const clamp = {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'} as const;
const grande: React.CSSProperties = {fontFamily: FUENTE_CRAYON, fontWeight: 700, color: C.tinta, lineHeight: 1.08};
const mano: React.CSSProperties = {fontFamily: FUENTE_MANO, color: C.tinta};

const useS = (lang: Lang) => {
	const f = useCurrentFrame();
	const {fps, durationInFrames: d} = useVideoConfig();
	return {f, fps, d, s: (x?: T2) => Math.round((x?.[lang] ?? 0) * fps)};
};

const FondoPapel: React.FC<{children: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse at center, #fffaf0 0%, ${PAPEL} 60%, #efe0c0 100%)`}}>
		<svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}><rect width="100%" height="100%" filter="url(#papel)" /></svg>
		{children}
	</AbsoluteFill>
);

// Aparece dibujándose de izquierda a derecha. Reserva su hueco desde el principio (nada salta).
const Sale: React.FC<{ini: number; children: React.ReactNode; style?: React.CSSProperties}> = ({ini, children, style}) => {
	const f = useCurrentFrame();
	const p = Math.floor(interpolate(f, [ini, ini + 11], [0, 1], clamp) * 9) / 9;
	return <div style={{...style, clipPath: `inset(-20% ${100 - p * 112}% -20% -12%)`, visibility: p <= 0 ? 'hidden' : 'visible'}}>{children}</div>;
};

type Papelito = {s: T2; es: string; en: string; x: number; y: number; tam?: number; color?: Color; giro?: number; centro?: boolean; fin?: T2};
const Papeles: React.FC<{lista?: Papelito[]; lang: Lang}> = ({lista = [], lang}) => {
	const {f, s} = useS(lang);
	return (
		<>
			{lista.map((p, i) => (!p[lang] || (p.fin && f > s(p.fin)) ? null : (
				<Sale key={i} ini={s(p.s)} style={{position: 'absolute', left: p.x, top: p.y, ...(p.centro ? {translate: '-50% 0'} : {})}}>
					<div style={{background: PAPEL, padding: '12px 38px 18px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.32)', transform: `rotate(${p.giro ?? -1.2}deg)`, ...grande, fontSize: p.tam ?? 72, color: col(p.color), whiteSpace: 'pre', textAlign: 'center'}}>{p[lang]}</div>
				</Sale>
			)))}
		</>
	);
};

type Circulo = {s: T2; x: number; y: number; w: number; h: number; fin?: T2};
const Circulos: React.FC<{lista?: Circulo[]; lang: Lang; grosor?: number}> = ({lista = [], lang, grosor = 9}) => {
	const {f, s} = useS(lang);
	return (
		<svg width="100%" height="100%" style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
			{lista.map((c, i) => {
				if (f < s(c.s) || (c.fin && f > s(c.fin))) return null;
				const p = interpolate(f, [s(c.s), s(c.s) + 12], [1, 0], clamp);
				return <ellipse key={i} cx={`${c.x}%`} cy={`${c.y}%`} rx={`${c.w / 2}%`} ry={`${c.h / 2}%`} fill="none" stroke="#ffe14a" strokeWidth={grosor} pathLength={1} strokeDasharray={1} strokeDashoffset={p} style={{filter: 'drop-shadow(0 0 5px #000)'}} />;
			})}
		</svg>
	);
};

// ---------- Carta con cámara: recorre varios detalles al ritmo de la voz ----------
type Nota = {s: T2; es: string; en: string; color?: Color; grande?: boolean};
export type TarjetaDef = {src: string; ratio: number; alto?: number; camara?: {s: T2; foco: [number, number]; zoom: number}[]; circulos?: Circulo[]; notas?: Nota[]; etiqueta?: Txt; brillo?: boolean; pantalla?: boolean; velo?: boolean; tinte?: {s: T2; color: string; fin: T2}; papeles?: Papelito[]};
export const Tarjeta: React.FC<{q: TarjetaDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s, d} = useS(lang);
	const alto = q.alto ?? 880;
	const iw = alto * q.ratio;
	const W = q.pantalla ? 1920 : iw;
	const H = q.pantalla ? 1080 : alto;
	const ks = q.camara ?? [];
	const dur = Math.round(0.9 * fps);
	let foco: [number, number] = ks.length && ks[0].s[lang] <= 0 ? ks[0].foco : [50, 50];
	let z = ks.length && ks[0].s[lang] <= 0 ? ks[0].zoom : 1;
	ks.forEach((k, i) => {
		if (i === 0 && k.s[lang] <= 0) return;
		const p = interpolate(f, [s(k.s), s(k.s) + dur], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
		foco = [foco[0] + (k.foco[0] - foco[0]) * p, foco[1] + (k.foco[1] - foco[1]) * p];
		z = z + (k.zoom - z) * p;
	});
	z *= 1 + 0.05 * (f / d); // deriva lenta: nunca se queda quieta
	const eje = (c: number, win: number, img: number) => {
		const t = win / 2 - (c / 100) * img * z;
		return img * z <= win ? (win - img * z) / 2 : Math.min(0, Math.max(win - img * z, t));
	};
	const tx = eje(foco[0], W, iw);
	const ty = eje(foco[1], H, alto);
	const ent = q.pantalla ? 1 : spring({frame: f, fps, config: {damping: 15, mass: 0.8}});
	const giro = q.pantalla ? 0 : Math.sin(f / 50) * 4;
	const conNotas = (q.notas ?? []).length > 0;
	const bx = ((f * 6) % 1200) / 9 - 25;
	return (
		<AbsoluteFill>
			<FondoTema />
			<div style={{position: 'absolute', left: q.pantalla ? 0 : conNotas ? 200 : 960 - W / 2, top: q.pantalla ? 0 : (1080 - H) / 2 + (q.etiqueta ? 28 : 0), width: W, height: H, overflow: 'hidden', borderRadius: q.pantalla ? 0 : 18, background: '#111', opacity: ent, transform: q.pantalla ? undefined : `perspective(1600px) translateY(${(1 - ent) * 300}px) rotateY(${giro}deg)`, boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 90px rgba(255,140,30,0.45)'}}>
				<div style={{position: 'absolute', left: tx, top: ty, width: iw * z, height: alto * z}}>
					<Img src={staticFile(`${raiz}/${q.src}`)} style={{width: '100%', height: '100%'}} />
					<Circulos lista={q.circulos} lang={lang} />
				</div>
				{q.brillo ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${bx}%, rgba(255,255,255,0.4) ${bx + 8}%, rgba(255,140,255,0.22) ${bx + 12}%, transparent ${bx + 20}%)`, mixBlendMode: 'screen'}} /> : null}
				{q.tinte ? <div style={{position: 'absolute', inset: 0, background: q.tinte.color, opacity: interpolate(f, [0, s(q.tinte.s), s(q.tinte.fin)], [1, 0.85, 0], clamp)}} /> : null}
				{q.velo ? <div style={{position: 'absolute', inset: 0, background: `radial-gradient(ellipse ${q.papeles ? '62% 62%' : '34% 26%'} at 50% 50%, transparent 55%, rgba(12,3,1,0.93) 100%)`}} /> : null}
			</div>
			{q.etiqueta ? <Sale ini={8} style={{position: 'absolute', left: 60, top: 26}}><div style={{background: PAPEL, padding: '8px 30px 12px', filter: 'url(#rough)', transform: 'rotate(-0.8deg)', ...mano, fontSize: 40, whiteSpace: 'nowrap', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)'}}>{q.etiqueta[lang]}</div></Sale> : null}
			{conNotas ? (
				<div style={{position: 'absolute', left: 200 + W + 80, right: 30, top: 60, bottom: 0, display: 'flex', flexDirection: 'column', justifyContent: 'center', gap: 36}}>
					{q.notas!.filter((n) => n[lang]).map((n, i) => (
						<Sale key={i} ini={s(n.s)} style={{alignSelf: 'flex-start'}}>
							<div style={{background: PAPEL, padding: n.grande ? '14px 40px 20px' : '10px 32px 14px', filter: 'url(#rough)', transform: `rotate(${i % 2 ? 1 : -1}deg)`, boxShadow: '8px 10px 0 rgba(0,0,0,0.35)', ...(n.grande ? grande : mano), fontSize: n.grande ? 86 : 60, color: col(n.color), whiteSpace: 'pre'}}>{n[lang]}</div>
						</Sale>
					))}
				</div>
			) : null}
			<Papeles lista={q.papeles} lang={lang} />
		</AbsoluteFill>
	);
};

// ---------- Varias cartas (o dibujos) en fila, con círculos y líneas que las unen ----------
export type FilaDef = {alto: number; gap?: number; items: {src?: string; ratio: number; s: T2; pie?: Txt; hueco?: boolean; circulos?: Circulo[]}[]; uniones?: {s: T2; ya: number; yb: number; xa: number; xb: number}[]; papeles?: Papelito[]; etiqueta?: Txt; arriba?: number; tamPie?: number};
export const Fila: React.FC<{q: FilaDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s, d} = useS(lang);
	const gap = q.gap ?? 80;
	const anchos = q.items.map((i) => i.ratio * q.alto);
	const total = anchos.reduce((a, b) => a + b, 0) + gap * (q.items.length - 1);
	const xs = anchos.map((_, i) => 960 - total / 2 + anchos.slice(0, i).reduce((a, b) => a + b, 0) + gap * i);
	const top = q.arriba ?? (1080 - q.alto) / 2 - (q.items.some((i) => i.pie) ? 40 : 0);
	const k = interpolate(f, [0, d], [1, 1.04]);
	return (
		<AbsoluteFill>
			<FondoTema />
			<AbsoluteFill style={{transform: `scale(${k})`}}>
				{q.items.map((it, i) => {
					const e = spring({frame: f - s(it.s), fps, config: {damping: 15, mass: 0.7}});
					const lado = i < (q.items.length - 1) / 2 ? -1 : i > (q.items.length - 1) / 2 ? 1 : 0;
					return (
						<div key={i} style={{position: 'absolute', left: xs[i], top, width: anchos[i], height: q.alto, opacity: f < s(it.s) ? 0 : Math.min(1, e), transform: `translate(${lado * (1 - e) * 260}px, ${lado === 0 ? (1 - e) * 200 : 0}px)`}}>
							{it.hueco ? (
								<div style={{width: '100%', height: '100%', borderRadius: 18, border: `7px dashed ${tema().acento2}`, boxSizing: 'border-box', background: 'rgba(12,4,2,0.75)', display: 'flex', alignItems: 'center', justifyContent: 'center', ...grande, fontSize: 240, color: '#ffd21f'}}>?</div>
							) : (
								<Img src={staticFile(`${raiz}/${it.src}`)} style={{width: '100%', height: '100%', borderRadius: 14, boxShadow: '0 24px 60px rgba(0,0,0,0.7), 0 0 50px rgba(255,140,30,0.35)'}} />
							)}
							<Circulos lista={it.circulos} lang={lang} />
							{it.pie ? <div style={{position: 'absolute', left: '50%', top: q.alto + 26, translate: '-50% 0', background: PAPEL, padding: '6px 30px 12px', filter: 'url(#rough)', boxShadow: '7px 9px 0 rgba(0,0,0,0.35)', ...grande, fontSize: q.tamPie ?? 58, whiteSpace: 'nowrap'}}>{it.pie[lang]}</div> : null}
						</div>
					);
				})}
				{q.uniones ? (
					<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
						{q.uniones.map((u, i) => {
							const p = interpolate(f, [s(u.s), s(u.s) + 14], [1, 0], clamp);
							if (p >= 1) return null;
							return <path key={i} d={`M ${xs[0] + anchos[0] * u.xa / 100} ${top + q.alto * u.ya / 100} L ${xs[1] + anchos[1] * u.xb / 100} ${top + q.alto * u.yb / 100}`} stroke="#ffe14a" strokeWidth={12} strokeLinecap="round" pathLength={1} strokeDasharray={1} strokeDashoffset={p} />;
						})}
					</svg>
				) : null}
			</AbsoluteFill>
			{q.etiqueta ? <Sale ini={8} style={{position: 'absolute', left: 60, top: 26}}><div style={{background: PAPEL, padding: '8px 30px 12px', filter: 'url(#rough)', ...mano, fontSize: 40, whiteSpace: 'nowrap', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)'}}>{q.etiqueta[lang]}</div></Sale> : null}
			<Papeles lista={q.papeles} lang={lang} />
		</AbsoluteFill>
	);
};

// ---------- Línea de precio: cada punto cae cuando la voz dice su precio ----------
type Punto = {x: number; y: number; s: T2; fecha: Txt; precio?: Txt; nota?: Txt; abajo?: boolean; tam?: number; dx?: number; viejo?: boolean; gris?: boolean; dy?: number};
export type LineaDef2 = {titulo: Txt; pts: Punto[]; carta?: string; cartaPos?: {left: number; top: number; alto: number; giro?: number}; ret?: {a: T2; b: T2; k: number}; papeles?: Papelito[]; fantasma?: {x: number; y: number; s: T2; fecha: Txt; precio: Txt}; tituloPos?: React.CSSProperties};
export const LineaSinc: React.FC<{q: LineaDef2; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s} = useS(lang);
	const ret = q.ret ? interpolate(f, [s(q.ret.a), s(q.ret.b)], [1, q.ret.k], {...clamp, easing: Easing.inOut(Easing.cubic)}) : 1;
	const paso = Math.round(0.8 * fps);
	// la carta arranca grande en el centro y se aparta justo antes del primer precio
	const s0 = Math.min(...q.pts.map((p) => s(p.s)));
	const grandeP = s0 < 45 || q.pts[0].viejo ? 1 : interpolate(f, [s0 - 22, s0 - 4], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
	const mez = (a: number, b: number) => a + (b - a) * grandeP;
	const g = q.fantasma;
	const gp = g ? interpolate(f, [s(g.s), s(g.s) + 12], [0, 1], clamp) : 0;
	return (
		<FondoPapel>
			<AbsoluteFill style={{transform: `scale(${ret})`, transformOrigin: '50% 100%'}}>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					<path d="M 110 930 L 1810 930" stroke={C.tinta} strokeWidth={5} opacity={0.35} filter="url(#rough)" />
					{q.pts.slice(1).map((b, i) => {
						const a = q.pts[i];
						const fin = b.viejo ? -999 : Math.max(s(b.s), s(a.s) + paso);
						const p = interpolate(f, [fin - paso, fin], [0, 1], {...clamp, easing: Easing.inOut(Easing.sin)});
						if (p <= 0) return null;
						const x = a.x + (b.x - a.x) * p;
						const y = a.y + (b.y - a.y) * p;
						return <path key={i} d={`M ${a.x} ${a.y} L ${x} ${y}`} stroke={b.gris ? GRIS : b.y < a.y ? VERDE : ROJO} strokeWidth={(b.gris ? 9 : 16) / ret} strokeDasharray={b.gris ? '4 26' : undefined} fill="none" strokeLinecap="round" opacity={b.viejo ? 0.55 : 1} />;
					})}
					{q.pts.map((p, i) => (p.viejo || f >= s(p.s) ? <circle key={i} cx={p.x} cy={p.y} r={14 / ret} fill={p.gris ? PAPEL : C.tinta} stroke={p.gris ? GRIS : 'none'} strokeWidth={6} /> : null))}
					{g ? <circle cx={g.x} cy={g.y} r={22} fill="none" stroke={GRIS} strokeWidth={8} strokeDasharray="10 12" opacity={gp} /> : null}
				</svg>
				{q.pts.map((p, i) => {
					if (!p.viejo && f < s(p.s)) return null;
					const pop = p.viejo ? 1 : spring({frame: f - s(p.s), fps, config: {damping: 13, mass: 0.6}});
					const tam = p.tam ?? 74;
					const altura = (p.fecha[lang] ? 46 : 0) + (p.precio ? tam * 1.08 : 0) + (p.nota?.[lang] ? 44 : 0) + 26;
					return (
						<div key={i} style={{position: 'absolute', left: p.x - 300 + (p.dx ?? 0), top: (p.abajo ? p.y + 26 : p.y - altura) + (p.dy ?? 0), width: 600, textAlign: 'center', opacity: p.viejo ? 0.65 : 1, transform: `scale(${0.7 + 0.3 * pop})`}}>
							<div style={{...mano, fontSize: 42, lineHeight: '46px', whiteSpace: 'nowrap', color: p.gris ? GRIS : C.tinta}}>{p.fecha[lang]}</div>
							{p.precio ? <div style={{...grande, fontSize: tam, color: p.gris ? GRIS : tam >= 90 ? C.rojo : C.tinta, whiteSpace: 'nowrap'}}>{p.precio[lang]}</div> : null}
							{p.nota?.[lang] ? <div style={{...mano, fontSize: 38, lineHeight: '44px', whiteSpace: 'nowrap'}}>{p.nota[lang]}</div> : null}
						</div>
					);
				})}
				{g ? (
					<div style={{position: 'absolute', left: g.x - 640, top: g.y - 70, width: 600, textAlign: 'right', opacity: gp}}>
						<div style={{...mano, fontSize: 42, color: GRIS}}>{g.fecha[lang]}</div>
						<div style={{...grande, fontSize: 84, color: GRIS, whiteSpace: 'nowrap'}}>{g.precio[lang]}</div>
					</div>
				) : null}
				{g ? <div style={{position: 'absolute', left: g.x + 40, top: g.y - 95, ...grande, fontSize: 160, color: C.rojo, opacity: gp, transform: `rotate(8deg) scale(${1 + 0.05 * Math.sin(f / 8)})`}}>?</div> : null}
			</AbsoluteFill>
			{q.carta && q.cartaPos ? (
				<div style={{position: 'absolute', left: mez(700, q.cartaPos.left), top: mez(110, q.cartaPos.top), height: mez(810, q.cartaPos.alto), opacity: interpolate(f, [2, 12], [0, 1], clamp), transform: `rotate(${q.cartaPos.giro ?? 4}deg)`, filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.3))'}}>
					<Img src={staticFile(`${raiz}/${q.carta}`)} style={{height: '100%', borderRadius: 12}} />
				</div>
			) : null}
			<div style={{position: 'absolute', left: 0, right: 0, bottom: 40, textAlign: 'center', ...mano, fontSize: 48, whiteSpace: 'nowrap', opacity: q.tituloPos ? grandeP : 1, ...(q.tituloPos ?? {})}}>{q.titulo[lang]}</div>
			<Papeles lista={q.papeles} lang={lang} />
		</FondoPapel>
	);
};

// ---------- Población PSA: un punto por copia, los dieces se encienden ----------
export type PuntosDef = {grupos: {total: number; n: number; s_total: T2; s_n: T2; total_txt: Txt; n_txt: Txt; src?: string; ratio?: number}[]; pie?: {s: T2; es: string; en: string}};
export const Puntos: React.FC<{q: PuntosDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, s} = useS(lang);
	const uno = q.grupos.length === 1;
	return (
		<FondoPapel>
			{q.grupos.map((g, gi) => {
				const X = uno ? (g.src ? 640 : 160) : 90 + gi * 900;
				const W = uno ? (g.src ? 1180 : 1600) : 840;
				const HH = uno ? 640 : 480;
				// mismo tamaño de punto en los dos grupos, para que se comparen de un vistazo
				const mayor = Math.max(...q.grupos.map((x) => x.total));
				let cols = Math.max(1, Math.floor(W / Math.min(Math.sqrt((W * HH) / mayor), 90)));
				while (Math.ceil(mayor / cols) * (W / cols) > HH) cols++;
				const paso = W / cols;
				const filas = Math.ceil(g.total / cols);
				const r = Math.min(paso * 0.33, 30);
				// posiciones repartidas y sin repetir
				const lit = new Array(g.n).fill(0).map((_, i) => Math.min(g.total - 1, Math.floor(((i + 0.15 + 0.7 * random(`p${g.total}${i}`)) * g.total) / g.n)));
				const orden = lit.map((k, i) => ({k, o: random(`o${i}`)})).sort((a, b) => a.o - b.o).map((x) => x.k);
				const vis = interpolate(f, [s(g.s_total) - 6, s(g.s_total) + 24], [0, filas], clamp);
				const puntos: React.ReactNode[] = [];
				for (let k = 0; k < g.total; k++) {
					const fi = Math.floor(k / cols);
					if (fi >= vis) break;
					puntos.push(<circle key={k} cx={(k % cols) * paso + paso / 2} cy={fi * paso + paso / 2} r={r} fill="#b9ac94" opacity={0.6} />);
				}
				return (
					<React.Fragment key={gi}>
						{g.src && uno ? <div style={{position: 'absolute', left: 80, top: 190, height: 700, transform: 'rotate(-2.5deg)', filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.3))'}}><Img src={staticFile(`${raiz}/${g.src}`)} style={{height: '100%', borderRadius: 14}} /></div> : null}
						{g.src && !uno ? <Img src={staticFile(`${raiz}/${g.src}`)} style={{position: 'absolute', left: X, top: 50, height: 230, borderRadius: 8, boxShadow: '0 10px 24px rgba(0,0,0,0.35)'}} /> : null}
						<div style={{position: 'absolute', left: uno ? X : X + 200, top: uno ? 90 : 60}}>
							<Sale ini={s(g.s_total)}><div style={{...mano, fontSize: 60, whiteSpace: 'nowrap'}}>{g.total_txt[lang]}</div></Sale>
							{!uno ? <Sale ini={s(g.s_n)}><div style={{...grande, fontSize: 96, color: C.rojo, whiteSpace: 'nowrap'}}>{g.n_txt[lang]}</div></Sale> : null}
						</div>
						<svg width={W} height={filas * paso} style={{position: 'absolute', left: X, top: uno ? 190 : 320, overflow: 'visible'}}>
							{puntos}
							{orden.map((k, i) => {
								const ini = s(g.s_n) + Math.round((i / g.n) * 26);
								const o = interpolate(f, [ini, ini + 6], [0, 1], clamp);
								if (o <= 0) return null;
								return <circle key={`o${i}`} cx={(k % cols) * paso + paso / 2} cy={Math.floor(k / cols) * paso + paso / 2} r={r * (1.35 + 0.5 * (1 - o))} fill="#ff7a00" opacity={o} stroke="#ffd21f" strokeWidth={Math.max(3, r * 0.25)} />;
							})}
						</svg>
						{uno ? <Sale ini={s(g.s_n) + 6} style={{position: 'absolute', left: X, bottom: 60}}><div style={{background: PAPEL, padding: '8px 40px 16px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.3)', ...grande, fontSize: 100, color: C.rojo, whiteSpace: 'nowrap'}}>{g.n_txt[lang]}</div></Sale> : null}
					</React.Fragment>
				);
			})}
			{q.pie ? <Sale ini={s(q.pie.s)} style={{position: 'absolute', right: 80, top: 50}}><div style={{background: PAPEL, padding: '8px 34px 14px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.3)', ...grande, fontSize: 58, color: VERDE, whiteSpace: 'nowrap'}}>{q.pie[lang]}</div></Sale> : null}
		</FondoPapel>
	);
};

// ---------- Dos barras: la segunda se sale del marco ----------
export type BarrasDef = {nitida?: boolean; ha?: number; hb?: number; a: {s: T2; fecha: Txt; precio: Txt; nota?: Txt}; b: {s: T2; fecha: Txt; precio: Txt; nota?: Txt}; tituloA: T2; tituloB: T2; carta?: string};
export const Barras: React.FC<{q: BarrasDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s, d} = useS(lang);
	const ha = interpolate(f, [s(q.a.s) - 8, s(q.a.s) + 6], [0, q.ha ?? 26], {...clamp, easing: Easing.out(Easing.cubic)});
	const hb = interpolate(f, [s(q.b.s) - 4, s(q.b.s) + Math.round(1.3 * fps)], [0, q.hb ?? 1500], {...clamp, easing: Easing.in(Easing.quad)});
	const temblor = !q.hb && hb > 700 && hb < 1500 ? Math.sin(f * 2.4) * 9 : 0;
	const llena = interpolate(f, [s(q.b.s) + Math.round(0.9 * fps), s(q.b.s) + Math.round(1.4 * fps)], [0, 1], clamp);
	const k = interpolate(f, [0, d], [1, 1.05]);
	const etiqueta = (x: number, fecha: string, ini: number) => <Sale ini={ini} style={{position: 'absolute', left: x, top: 945, width: 700, textAlign: 'center'}}><span style={{...mano, fontSize: 54, whiteSpace: 'nowrap'}}>{fecha}</span></Sale>;
	return (
		<FondoPapel>
			<AbsoluteFill style={{transform: `translateY(${temblor}px) scale(${k})`}}>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0, overflow: 'visible'}}>
					<path d="M 160 930 L 1760 930" stroke={C.tinta} strokeWidth={8} filter="url(#rough)" />
					<rect x={380} y={926 - ha} width={320} height={ha} fill={GRIS} />
					<rect x={1160} y={926 - hb} width={320} height={hb} fill="#ff6a00" filter="url(#wax)" />
				</svg>
				{q.carta ? (() => {
					const p = interpolate(f, [s(q.a.s) - 24, s(q.a.s) - 6], [0, 1], {...clamp, easing: Easing.inOut(Easing.cubic)});
					const e = spring({frame: f, fps, config: {damping: 14, mass: 0.7}});
					return <Img src={staticFile(`${raiz}/${q.carta}`)} style={{position: 'absolute', left: 690 + ((q.nitida ? 250 : 380) - 690) * p, top: 50 + (1 - e) * 500, height: 820 - (q.nitida ? 300 : 210) * p, borderRadius: 14, filter: q.nitida ? undefined : 'blur(13px)', transform: `rotate(${-3 + Math.sin(f / 30)}deg)`, boxShadow: '12px 16px 0 rgba(0,0,0,0.28)'}} />;
				})() : null}
				{etiqueta(190, q.a.fecha[lang], s(q.tituloA))}
				{etiqueta(970, q.b.fecha[lang], s(q.tituloB))}
				<Sale ini={s(q.a.s)} style={{position: 'absolute', left: 240, top: 766 - (q.ha ?? 26) - (q.a.nota?.[lang] ? 56 : 0), width: 600, textAlign: 'center'}}><div style={{...grande, fontSize: q.a.nota ? 104 : 130, whiteSpace: 'nowrap'}}>{q.a.precio[lang]}</div>{q.a.nota?.[lang] ? <div style={{...mano, fontSize: 52, whiteSpace: 'nowrap'}}>{q.a.nota[lang]}</div> : null}</Sale>
				{llena > 0 ? (
					<div style={{position: 'absolute', left: 1320, top: 330, translate: '-50% 0', transform: `rotate(-3deg) scale(${1.5 - 0.5 * llena})`, opacity: llena, background: PAPEL, padding: '16px 54px 26px', filter: 'url(#rough)', boxShadow: '12px 16px 0 rgba(0,0,0,0.35)', textAlign: 'center'}}>
						{q.b.nota?.[lang] ? <div style={{...mano, fontSize: 62, whiteSpace: 'nowrap'}}>{q.b.nota[lang]}</div> : null}
						<div style={{...grande, fontSize: 176, color: C.rojo, whiteSpace: 'nowrap', lineHeight: 1}}>{q.b.precio[lang]}</div>
					</div>
				) : null}
			</AbsoluteFill>
		</FondoPapel>
	);
};

// ---------- Tres cartas tapadas ----------
export const Siluetas: React.FC<{q: {s: T2[]; papeles?: Papelito[]}; lang: Lang}> = ({q, lang}) => {
	const {f, fps, s} = useS(lang);
	return (
		<AbsoluteFill>
			<FondoTema />
			{q.s.map((x, i) => {
				const e = spring({frame: f - s(x), fps, config: {damping: 12, mass: 0.7}});
				return (
					<div key={i} style={{position: 'absolute', left: 330 + i * 460, top: 190 + Math.sin((f + i * 22) / 24) * 10, width: 370, height: 516, opacity: f < s(x) ? 0 : 1, transform: `translateY(${(1 - e) * 500}px) rotate(${(i - 1) * 4}deg)`, borderRadius: 20, border: `8px solid ${tema().acento2}`, background: 'radial-gradient(circle at 50% 40%, #7a2606, #210702 75%)', boxShadow: '0 24px 60px rgba(0,0,0,0.7), 0 0 50px rgba(255,140,30,0.4)', display: 'flex', alignItems: 'center', justifyContent: 'center'}}>
						<div style={{...grande, fontSize: 260, color: '#ffd21f', textShadow: '0 6px 0 #000'}}>{i + 1}</div>
					</div>
				);
			})}
			<Papeles lista={q.papeles} lang={lang} />
		</AbsoluteFill>
	);
};

// ---------- Detalles ampliados (dónde mirar) ----------
export type DetallesDef = {items: {src: string; ratio: number; foco: [number, number]; ancho: number; s: T2; es: string; en: string; circulo: {x: number; y: number; w: number; h: number}}[]; papeles?: Papelito[]};
export const Detalles: React.FC<{q: DetallesDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s} = useS(lang);
	const L = 520;
	return (
		<AbsoluteFill>
			<FondoTema />
			{q.items.map((it, i) => {
				const e = spring({frame: f - s(it.s), fps, config: {damping: 14, mass: 0.6}});
				const h = it.ancho / it.ratio;
				return (
					<div key={i} style={{position: 'absolute', left: 960 - (q.items.length * 590 - 70) / 2 + i * 590, top: 190, opacity: f < s(it.s) ? 0 : 1, transform: `scale(${0.6 + 0.4 * e})`}}>
						<div style={{position: 'relative', width: L, height: L, overflow: 'hidden', borderRadius: 26, border: `8px solid ${tema().acento2}`, boxShadow: '0 20px 50px rgba(0,0,0,0.7)', background: '#111'}}>
							<div style={{position: 'absolute', left: L / 2 - (it.foco[0] / 100) * it.ancho, top: L / 2 - (it.foco[1] / 100) * h, width: it.ancho, height: h}}>
								<Img src={staticFile(`${raiz}/${it.src}`)} style={{width: '100%', height: '100%'}} />
								<Circulos lista={[{...it.circulo, s: {es: it.s.es + 0.25, en: it.s.en + 0.25}}]} lang={lang} />
							</div>
						</div>
						<div style={{marginTop: 30, textAlign: 'center', ...grande, fontSize: 84, color: '#fff', textShadow: '0 4px 0 #000'}}>{it[lang]}</div>
					</div>
				);
			})}
			<Papeles lista={q.papeles} lang={lang} />
		</AbsoluteFill>
	);
};

// ---------- Dos franjas de datos, una encima de otra (desde #006) ----------
export type FranjasDef = {items: {src: string; ratio: number; s: T2; titulo: Txt; circulos?: Circulo[]; notas?: {s: T2; x: number; es: string; en: string; color?: Color}[]}[]; papeles?: Papelito[]};
export const Franjas: React.FC<{q: FranjasDef; lang: Lang; raiz: string}> = ({q, lang, raiz}) => {
	const {f, fps, s, d} = useS(lang);
	const W = 1700;
	return (
		<AbsoluteFill>
			<FondoTema />
			<AbsoluteFill style={{transform: `scale(${interpolate(f, [0, d], [1, 1.04])})`}}>
				{q.items.map((it, i) => {
					const e = spring({frame: f - s(it.s), fps, config: {damping: 16, mass: 0.7}});
					const H = W / it.ratio;
					const top = 130 + i * 480;
					return (
						<div key={i} style={{position: 'absolute', left: 110, top, width: W, opacity: f < s(it.s) ? 0 : Math.min(1, e), transform: `translateX(${(i ? 1 : -1) * (1 - e) * 300}px)`}}>
							<div style={{...grande, fontSize: 58, color: '#fff', textShadow: '0 4px 0 #000', marginBottom: 14, whiteSpace: 'nowrap'}}>{it.titulo[lang]}</div>
							<div style={{position: 'relative', width: W, height: H, borderRadius: 16, border: `6px solid ${tema().acento2}`, boxSizing: 'border-box', boxShadow: '0 20px 50px rgba(0,0,0,0.7)'}}>
								<Img src={staticFile(`${raiz}/${it.src}`)} style={{width: '100%', height: '100%', borderRadius: 10}} />
								<Circulos lista={it.circulos} lang={lang} />
							</div>
							{(it.notas ?? []).map((n, j) => (
								<Sale key={j} ini={s(n.s)} style={{position: 'absolute', left: `${n.x}%`, top: 92 + H + 6, translate: '-50% 0'}}>
									<div style={{background: PAPEL, padding: '6px 30px 12px', filter: 'url(#rough)', boxShadow: '7px 9px 0 rgba(0,0,0,0.35)', ...grande, fontSize: 60, color: col(n.color), whiteSpace: 'nowrap'}}>{n[lang]}</div>
								</Sale>
							))}
						</div>
					);
				})}
			</AbsoluteFill>
			<Papeles lista={q.papeles} lang={lang} />
		</AbsoluteFill>
	);
};

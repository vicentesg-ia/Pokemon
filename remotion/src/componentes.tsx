import React from 'react';
import {
	AbsoluteFill,
	Img,
	OffthreadVideo,
	interpolate,
	spring,
	staticFile,
	useCurrentFrame,
	useVideoConfig,
	Easing,
	random,
} from 'remotion';
import {C, FUENTE_CRAYON, FUENTE_MANO, fmtPrecio} from './estilo';

export type Lang = 'es' | 'en';

// ---------- Ilustración con movimiento de cámara (Ken Burns) ----------
export const Ilustracion: React.FC<{src: string; mov?: string; particulas?: boolean}> = ({src, mov = 'in', particulas}) => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const t = interpolate(f, [0, durationInFrames], [0, 1], {easing: Easing.inOut(Easing.sin)});
	let s = 1.06;
	let x = 0;
	let y = 0;
	if (mov === 'in') s = 1.04 + 0.12 * t;
	if (mov === 'out') s = 1.18 - 0.12 * t;
	if (mov === 'left') { s = 1.14; x = 3 - 6 * t; }
	if (mov === 'right') { s = 1.14; x = -3 + 6 * t; }
	if (mov === 'up') { s = 1.14; y = 3 - 6 * t; }
	return (
		<AbsoluteFill style={{overflow: 'hidden', backgroundColor: '#000'}}>
			<Img src={staticFile(src)} style={{width: '100%', height: '100%', objectFit: 'cover', transform: `scale(${s}) translate(${x}%, ${y}%)`}} />
			{particulas ? <Particulas /> : null}
		</AbsoluteFill>
	);
};

const Particulas: React.FC = () => {
	const f = useCurrentFrame();
	return (
		<AbsoluteFill style={{pointerEvents: 'none'}}>
			{new Array(40).fill(0).map((_, i) => {
				const x0 = random(`x${i}`) * 1920;
				const y0 = random(`y${i}`) * 1080;
				const v = 0.2 + random(`v${i}`) * 0.6;
				const y = (y0 - f * v + 1080) % 1080;
				const x = x0 + Math.sin((f + i * 20) / 40) * 12;
				const o = 0.25 + 0.5 * Math.abs(Math.sin((f + i * 13) / 30));
				return <div key={i} style={{position: 'absolute', left: x, top: y, width: 5, height: 5, borderRadius: 5, background: '#fff6c8', opacity: o, filter: 'blur(1px)'}} />;
			})}
		</AbsoluteFill>
	);
};

// ---------- Clip realista ----------
export const Clip: React.FC<{src: string; desde?: number; vel?: number}> = ({src, desde = 0, vel = 1}) => {
	const {fps} = useVideoConfig();
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<OffthreadVideo src={staticFile(src)} startFrom={Math.round(desde * fps)} playbackRate={vel} muted style={{width: '100%', height: '100%', objectFit: 'cover'}} />
		</AbsoluteFill>
	);
};

export const Blanco: React.FC = () => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const o = interpolate(f, [durationInFrames - 12, durationInFrames], [1, 0.0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{background: `rgba(255,252,240,${o})`}} />;
};

// ---------- Fondo de papel ----------
export const Papel: React.FC<{children?: React.ReactNode}> = ({children}) => (
	<AbsoluteFill style={{background: `radial-gradient(ellipse at center, #fffaf0 0%, ${C.papel} 60%, #efe4c6 100%)`}}>
		<svg width="100%" height="100%" style={{position: 'absolute', inset: 0}}>
			<rect width="100%" height="100%" filter="url(#papel)" />
		</svg>
		{children}
	</AbsoluteFill>
);

// ---------- Animación "se dibuja a mano" ----------
export const useDibujo = (inicio: number, durFrames = 14) => {
	const f = useCurrentFrame();
	const p = interpolate(f, [inicio, inicio + durFrames], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
	const pasos = Math.floor(p * 9) / 9; // a trompicones, como un trazo a mano
	return {clipPath: `inset(-20% ${100 - pasos * 100}% -20% -5%)`, visible: f >= inicio};
};

// ---------- Rótulos en crayón ----------
export const Rotulo: React.FC<{tipo: string; lineas: string[]; inicio: number; lado?: string; fin?: number}> = ({tipo, lineas, inicio, lado, fin}) => {
	const fr = useCurrentFrame();
	const {clipPath, visible} = useDibujo(inicio);
	if (!visible || (fin !== undefined && fr >= fin)) return null;
	const base: React.CSSProperties = {position: 'absolute', background: C.papel, color: C.tinta, filter: 'url(#rough)', boxShadow: '8px 12px 0 rgba(0,0,0,0.28)', clipPath};
	if (tipo === 'ficha') {
		const [num, nombre, tipos, cat] = lineas;
		return (
			<div style={{...base, left: 70, top: 70, padding: '26px 42px 30px', transform: 'rotate(-2.2deg)'}}>
				<div style={{fontFamily: FUENTE_MANO, fontSize: 48, color: C.rojo, lineHeight: 1}}>{num}</div>
				<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 108, lineHeight: 1, filter: 'url(#wax)'}}>{nombre}</div>
				<div style={{fontFamily: FUENTE_MANO, fontSize: 44, color: C.verde, marginTop: 10}}>{tipos}</div>
				<div style={{fontFamily: FUENTE_MANO, fontSize: 36, opacity: 0.85}}>{cat}</div>
			</div>
		);
	}
	if (tipo === 'precio') {
		return (
			<div style={{...base, ...(lado === 'izq' ? {left: 80} : {right: 80}), top: 80, padding: '20px 40px', transform: `rotate(${lado === 'izq' ? -2.5 : 2.5}deg)`, textAlign: 'center'}}>
				<div style={{fontFamily: FUENTE_MANO, fontSize: 40}}>{lineas[0]}</div>
				<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 96, color: C.rojo, filter: 'url(#wax)'}}>{lineas[1]}</div>
				{lineas[2] ? <div style={{fontFamily: FUENTE_MANO, fontSize: 40}}>{lineas[2]}</div> : null}
			</div>
		);
	}
	if (tipo === 'titular') {
		return (
			<div style={{...base, ...(lado === 'izq' ? {left: 90, top: 90} : {left: '50%', translate: '-50% 0', ...(lado === 'abajo' ? {bottom: 80} : {top: 90})}), padding: '18px 54px 26px', transform: 'rotate(-1.5deg)', textAlign: 'center'}}>
				{lineas.map((l, i) => (
					<div key={i} style={{fontFamily: i === lineas.length - 1 ? FUENTE_CRAYON : FUENTE_MANO, fontWeight: 700, fontSize: i === lineas.length - 1 ? 104 : 46, color: i === lineas.length - 1 ? C.tinta : C.rojo, lineHeight: 1.05}}>{l}</div>
				))}
			</div>
		);
	}
	// 'dato': tira de papel en la parte baja
	return (
		<div style={{...base, ...(lado === 'der' ? {right: 110} : {left: 90}), bottom: 80, padding: '18px 44px 22px', transform: 'rotate(1deg)', maxWidth: 1300}}>
			<div style={{fontFamily: FUENTE_MANO, fontSize: 44, color: C.rojo, lineHeight: 1.1}}>{lineas[0]}</div>
			{lineas[1] ? <div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 70, lineHeight: 1.1}}>{lineas[1]}</div> : null}
		</div>
	);
};

// ---------- Contador de precio ----------
export const usePrecio = (objetivo: number, inicio: number, dur: number, desde = 0) => {
	const f = useCurrentFrame();
	const p = interpolate(f, [inicio, inicio + dur], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
	return desde + (objetivo - desde) * p;
};

export const FondoCartas: React.FC = () => (
	<AbsoluteFill style={{background: 'radial-gradient(ellipse at 50% 45%, #2c4a33 0%, #142218 55%, #070d09 100%)'}}>
		<AbsoluteFill style={{background: 'radial-gradient(circle at 35% 50%, rgba(242,181,28,0.30), transparent 45%)'}} />
	</AbsoluteFill>
);

export const CartaImg: React.FC<{src: string; alto: number; delay: number; brillo?: boolean; inclinacion?: number}> = ({src, alto, delay, brillo, inclinacion = -6}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const ent = spring({frame: f - delay, fps, config: {damping: 14, mass: 0.8}});
	const giro = Math.sin((f - delay) / 45) * 9;
	const brilloX = ((f - delay) * 6) % 900 - 300;
	return (
		<div style={{position: 'relative', height: alto, transform: `perspective(1600px) translateY(${(1 - ent) * 400}px) rotate(${inclinacion}deg) rotateY(${giro}deg)`, opacity: ent, borderRadius: 18, boxShadow: '0 40px 80px rgba(0,0,0,0.7), 0 0 90px rgba(242,181,28,0.55)', overflow: 'hidden'}}>
			<Img src={staticFile(src)} style={{height: '100%', display: 'block'}} />
			{brillo ? <div style={{position: 'absolute', inset: 0, background: `linear-gradient(110deg, transparent ${brilloX / 9}%, rgba(255,255,255,0.45) ${brilloX / 9 + 8}%, rgba(255,120,255,0.25) ${brilloX / 9 + 12}%, transparent ${brilloX / 9 + 20}%)`, mixBlendMode: 'screen'}} /> : null}
		</div>
	);
};

export const EscenaCarta: React.FC<{lang: Lang; cartas: string[]; precio?: {es: number; en: number; moneda_es?: string; nota_es?: string; exacto?: boolean; desde?: number}; precioIzq?: {es: string; en: string; nota_es?: string}; etiqueta: {es: string; en: string}; brillo?: boolean; precioAt?: number}> = ({lang, cartas, precio, precioIzq, etiqueta, brillo, precioAt = 0.55}) => {
	const {durationInFrames} = useVideoConfig();
	const inicioPrecio = Math.round(durationInFrames * precioAt);
	const valor = usePrecio(precio ? precio[lang] : 0, inicioPrecio, 40, precio?.desde ?? 0);
	const {clipPath, visible} = useDibujo(inicioPrecio - 4);
	const etq = useDibujo(10);
	const dos = cartas.length === 2;
	return (
		<AbsoluteFill>
			<FondoCartas />
			<AbsoluteFill style={{flexDirection: 'row', alignItems: 'center', justifyContent: dos ? 'center' : 'flex-start', paddingLeft: dos ? 0 : 260, gap: 140}}>
				{cartas.map((c, i) => (
					<div key={c} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
						<CartaImg src={c} alto={dos ? 700 : 820} delay={i * 30} brillo={brillo || (dos && i === 1)} inclinacion={dos ? (i === 0 ? -4 : 4) : -6} />
						{dos && i === 0 && precioIzq ? <div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 64, color: C.tinta, background: C.papel, padding: '6px 30px 10px', filter: 'url(#rough)', transform: 'rotate(-2deg)', boxShadow: '8px 10px 0 rgba(0,0,0,0.35)', textAlign: 'center'}}>{precioIzq[lang]}{lang === 'es' && precioIzq.nota_es ? <div style={{fontFamily: FUENTE_MANO, fontWeight: 400, fontSize: 40}}>{precioIzq.nota_es}</div> : null}</div> : null}
					</div>
				))}
			</AbsoluteFill>
			{precio && visible ? (
				<div style={{position: 'absolute', right: dos ? 'auto' : 170, left: dos ? '67%' : 'auto', top: dos ? 'auto' : 330, bottom: dos ? 60 : 'auto', translate: dos ? '-50% 0' : '0 0', background: C.papel, padding: '20px 50px 26px', filter: 'url(#rough)', transform: 'rotate(2deg)', clipPath, boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', textAlign: 'center'}}>
					{precio.desde ? <div style={{fontFamily: FUENTE_MANO, fontSize: 56, color: C.tinta}}>{lang === 'es' ? `de ${fmtPrecio(precio.desde, lang, precio.moneda_es)} a` : `from ${fmtPrecio(precio.desde, lang, precio.moneda_es)} to`}</div> : null}
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: dos ? 96 : 150, color: C.rojo, lineHeight: 1, filter: 'url(#wax)'}}>{precio.exacto || precio.desde ? '' : '≈ '}{fmtPrecio(valor, lang, precio.moneda_es)}</div>
					{lang === 'es' && precio.nota_es ? <div style={{fontFamily: FUENTE_MANO, fontSize: 52, color: C.tinta}}>{precio.nota_es}</div> : null}
				</div>
			) : null}
			{etq.visible ? (
				<div style={{position: 'absolute', left: 60, top: 50, background: C.papel, padding: '10px 30px 14px', filter: 'url(#rough)', clipPath: etq.clipPath, transform: 'rotate(-1.5deg)', fontFamily: FUENTE_MANO, fontSize: 40, color: C.tinta}}>{etiqueta[lang]}</div>
			) : null}
		</AbsoluteFill>
	);
};

// ---------- Escena del récord (6.7): línea de tiempo de 3 ventas ----------
type VentaDef = {a: string; p: string; n?: string};
export const EscenaRecord: React.FC<{lang: Lang; carta: string; ventas?: Record<Lang, VentaDef[]>; marcas?: number[]; alto?: number}> = ({lang, carta, ventas: vs, marcas: ms, alto}) => {
	const {durationInFrames} = useVideoConfig();
	const ventas: VentaDef[] = vs ? vs[lang] : lang === 'es'
		? [{a: '2023 · PSA 9', p: '80.520$', n: '≈ 70.000€'}, {a: '2025 · PSA 9', p: '200.000$', n: '≈ 175.000€'}, {a: '2026 · PSA 8', p: '809.943$', n: '≈ 700.000€'}]
		: [{a: '2023 · PSA 9', p: '$80,520'}, {a: '2025 · PSA 9', p: '$200,000'}, {a: '2026 · PSA 8', p: '$809,943'}];
	const marcas = (ms ?? [0.08, 0.33, 0.72]).map((x) => Math.round(x * durationInFrames));
	return (
		<AbsoluteFill>
			<FondoCartas />
			<div style={{position: 'absolute', left: 170, top: 120}}>
				<CartaImg src={carta} alto={alto ?? 840} delay={0} inclinacion={-5} />
			</div>
			<div style={{position: 'absolute', left: 820, top: 170, display: 'flex', flexDirection: 'column', gap: 44}}>
				{ventas.map((v, i) => (
					<Venta key={i} inicio={marcas[i]} anio={v.a} precio={v.p} nota={v.n} grande={i === ventas.length - 1} />
				))}
			</div>
		</AbsoluteFill>
	);
};

const Venta: React.FC<{inicio: number; anio: string; precio: string; nota?: string; grande?: boolean}> = ({inicio, anio, precio, nota, grande}) => {
	const {clipPath, visible} = useDibujo(inicio, 12);
	if (!visible) return null;
	return (
		<div style={{background: C.papel, padding: grande ? '22px 50px 28px' : '14px 36px 18px', filter: 'url(#rough)', clipPath, transform: `rotate(${grande ? -2 : 1}deg)`, boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', alignSelf: 'flex-start'}}>
			<div style={{fontFamily: FUENTE_MANO, fontSize: grande ? 48 : 38, color: C.tinta}}>{anio}</div>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: grande ? 150 : 76, color: grande ? C.rojo : C.tinta, lineHeight: 1, filter: 'url(#wax)'}}>{precio}</div>
			{nota ? <div style={{fontFamily: FUENTE_MANO, fontSize: grande ? 50 : 36, color: C.tinta}}>{nota}</div> : null}
		</div>
	);
};

// ---------- Series de precios (línea en crayón), por vídeo ----------
type Serie = {
	titulo: Record<Lang, string>;
	pts: Record<Lang, string[][]>; // [fecha, precio, nota]
	ys: number[];
	xs?: number[];
	destacado: number;
	color: 'verde' | 'rojo';
	lema?: Record<Lang, string>;
	lemaPos?: React.CSSProperties;
	pie?: Record<Lang, string>;
	abajo?: boolean[];
	franja?: {x: number; w: number; y1: number; y2: number};
	carta?: string; // ruta dentro de la carpeta del vídeo, p. ej. cartas/gym2-4.png
	cartaPos?: {left: number; top: number; alto: number; giro?: number};
};
const SERIES: Record<string, Serie> = {
	// #003 v2 (13-12-2026)
	linea003v2: {
		titulo: {es: 'Base Set · 1ª edición · PSA 10', en: 'Base Set · 1st Edition · PSA 10'},
		pts: {es: [['2025', '~12.600$', '≈ 11.600€'], ['feb. 2026', '75.640$', '≈ 69.400€ · Goldin']], en: [['2025', '~$12,600', ''], ['Feb 2026', '$75,640', 'Goldin']]},
		ys: [800, 330], destacado: 1, color: 'verde',
		lema: {es: '×6 en un año', en: '×6 in one year'},
		carta: 'cartas/base1-15.png', cartaPos: {left: 1430, top: 560, alto: 440},
	},
	erika003: {
		titulo: {es: 'Erika’s Venusaur · 1ª edición · PSA 10', en: 'Erika’s Venusaur · 1st Edition · PSA 10'},
		pts: {es: [['dic. 2025', '≈ 7.600€', '8.250$'], ['sep. 2026', '≈ 18.300€', '20.000$'], ['nov. 2026', '≈ 13.900€', '15.100$']], en: [['Dec 2025', '$8,250', ''], ['Sep 2026', '$20,000', ''], ['Nov 2026', '$15,100', '']]},
		ys: [820, 360, 560], destacado: 1, color: 'verde', abajo: [false, false, true],
		carta: 'cartas/gym2-4.png', cartaPos: {left: 1480, top: 140, alto: 340, giro: 5},
	},
	lc003v2: {
		titulo: {es: 'Legendary Collection · reverse holo · PSA 10', en: 'Legendary Collection · reverse holo · PSA 10'},
		pts: {es: [['nov. 2025', '4.495$', '≈ 4.100€'], ['sep.-oct. 2026', '72.000$', '≈ 66.000€']], en: [['Nov 2025', '$4,495', ''], ['Sep-Oct 2026', '$72,000', '']]},
		ys: [820, 330], destacado: 1, color: 'verde',
		lema: {es: '×16 en 10 meses', en: '×16 in 10 months'},
		carta: 'cartas/lc18-reverse-psa10-cert27444379.png', cartaPos: {left: 1430, top: 540, alto: 470},
	},
	frlg003: {
		titulo: {es: 'Venusaur ex · Rojo Fuego y Verde Hoja · PSA 10', en: 'Venusaur ex · FireRed & LeafGreen · PSA 10'},
		pts: {es: [['ago. 2025', '≈ 3.700€', '4.000$'], ['desde jun. 2026', '≈ 6.500-10.100€', '7.100-11.000$']], en: [['Aug 2025', '$4,000', ''], ['Since Jun 2026', '$7,100-11,000', '']]},
		xs: [420, 1260], ys: [800, 470], destacado: 1, color: 'verde',
		franja: {x: 900, w: 760, y1: 420, y2: 560},
		lema: {es: 'La más estable', en: 'The steadiest'}, lemaPos: {left: 180, top: 230},
		carta: 'cartas/ex6-112.png', cartaPos: {left: 1520, top: 590, alto: 360},
	},
	caida003v2: {
		titulo: {es: 'Crystal Guardians · reverse holo · PSA 10', en: 'Crystal Guardians · reverse holo · PSA 10'},
		pts: {es: [['primavera 2026', '≈ 3.200€', '3.500$'], ['oct. 2026', '≈ 18.300€', '19.999$'], ['dic. 2026', '≈ 6.400-8.700€', '6.950-9.500$']], en: [['Spring 2026', '$3,500', ''], ['Oct 2026', '$19,999', ''], ['Dec 2026', '$6,950-9,500', '']]},
		ys: [860, 400, 680], destacado: 1, color: 'rojo', abajo: [false, false, true],
		carta: 'cartas/ex14-28-reverse.jpg', cartaPos: {left: 840, top: 600, alto: 330, giro: -3},
		pie: {es: 'Expedition · PSA 10: ≈ 16.500€ (18.000$) → ≈ 5.200€ (5.655$) en unos dos meses', en: 'Expedition · PSA 10: $18,000 → $5,655 in about two months'},
	},
};

// ---------- Gráficos en crayón sobre papel ----------
const Trazo: React.FC<{inicio: number; children: React.ReactNode; style?: React.CSSProperties}> = ({inicio, children, style}) => {
	const {clipPath, visible} = useDibujo(inicio, 16);
	if (!visible) return null;
	return <div style={{clipPath, ...style}}>{children}</div>;
};

export const Grafico: React.FC<{nombre: string; lang: Lang; raiz?: string}> = ({nombre, lang, raiz = ''}) => {
	const {durationInFrames: d, fps} = useVideoConfig();
	const s = (seg: number) => Math.round(seg * fps);
	const grande: React.CSSProperties = {fontFamily: FUENTE_CRAYON, fontWeight: 700, color: C.tinta, filter: 'url(#wax)', lineHeight: 1};
	const mano: React.CSSProperties = {fontFamily: FUENTE_MANO, color: C.rojo};
	if (nombre === 'pokedex001') {
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column'}}>
					<Trazo inicio={s(0.3)} style={{...mano, fontSize: 70}}>{lang === 'es' ? 'Pokédex nacional' : 'National Pokédex'}</Trazo>
					<Trazo inicio={s(1.0)} style={{...grande, fontSize: 420, color: C.verde}}>001</Trazo>
					<Trazo inicio={s(2.2)} style={{...mano, fontSize: 64, color: C.tinta}}>{lang === 'es' ? '30 años · 1996 – 2026' : '30 years · 1996 – 2026'}</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'alreves' || nombre === 'alreves003') {
		const pasos = lang === 'es' ? [['Venusaur', 'primero'], ['Bulbasaur', 'al final']] : [['Venusaur', 'first'], ['Bulbasaur', 'last']];
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40}}>
					<Trazo inicio={s(0.3)} style={{...mano, fontSize: 64}}>{nombre === 'alreves003' ? (lang === 'es' ? 'Diseñado al revés, según Sugimori' : 'Designed backwards, according to Sugimori') : (lang === 'es' ? 'Diseñado al revés, según Nishida' : 'Designed backwards, according to Nishida')}</Trazo>
					<div style={{display: 'flex', alignItems: 'center', gap: 50}}>
						{pasos.map(([p, nota], i) => (
							<React.Fragment key={p}>
								<Trazo inicio={s(1.0 + i * 3.0)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
									<div style={{...grande, fontSize: 120, color: i === 1 ? C.verde : C.tinta, whiteSpace: 'nowrap'}}>{p}</div>
									<div style={{...mano, fontSize: 56, color: C.tinta}}>{nota}</div>
								</Trazo>
								{i === 0 ? <Trazo inicio={s(2.4)} style={{...grande, fontSize: 110, color: C.rojo}}>←</Trazo> : null}
							</React.Fragment>
						))}
					</div>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'nombre') {
		const t = (x: number) => Math.round(x * d);
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30}}>
					<Trazo inicio={t(0.03)} style={{...grande, fontSize: 170}}>Fushigidane</Trazo>
					<Trazo inicio={t(0.12)} style={{...mano, fontSize: 70}}>fushigi = {lang === 'es' ? 'misterioso' : 'mysterious'} · tane = {lang === 'es' ? 'semilla' : 'seed'}</Trazo>
					<Trazo inicio={t(0.35)} style={{...mano, fontSize: 64, color: C.tinta}}>“Fushigi da ne?” = {lang === 'es' ? '¿a que es raro?' : "isn't that strange?"}</Trazo>
					<Trazo inicio={t(lang === 'es' ? 0.6 : 0.75)} style={{...grande, fontSize: 130, color: C.verde}}>Bulb + dinosaur</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'podio') {
		const t = (x: number) => Math.round(x * d);
		const col = (h: number, txt: string, puesto: string, ini: number, color: string) => (
			<Trazo inicio={ini} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<div style={{...grande, fontSize: 64, color}}>{txt}</div>
				<div style={{width: 300, height: h, background: color, opacity: 0.85, filter: 'url(#rough)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 10}}>
					<span style={{...grande, fontSize: 90, color: C.papel}}>{puesto}</span>
				</div>
			</Trazo>
		);
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 30}}>
					<Trazo inicio={t(0.05)} style={{...mano, fontSize: 60}}>{lang === 'es' ? 'Pokémon del Año 2020 · Kanto' : 'Pokémon of the Year 2020 · Kanto'}</Trazo>
					<div style={{display: 'flex', alignItems: 'flex-end', gap: 30}}>
						{col(260, 'Gengar', '2º', t(0.4), '#6d4b8f')}
						{col(340, 'Charizard', '1º', t(0.45), '#d9662b')}
						{col(200, 'Bulbasaur', '3º', t(0.35), C.verde)}
						<Trazo inicio={t(0.62)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', marginLeft: 40}}>
							<div style={{...grande, fontSize: 64, color: '#8a6d00'}}>Pikachu</div>
							<div style={{...mano, fontSize: 56, color: C.rojo}}>{lang === 'es' ? 'por detrás' : 'behind'}</div>
						</Trazo>
					</div>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'stats002') {
		const t = (x: number) => Math.round(x * d);
		const barra = (n: string, v: number, ini: number, color: string) => {
			const p = interpolate(useCurrentFrame(), [ini, ini + 25], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
			return (
				<div style={{display: 'flex', alignItems: 'center', gap: 30}}>
					<div style={{...grande, fontSize: 80, width: 420, textAlign: 'right', whiteSpace: 'nowrap'}}>{n}</div>
					<div style={{width: 1000 * (v / 405) * p, height: 110, background: color, filter: 'url(#rough)', opacity: 0.9}} />
					<div style={{...grande, fontSize: 96, color: C.rojo, opacity: p}}>{Math.round(v * p)}</div>
				</div>
			);
		};
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'flex-start', justifyContent: 'center', flexDirection: 'column', gap: 60, paddingLeft: 120}}>
					<Trazo inicio={t(0.03)} style={{...mano, fontSize: 64}}>{lang === 'es' ? 'Estadísticas base totales' : 'Base stat total'}</Trazo>
					{barra('Bulbasaur', 318, t(0.12), '#7fae8a')}
					{barra('Ivysaur', 405, t(0.35), C.verde)}
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'capsule002') {
		const t = (x: number) => Math.round(x * d);
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 50}}>
					<Trazo inicio={t(0.03)} style={{...mano, fontSize: 70}}>Capsule Monsters</Trazo>
					<div style={{display: 'flex', alignItems: 'center', gap: 60}}>
						<Trazo inicio={t(0.45)} style={{display: 'flex', flexDirection: 'column', alignItems: 'center', position: 'relative'}}>
							<div style={{...grande, fontSize: 130, color: C.verde, whiteSpace: 'nowrap'}}>Ivysaur</div>
							<div style={{...mano, fontSize: 56, color: C.rojo}}>{lang === 'es' ? '¡el primero!' : 'the first one!'}</div>
							<div style={{position: 'absolute', inset: '-30px -50px', border: `8px solid ${C.rojo}`, borderRadius: '50%', filter: 'url(#rough)'}} />
						</Trazo>
						<Trazo inicio={t(0.12)} style={{display: 'flex', alignItems: 'center', gap: 40, opacity: 0.55}}>
							<div style={{...grande, fontSize: 90, whiteSpace: 'nowrap'}}>Bulbasaur</div>
							<div style={{...grande, fontSize: 90}}>·</div>
							<div style={{...grande, fontSize: 90, whiteSpace: 'nowrap'}}>Venusaur</div>
						</Trazo>
					</div>
					<Trazo inicio={t(0.62)} style={{...mano, fontSize: 56, color: C.tinta}}>{lang === 'es' ? 'según los investigadores de la historia de Pokémon' : 'according to Pokémon history researchers'}</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'nombre002') {
		const t = (x: number) => Math.round(x * d);
		const filas = lang === 'es'
			? [['Fushigidane', 'semilla'], ['Fushigisou', 'hierba'], ['Fushigibana', 'flor']]
			: [['Fushigidane', 'seed'], ['Fushigisou', 'grass'], ['Fushigibana', 'flower']];
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 26}}>
					{filas.map(([n, s2], i) => (
						<Trazo key={n} inicio={t(0.05 + i * 0.14)} style={{display: 'flex', alignItems: 'baseline', gap: 40}}>
							<div style={{...grande, fontSize: i === 1 ? 140 : 100, color: i === 1 ? C.verde : C.tinta, whiteSpace: 'nowrap'}}>{n}</div>
							<div style={{...mano, fontSize: 64}}>· {s2}</div>
						</Trazo>
					))}
					<Trazo inicio={t(lang === 'es' ? 0.62 : 0.6)} style={{...grande, fontSize: 110, color: C.rojo, marginTop: 20}}>ivy + saur</Trazo>
					<Trazo inicio={t(0.82)} style={{...mano, fontSize: 56, color: C.tinta}}>{lang === 'es' ? 'el único de la 1ª generación que empieza por I' : 'the only Gen 1 Pokémon starting with I'}</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'tekno002') {
		const t = (x: number) => Math.round(x * d);
		const f = useCurrentFrame();
		const p1 = interpolate(f, [t(0.05), t(0.05) + 20], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const p2 = interpolate(f, [t(0.3), t(0.3) + 30], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp', easing: Easing.out(Easing.cubic)});
		const col = (h: number, p: number, arriba: string, abajo: string, nota: string | null, color: string) => (
			<div style={{display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 14}}>
				<div style={{...grande, fontSize: 84, color: C.rojo, opacity: p, whiteSpace: 'nowrap'}}>{arriba}</div>
				{nota ? <div style={{...mano, fontSize: 44, color: C.tinta, opacity: p}}>{nota}</div> : null}
				<div style={{width: 260, height: h * p, background: color, filter: 'url(#rough)', opacity: 0.9}} />
				<div style={{...mano, fontSize: 52, color: C.tinta, whiteSpace: 'nowrap'}}>{abajo}</div>
			</div>
		);
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', flexDirection: 'row', gap: 180, paddingBottom: 120, paddingLeft: 0}}>
					<div style={{display: 'flex', alignItems: 'flex-end', gap: 180, margin: '0 auto'}}>
						{col(56, p1, lang === 'es' ? '731$' : '$731', lang === 'es' ? 'oct. 2025' : 'Oct 2025', lang === 'es' ? '≈ 670€' : null, '#7fae8a')}
						{col(560, p2, lang === 'es' ? '7.850$' : '$7,850', lang === 'es' ? 'nov. 2026' : 'Nov 2026', lang === 'es' ? '≈ 7.200€' : null, C.verde)}
					</div>
				</AbsoluteFill>
				<Trazo inicio={t(0.55)} style={{position: 'absolute', top: 160, left: 260, ...grande, fontSize: 160, color: C.rojo}}>×10</Trazo>
			</Papel>
		);
	}
	if (nombre === 'linea002') {
		const t = (x: number) => Math.round(x * d);
		const f = useCurrentFrame();
		const pts = lang === 'es'
			? [['2023', '550$', '≈ 500€'], ['ene. 2026', '2.829$', '≈ 2.600€ · Goldin'], ['oct. 2026', '30.400$', '≈ 27.900€ · 66 pujas'], ['oct. 2026', '27.600$', '≈ 25.300€ · Fanatics']]
			: [['2023', '$550', ''], ['Jan 2026', '$2,829', 'Goldin'], ['Oct 2026', '$30,400', '66 bids'], ['Oct 2026', '$27,600', 'Fanatics']];
		const xs = [220, 700, 1250, 1640];
		const ys = [860, 800, 300, 360];
		const p = interpolate(f, [t(0.05), t(0.75)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const largo = 3000;
		const path = `M ${xs[0]} ${ys[0]} L ${xs[1]} ${ys[1]} L ${xs[2]} ${ys[2]} L ${xs[3]} ${ys[3]}`;
		const umbral = [0.0, 0.2, 0.62, 0.95];
		return (
			<Papel>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					<path d={path} stroke={C.rojo} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)" strokeDasharray={largo} strokeDashoffset={largo * (1 - p)} />
				</svg>
				{pts.map(([a, pr, n], i) => (p >= umbral[i] ? (
					<div key={i} style={{position: 'absolute', left: xs[i] - 170, top: ys[i] - (i >= 2 ? 250 : 210), width: 340, textAlign: 'center'}}>
						<div style={{...mano, fontSize: 40, color: C.tinta}}>{a}</div>
						<div style={{...grande, fontSize: i === 2 ? 100 : 72, color: i === 2 ? C.rojo : C.tinta, whiteSpace: 'nowrap'}}>{pr}</div>
						{n ? <div style={{...mano, fontSize: 36, color: C.tinta, whiteSpace: 'nowrap'}}>{n}</div> : null}
					</div>
				) : null))}
				<Trazo inicio={t(0.8)} style={{position: 'absolute', right: 140, bottom: 140, ...grande, fontSize: 110, color: C.verde, whiteSpace: 'nowrap'}}>{lang === 'es' ? '×55 en 3 años y medio' : '×55 in 3½ years'}</Trazo>
			</Papel>
		);
	}
	// ---------- #003 Venusaur ----------
	if (nombre === 'nombre003') {
		const t = (x: number) => Math.round(x * d);
		const filas = lang === 'es'
			? [['Fushigidane', 'semilla', 'Bulbasaur'], ['Fushigisou', 'hierba', 'Ivysaur'], ['Fushigibana', 'flor', 'Venusaur']]
			: [['Fushigidane', 'seed', 'Bulbasaur'], ['Fushigisou', 'herb', 'Ivysaur'], ['Fushigibana', 'flower', 'Venusaur']];
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 34}}>
					{filas.map(([n, s2, p], i) => (
						<Trazo key={n} inicio={t(0.12 + i * 0.2)} style={{display: 'flex', alignItems: 'baseline', gap: 36}}>
							<div style={{...mano, fontSize: 48, color: C.tinta, width: 260, textAlign: 'right', whiteSpace: 'nowrap'}}>{p}</div>
							<div style={{...grande, fontSize: i === 2 ? 150 : 104, color: i === 2 ? C.verde : C.tinta, whiteSpace: 'nowrap'}}>{n}</div>
							<div style={{...mano, fontSize: 64, whiteSpace: 'nowrap'}}>· {s2}</div>
						</Trazo>
					))}
					<Trazo inicio={t(0.68)} style={{...grande, fontSize: 96, color: C.rojo, marginTop: 30, whiteSpace: 'nowrap'}}>{lang === 'es' ? 'Fushigibana = flor misteriosa' : 'Fushigibana = mysterious flower'}</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'ranking003') {
		const t = (x: number) => Math.round(x * d);
		const fila = (puesto: string, n: string, color: string, ini: number) => (
			<Trazo inicio={ini} style={{display: 'flex', alignItems: 'center', gap: 50, position: 'relative', padding: '10px 60px'}}>
				<div style={{...grande, fontSize: 130, color, whiteSpace: 'nowrap'}}>{puesto}</div>
				<div style={{...grande, fontSize: 130, whiteSpace: 'nowrap'}}>{n}</div>
				<div style={{position: 'absolute', inset: '-14px -60px', border: `8px solid ${color}`, borderRadius: '50%', filter: 'url(#rough)'}} />
			</Trazo>
		);
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 40}}>
					<Trazo inicio={t(0.05)} style={{...mano, fontSize: 64, whiteSpace: 'nowrap'}}>{lang === 'es' ? 'Pokémon del Año 2020 · Kanto' : 'Pokémon of the Year 2020 · Kanto'}</Trazo>
					{fila(lang === 'es' ? '3º' : '#3', 'Bulbasaur', C.verde, t(0.28))}
					<Trazo inicio={t(0.38)} style={{...grande, fontSize: 90, color: C.tinta, opacity: 0.5, lineHeight: 0.6}}>·<br />·<br />·</Trazo>
					{fila(lang === 'es' ? '28º' : '#28', 'Venusaur', C.rojo, t(0.45))}
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'linea003' || nombre === 'caida003') {
		const t = (x: number) => Math.round(x * d);
		const f = useCurrentFrame();
		const sube = nombre === 'linea003';
		const pts: string[][] = sube
			? (lang === 'es' ? [['feb. 2025', '12.600$', '≈ 11.600€'], ['feb. 2026', '75.640$', '≈ 69.400€ · Goldin']] : [['Feb 2025', '$12,600', ''], ['Feb 2026', '$75,640', 'Goldin']])
			: (lang === 'es' ? [['2024', '310$', '≈ 280€'], ['oct. 2026', '19.999$', '≈ 18.300€'], ['hoy', '~6.900$', '≈ 6.300€']] : [['2024', '$310', ''], ['Oct 2026', '$19,999', ''], ['Today', '~$6,900', '']]);
		const xs = sube ? [420, 1500] : [260, 900, 1420];
		const ys = sube ? [800, 330] : [860, 400, 680];
		const umbral = sube ? [0.0, 0.95] : [0.0, 0.5, 0.97];
		const p = interpolate(f, sube ? [t(0.1), t(0.5)] : [t(0.08), t(0.6)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const path = 'M ' + xs.map((x, i) => `${x} ${ys[i]}`).join(' L ');
		const largo = 3000;
		const destacado = sube ? 1 : 2;
		return (
			<Papel>
				<Trazo inicio={t(0.02)} style={{position: 'absolute', left: 100, top: 60, ...mano, fontSize: 54, color: C.tinta, whiteSpace: 'nowrap'}}>{sube ? (lang === 'es' ? 'Base Set · 1ª edición · PSA 10' : 'Base Set · 1st Edition · PSA 10') : 'Crystal Guardians · reverse holo · PSA 10'}</Trazo>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					<path d={path} stroke={sube ? C.verde : C.rojo} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)" strokeDasharray={largo} strokeDashoffset={largo * (1 - p)} />
				</svg>
				{pts.map(([a, pr, n], i) => (p >= umbral[i] ? (
					<div key={i} style={{position: 'absolute', left: xs[i] - 200, top: !sube && i === 2 ? ys[i] + 40 : ys[i] - 230, width: 400, textAlign: 'center'}}>
						<div style={{...mano, fontSize: 42, color: C.tinta}}>{a}</div>
						<div style={{...grande, fontSize: i === destacado ? 110 : 76, color: i === destacado ? C.rojo : C.tinta, whiteSpace: 'nowrap'}}>{pr}</div>
						{n ? <div style={{...mano, fontSize: 38, color: C.tinta, whiteSpace: 'nowrap'}}>{n}</div> : null}
					</div>
				) : null))}
				{sube ? <Trazo inicio={t(0.62)} style={{position: 'absolute', left: 180, top: 260, ...grande, fontSize: 130, color: C.rojo, whiteSpace: 'nowrap'}}>{lang === 'es' ? '×6 en un año' : '×6 in one year'}</Trazo>
					: <Trazo inicio={t(0.62)} style={{position: 'absolute', right: 140, top: 200, ...grande, fontSize: 120, color: C.rojo, whiteSpace: 'nowrap'}}>↓ −65%</Trazo>}
			</Papel>
		);
	}
	if (SERIES[nombre]) {
		const t = (x: number) => Math.round(x * d);
		const f = useCurrentFrame();
		const S = SERIES[nombre];
		const pts = S.pts[lang];
		const n = pts.length;
		const xs = S.xs ?? (n === 2 ? [420, 1500] : [300, 960, 1560]);
		const ys = S.ys;
		const p = interpolate(f, [t(0.08), t(0.55)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
		const path = 'M ' + xs.map((x, i) => `${x} ${ys[i]}`).join(' L ');
		const largo = 3000;
		const umbral = xs.map((_, i) => (i === 0 ? 0 : (i / (n - 1)) * 0.95));
		return (
			<Papel>
				<Trazo inicio={t(0.02)} style={{position: 'absolute', left: 100, top: 60, ...mano, fontSize: 54, color: C.tinta, whiteSpace: 'nowrap'}}>{S.titulo[lang]}</Trazo>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{S.franja ? <rect x={S.franja.x} y={S.franja.y1} width={S.franja.w} height={S.franja.y2 - S.franja.y1} fill={C.verde} opacity={0.18 * p} /> : null}
					<path d={path} stroke={S.color === 'rojo' ? C.rojo : C.verde} strokeWidth={14} fill="none" strokeLinecap="round" strokeLinejoin="round" filter="url(#rough)" strokeDasharray={largo} strokeDashoffset={largo * (1 - p)} />
				</svg>
				{pts.map(([a, pr, nota], i) => (p >= umbral[i] ? (
					<div key={i} style={{position: 'absolute', left: xs[i] - 230, top: S.abajo?.[i] ? ys[i] + 40 : ys[i] - 230, width: 460, textAlign: 'center'}}>
						<div style={{...mano, fontSize: 42, color: C.tinta, whiteSpace: 'nowrap'}}>{a}</div>
						<div style={{...grande, fontSize: i === S.destacado ? 100 : 72, color: i === S.destacado ? C.rojo : C.tinta, whiteSpace: 'nowrap'}}>{pr}</div>
						{nota ? <div style={{...mano, fontSize: 38, color: C.tinta, whiteSpace: 'nowrap'}}>{nota}</div> : null}
					</div>
				) : null))}
				{S.carta && S.cartaPos ? (
					<div style={{position: 'absolute', left: S.cartaPos.left, top: S.cartaPos.top, height: S.cartaPos.alto, opacity: interpolate(f, [t(0.03), t(0.12)], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'}), transform: `rotate(${S.cartaPos.giro ?? 4}deg)`, filter: 'drop-shadow(10px 14px 0 rgba(0,0,0,0.3))'}}>
						<Img src={staticFile(`${raiz}/${S.carta}`)} style={{height: '100%', borderRadius: 14}} />
					</div>
				) : null}
				{S.lema ? <Trazo inicio={t(0.62)} style={{position: 'absolute', ...(S.lemaPos ?? {left: 180, top: 250}), ...grande, fontSize: 116, color: S.color === 'rojo' ? C.rojo : C.verde, whiteSpace: 'nowrap'}}>{S.lema[lang]}</Trazo> : null}
				{S.pie ? <Trazo inicio={t(0.7)} style={{position: 'absolute', left: 0, right: 0, bottom: 50, textAlign: 'center', ...mano, fontSize: 44, color: C.tinta, whiteSpace: 'nowrap'}}>{S.pie[lang]}</Trazo> : null}
			</Papel>
		);
	}
	if (nombre === 'funda003') {
		const t = (x: number) => Math.round(x * d);
		const es = lang === 'es';
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'center', flexDirection: 'column', gap: 70}}>
					<Trazo inicio={t(0.05)} style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
						<span style={{...grande, fontSize: 120, color: C.verde, whiteSpace: 'nowrap'}}>{es ? '1ª edición' : '1st Edition'}</span>
						<span style={{...mano, fontSize: 60, color: C.tinta, whiteSpace: 'nowrap'}}>{es ? '= la primera tirada' : '= the first print run'}</span>
					</Trazo>
					<Trazo inicio={t(0.45)} style={{display: 'flex', alignItems: 'baseline', gap: 30}}>
						<span style={{...grande, fontSize: 120, color: C.rojo, whiteSpace: 'nowrap'}}>PSA 10</span>
						<span style={{...mano, fontSize: 60, color: C.tinta, whiteSpace: 'nowrap'}}>{es ? '= la nota máxima' : '= the top grade'}</span>
					</Trazo>
				</AbsoluteFill>
			</Papel>
		);
	}
	if (nombre === 'cuadricula003') {
		const t = (x: number) => Math.round(x * d);
		const f = useCurrentFrame();
		const cols = 95;
		const filas = 58; // 95 × 58 = 5.510
		const w = 16;
		const h = 13;
		const x0 = (1920 - cols * w) / 2;
		const y0 = 210;
		const oro = new Array(9).fill(0).map((_, i) => Math.floor(random(`oro${i}`) * cols * filas));
		const rects: React.ReactNode[] = [];
		for (let k = 0; k < cols * filas; k++) {
			const c = k % cols;
			const r = Math.floor(k / cols);
			rects.push(<rect key={k} x={x0 + c * w + 2} y={y0 + r * h + 2} width={w - 4} height={h - 4} fill="#b9b2a0" opacity={0.55} />);
		}
		return (
			<Papel>
				<Trazo inicio={t(0.02)} style={{position: 'absolute', left: 0, right: 0, top: 60, textAlign: 'center', ...grande, fontSize: 84, whiteSpace: 'nowrap'}}>{lang === 'es' ? 'Más de 5.510 certificadas' : '5,510+ graded'}</Trazo>
				<svg width={1920} height={1080} style={{position: 'absolute', inset: 0}}>
					{rects}
					{oro.map((k, i) => {
						const ini = t(0.5 + i * 0.035);
						const o = interpolate(f, [ini, ini + 6], [0, 1], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'});
						const c = k % cols;
						const r = Math.floor(k / cols);
						return <rect key={`o${i}`} x={x0 + c * w - 6} y={y0 + r * h - 6} width={w + 12} height={h + 12} fill={C.oro} opacity={o} stroke="#fff6c8" strokeWidth={2} style={{filter: 'drop-shadow(0 0 10px #f2b51c)'}} />;
					})}
				</svg>
				<Trazo inicio={t(0.82)} style={{position: 'absolute', right: 110, bottom: 50, background: C.papel, padding: '6px 34px 12px', filter: 'url(#rough)', boxShadow: '8px 10px 0 rgba(0,0,0,0.3)', ...grande, fontSize: 96, color: C.rojo, whiteSpace: 'nowrap'}}>{lang === 'es' ? 'Solo 9 en PSA 10' : 'Only 9 PSA 10s'}</Trazo>
			</Papel>
		);
	}
	if (nombre === 'podio003') {
		const t = (x: number) => Math.round(x * d);
		const col = (h: number, n: string, pr: string, nota: string | null, puesto: string, ini: number, color: string) => (
			<Trazo inicio={ini} style={{display: 'flex', flexDirection: 'column', alignItems: 'center'}}>
				<div style={{...grande, fontSize: 70, color, whiteSpace: 'nowrap'}}>{n}</div>
				<div style={{...grande, fontSize: 62, color: C.rojo, whiteSpace: 'nowrap'}}>{pr}</div>
				{nota ? <div style={{...mano, fontSize: 40, color: C.tinta, whiteSpace: 'nowrap'}}>{nota}</div> : null}
				<div style={{width: 380, height: h, marginTop: 14, background: color, opacity: 0.85, filter: 'url(#rough)', display: 'flex', alignItems: 'flex-start', justifyContent: 'center', paddingTop: 10}}>
					<span style={{...grande, fontSize: 100, color: C.papel}}>{puesto}</span>
				</div>
			</Trazo>
		);
		const es = lang === 'es';
		return (
			<Papel>
				<AbsoluteFill style={{alignItems: 'center', justifyContent: 'flex-end', flexDirection: 'column', gap: 30, paddingBottom: 60}}>
					<div style={{display: 'flex', alignItems: 'flex-end', gap: 40}}>
						{col(300, 'Venusaur', es ? '427.000$' : '$427,000', es ? '≈ 392.000€' : null, es ? '2º' : '2nd', t(0.42), C.verde)}
						{col(420, 'Bulbasaur', es ? '809.943$' : '$809,943', es ? '≈ 743.000€' : null, es ? '1º' : '1st', t(0.62), '#5e9e6e')}
						{col(190, 'Ivysaur', es ? '39.999$' : '$39,999', es ? '≈ 36.700€' : null, es ? '3º' : '3rd', t(0.22), '#7fae8a')}
					</div>
				</AbsoluteFill>
				<Trazo inicio={t(0.03)} style={{position: 'absolute', left: 0, right: 0, top: 50, textAlign: 'center', ...mano, fontSize: 60, whiteSpace: 'nowrap'}}>{es ? 'El récord de cada uno' : 'Each one’s record'}</Trazo>
			</Papel>
		);
	}
	return <Papel />;
};

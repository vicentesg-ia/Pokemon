import React from 'react';
import {AbsoluteFill, Audio, OffthreadVideo, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FUENTE_CRAYON, FUENTE_MANO, FiltrosCrayon, FuentesCrayon, fmtPrecio} from './estilo';
import {CartaImg, FondoCartas, Lang, useDibujo, usePrecio} from './componentes';

// Short vertical (1080×1920) hecho con escenas de un vídeo largo. Datos: herramientas/short.py.
// Zona segura: YouTube tapa abajo (~380 px: título, canal, música) y la derecha (~140 px: botones).
type Seg = {src: string; desde: number; dur: number; inicio: number};
type Cap = {a: number; b: number; t: string};
export type ShortData = {raiz: string; fps: number; final: number; tramos: {escena: string; visual: string}[]; textos: any} & Record<Lang, {segs: Seg[]; caps: Cap[]; voz: number}>;

export const duracionShort = (d: ShortData, lang: Lang) => Math.round((d[lang].voz + d.final) * d.fps);

const Papelito: React.FC<{inicio: number; children: React.ReactNode; giro?: number; style?: React.CSSProperties}> = ({inicio, children, giro = -2, style}) => {
	const {clipPath, visible} = useDibujo(inicio, 12);
	if (!visible) return null;
	return <div style={{background: C.papel, padding: '18px 40px 22px', filter: 'url(#rough)', clipPath, transform: `rotate(${giro}deg)`, boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', textAlign: 'center', ...style}}>{children}</div>;
};

const Titulo: React.FC<{lineas: string[]}> = ({lineas}) => (
	<div style={{position: 'absolute', top: 150, left: 60, right: 160, display: 'flex', justifyContent: 'center'}}>
		<Papelito inicio={4} giro={-2.5}>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 104, color: C.rojo, lineHeight: 1, filter: 'url(#wax)'}}>{lineas[0]}</div>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 72, color: C.tinta, lineHeight: 1.1, filter: 'url(#wax)'}}>{lineas[1]}</div>
		</Papelito>
	</div>
);

const CartaCentro: React.FC<{src: string; alto?: number; top?: number}> = ({src, alto = 820, top = 470}) => (
	<div style={{position: 'absolute', top, left: 0, right: 80, display: 'flex', justifyContent: 'center'}}>
		<CartaImg src={src} alto={alto} delay={0} brillo inclinacion={-3} />
	</div>
);

const Subtitulos: React.FC<{caps: Cap[]}> = ({caps}) => {
	const f = useCurrentFrame();
	const {fps} = useVideoConfig();
	const t = f / fps;
	const c = caps.find((x) => t >= x.a && t < x.b + 0.08);
	if (!c) return null;
	const pop = spring({frame: f - Math.round(c.a * fps), fps, config: {damping: 12, mass: 0.5}});
	return (
		<div style={{position: 'absolute', top: 1330, left: 50, right: 150, display: 'flex', justifyContent: 'center'}}>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 82, lineHeight: 1.05, color: '#fff', textAlign: 'center', transform: `scale(${0.85 + 0.15 * pop})`, textShadow: '0 0 6px #000, 4px 5px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000'}}>{c.t}</div>
		</div>
	);
};

// Momento (en frames, relativo al tramo) del primer subtítulo del tramo que contiene un texto.
const momento = (caps: Cap[], seg: Seg, patron: RegExp, fps: number, porDefecto: number) => {
	const c = caps.find((x) => x.a >= seg.inicio - 0.01 && x.a <= seg.inicio + seg.dur && patron.test(x.t));
	return Math.round(((c ? c.a : seg.inicio + porDefecto * seg.dur) - seg.inicio) * fps);
};

const Gancho: React.FC<{raiz: string; textos: any; lang: Lang; dur: number}> = ({raiz, textos, lang, dur}) => {
	const corte = Math.round(dur * 0.38);
	return (
		<AbsoluteFill>
			<Sequence durationInFrames={corte}>
				<AbsoluteFill style={{backgroundColor: '#000'}}>
					<OffthreadVideo src={staticFile(`${raiz}/clips/1.1.mp4`)} startFrom={90} muted style={{width: '100%', height: '100%', objectFit: 'cover', objectPosition: '55% 50%'}} />
				</AbsoluteFill>
			</Sequence>
			<Sequence from={corte}>
				<FondoCartas />
				<CartaCentro src={`${raiz}/cartas/basep-13.png`} />
				<div style={{position: 'absolute', top: 1220, left: 0, right: 80, display: 'flex', justifyContent: 'center'}}>
					<Papelito inicio={10} giro={1.5} style={{padding: '8px 28px 10px'}}>
						<div style={{fontFamily: FUENTE_MANO, fontSize: 44, color: C.tinta}}>{textos.etiqueta[lang]}</div>
					</Papelito>
				</div>
			</Sequence>
			<Titulo lineas={textos.titulo[lang]} />
		</AbsoluteFill>
	);
};

const Nueve: React.FC<{raiz: string; textos: any; lang: Lang; reveal: number}> = ({raiz, textos, lang, reveal}) => {
	const [a, b] = textos.nueve[lang];
	return (
		<AbsoluteFill>
			<FondoCartas />
			<CartaCentro src={`${raiz}/cartas/basep-13.png`} alto={720} top={520} />
			<div style={{position: 'absolute', top: 170, left: 40, right: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 30}}>
				<Papelito inicio={8} giro={-1.5}><div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 70, color: C.tinta, filter: 'url(#wax)'}}>{a}</div></Papelito>
				<Papelito inicio={reveal} giro={2}><div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 92, color: C.rojo, filter: 'url(#wax)'}}>{b}</div></Papelito>
			</div>
		</AbsoluteFill>
	);
};

const Record: React.FC<{raiz: string; textos: any; lang: Lang; subasta: number; precioEn: number; portada?: boolean}> = ({raiz, textos, lang, subasta, precioEn, portada}) => {
	const valor = usePrecio(427000, precioEn - 30, 36);
	// En la portada ES manda el euro (BIBLIA: miniaturas en ES siempre en euros)
	const [p, nota] = portada && textos.portada ? textos.portada[lang] : textos.precio[lang];
	const {visible} = useDibujo(precioEn - 30);
	return (
		<AbsoluteFill>
			<FondoCartas />
			<CartaCentro src={`${raiz}/cartas/promo13-psa10-82989439-slab.png`} alto={790} top={520} />
			<div style={{position: 'absolute', top: 150, left: 40, right: 140, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 26}}>
				<Papelito inicio={subasta} giro={-1.5} style={{padding: '10px 30px 12px'}}><div style={{fontFamily: FUENTE_MANO, fontSize: 48, color: C.tinta}}>{textos.subasta[lang]}</div></Papelito>
				{visible ? (
					<Papelito inicio={precioEn - 30} giro={2.5}>
						<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 112, color: C.rojo, lineHeight: 1, filter: 'url(#wax)'}}>{portada && textos.portada ? p : fmtPrecio(valor, lang, '$')}</div>
						{nota ? <div style={{fontFamily: FUENTE_MANO, fontSize: 52, color: C.tinta}}>{nota}</div> : null}
					</Papelito>
				) : null}
			</div>
		</AbsoluteFill>
	);
};

const Final: React.FC<{textos: any; lang: Lang}> = ({textos, lang}) => {
	const [a, b, c] = textos.final[lang];
	return (
		<AbsoluteFill>
			<FondoCartas />
			<div style={{position: 'absolute', top: 560, left: 40, right: 140, display: 'flex', justifyContent: 'center'}}>
				<Papelito inicio={2} giro={-2}>
					<div style={{fontFamily: FUENTE_MANO, fontSize: 58, color: C.tinta}}>{a}</div>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 96, color: C.verde, lineHeight: 1.05, filter: 'url(#wax)'}}>{b}</div>
					<div style={{fontFamily: FUENTE_MANO, fontSize: 58, color: C.rojo}}>{c}</div>
				</Papelito>
			</div>
		</AbsoluteFill>
	);
};

export const ShortVertical: React.FC<{data: ShortData; lang: Lang; portada?: boolean}> = ({data, lang, portada}) => {
	const {fps, durationInFrames} = useVideoConfig();
	const {raiz, textos} = data;
	const {segs, caps, voz} = data[lang];
	const fr = (s: number) => Math.round(s * fps);
	const vozF = fr(voz);
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<FuentesCrayon />
			<FiltrosCrayon />
			{segs.map((s, i) => {
				const desde = fr(s.inicio);
				const hasta = i < segs.length - 1 ? fr(segs[i + 1].inicio) : vozF;
				const v = data.tramos[i].visual;
				return (
					<Sequence key={i} from={desde} durationInFrames={hasta - desde}>
						{v === 'gancho' ? <Gancho raiz={raiz} textos={textos} lang={lang} dur={hasta - desde} /> : null}
						{v === 'nueve' ? <Nueve raiz={raiz} textos={textos} lang={lang} reveal={momento(caps, s, /^(Nueve|Nine)/, fps, 0.7)} /> : null}
						{v === 'record' ? <Record raiz={raiz} textos={textos} lang={lang} subasta={momento(caps, s, /Goldin/, fps, 0.2)} precioEn={momento(caps, s, /427/, fps, 0.7) + 14} portada={portada} /> : null}
						<Audio src={staticFile(`${raiz}/${s.src}`)} startFrom={fr(s.desde)} />
					</Sequence>
				);
			})}
			<Sequence from={vozF}><Final textos={textos} lang={lang} /></Sequence>
			{portada ? null : <Subtitulos caps={caps} />}
			{/* Efectos */}
			<Sequence from={fr(segs[2].inicio) + momento(caps, segs[2], /427/, fps, 0.7) - 20}><Audio src={staticFile(`${raiz}/sfx/contador.mp3`)} volume={0.3} /></Sequence>
			<Sequence from={fr(segs[2].inicio) + momento(caps, segs[2], /427/, fps, 0.7) + 14}><Audio src={staticFile(`${raiz}/sfx/impacto.mp3`)} volume={0.45} /></Sequence>
			<Sequence from={fr(segs[0].inicio) + 20}><Audio src={staticFile(`${raiz}/sfx/rayo-solar.mp3`)} volume={0.4} /></Sequence>
			<Audio src={staticFile(`${raiz}/musica/epica.mp3`)} volume={(f) => 0.11 * interpolate(f, [0, 15, durationInFrames - 40, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
		</AbsoluteFill>
	);
};

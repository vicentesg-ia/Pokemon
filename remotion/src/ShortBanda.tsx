import React from 'react';
import {AbsoluteFill, Audio, Freeze, Img, Sequence, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {C, FUENTE_CRAYON, FUENTE_MANO, FiltrosCrayon, FuentesCrayon} from './estilo';
import {FondoCartas, Lang, useDibujo} from './componentes';
import {EscenaVisual, Plan} from './Video';

// Short vertical (1080×1920) en formato «banda» (desde #004): arriba el gancho fijo, en el centro
// las escenas del vídeo largo tal cual (1920×1080 reducidas a 1080×608), debajo subtítulos grandes
// y al final una frase grabada para el Short (pregunta + enlace al vídeo completo).
// Zona segura: YouTube tapa abajo (~380 px) y la derecha (~140 px).
type Seg = {src: string; desde: number; dur: number; inicio: number; cierre?: boolean};
type Cap = {a: number; b: number; t: string};
export type ShortBandaData = {raiz: string; fps: number; final: number; tramos: {escena: string; congela?: Record<Lang, number>; visual?: Record<Lang, number>}[]; textos: any} & Record<Lang, {segs: Seg[]; caps: Cap[]; voz: number}>;

export const duracionShortBanda = (d: ShortBandaData, lang: Lang) => Math.round((d[lang].voz + d.final) * d.fps);

const BANDA_TOP = 520;
const ESCALA = 1080 / 1920;

const Papelito: React.FC<{inicio: number; children: React.ReactNode; giro?: number; style?: React.CSSProperties}> = ({inicio, children, giro = -2, style}) => {
	const {clipPath, visible} = useDibujo(inicio, 12);
	if (!visible) return null;
	return <div style={{background: C.papel, padding: '18px 40px 22px', filter: 'url(#rough)', clipPath, transform: `rotate(${giro}deg)`, boxShadow: '10px 14px 0 rgba(0,0,0,0.35)', textAlign: 'center', ...style}}>{children}</div>;
};

const Titulo: React.FC<{lineas: string[]}> = ({lineas}) => (
	<div style={{position: 'absolute', top: 120, left: 50, right: 150, display: 'flex', justifyContent: 'center'}}>
		<Papelito inicio={3} giro={-2}>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 92, color: C.rojo, lineHeight: 1.02, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{lineas[0]}</div>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 68, color: C.tinta, lineHeight: 1.1, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{lineas[1]}</div>
		</Papelito>
	</div>
);

const Marco: React.FC<{children: React.ReactNode}> = ({children}) => (
	<div style={{position: 'absolute', top: BANDA_TOP, left: 0, width: 1080, height: 1080 * (1080 / 1920), overflow: 'hidden', boxShadow: '0 18px 40px rgba(0,0,0,0.6)', borderTop: `6px solid ${C.papel}`, borderBottom: `6px solid ${C.papel}`}}>
		<div style={{width: 1920, height: 1080, transform: `scale(${ESCALA})`, transformOrigin: 'top left', position: 'relative'}}>{children}</div>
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
		<div style={{position: 'absolute', top: 1190, left: 40, right: 150, display: 'flex', justifyContent: 'center'}}>
			<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 84, lineHeight: 1.05, color: '#fff', textAlign: 'center', transform: `scale(${0.85 + 0.15 * pop})`, textShadow: '0 0 6px #000, 4px 5px 0 #000, -2px -2px 0 #000, 2px -2px 0 #000, -2px 2px 0 #000'}}>{c.t}</div>
		</div>
	);
};

// Final: pregunta grande y flecha hacia el enlace «Vídeo relacionado» (sale encima del título del Short)
const Final: React.FC<{textos: any; lang: Lang}> = ({textos, lang}) => {
	const f = useCurrentFrame();
	const [a, b, c] = textos.final[lang];
	const bote = Math.sin(f / 5) * 10;
	return (
		<>
			<div style={{position: 'absolute', top: BANDA_TOP - 20, left: 40, right: 140, display: 'flex', justifyContent: 'center'}}>
				<Papelito inicio={2} giro={-2}>
					<div style={{fontFamily: FUENTE_MANO, fontSize: 80, color: C.tinta}}>{a}</div>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 132, color: C.rojo, lineHeight: 1.05, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{b}</div>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 86, color: C.tinta, lineHeight: 1.1, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{c}</div>
				</Papelito>
			</div>
			<div style={{position: 'absolute', top: 1420 + bote, left: 40, right: 140, display: 'flex', justifyContent: 'center'}}>
				<Papelito inicio={20} giro={1.5} style={{padding: '10px 34px 14px'}}>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: Math.min(78, Math.floor(1800 / textos.enlace[lang].length)), color: C.verde, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{textos.enlace[lang]}</div>
				</Papelito>
			</div>
		</>
	);
};

// Portada (sin subtítulos): la carta grande y la cifra
const Portada: React.FC<{raiz: string; textos: any; lang: Lang}> = ({raiz, textos, lang}) => {
	const [p, nota] = textos.portada[lang];
	return (
		<>
			<div style={{position: 'absolute', top: 470, left: 0, right: 60, display: 'flex', justifyContent: 'center'}}>
				<Img src={staticFile(`${raiz}/${textos.carta}`)} style={{height: 820, transform: 'rotate(-3deg)', borderRadius: 14, boxShadow: '0 24px 50px rgba(0,0,0,0.6)'}} />
			</div>
			<div style={{position: 'absolute', top: 1180, left: 40, right: 140, display: 'flex', justifyContent: 'center'}}>
				<Papelito inicio={-30} giro={2.5}>
					<div style={{fontFamily: FUENTE_CRAYON, fontWeight: 700, fontSize: 130, color: C.rojo, lineHeight: 1, filter: 'url(#wax)', whiteSpace: 'nowrap'}}>{p}</div>
					<div style={{fontFamily: FUENTE_MANO, fontSize: 52, color: C.tinta}}>{nota}</div>
				</Papelito>
			</div>
		</>
	);
};

// Al acabar el tramo, la imagen se queda quieta: así no se adelanta la cifra que el Short deja abierta
const Congelar: React.FC<{en: number; children: React.ReactNode}> = ({en, children}) => {
	const f = useCurrentFrame();
	return <Freeze frame={en} active={f > en}>{children}</Freeze>;
};

export const ShortBanda: React.FC<{data: ShortBandaData; plan: Plan; lang: Lang; portada?: boolean}> = ({data, plan, lang, portada}) => {
	const {fps, durationInFrames} = useVideoConfig();
	const {raiz, textos} = data;
	const {segs, caps, voz} = data[lang];
	const fr = (s: number) => Math.round(s * fps);
	const vozF = fr(voz);
	if (portada) {
		return (
			<AbsoluteFill style={{backgroundColor: '#000'}}>
				<FuentesCrayon />
				<FiltrosCrayon />
				<FondoCartas />
				<Portada raiz={raiz} textos={textos} lang={lang} />
				<Titulo lineas={textos.titulo[lang]} />
			</AbsoluteFill>
		);
	}
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<FuentesCrayon />
			<FiltrosCrayon />
			<FondoCartas />
			{segs.map((s, i) => {
				const desde = fr(s.inicio);
				const hasta = i < segs.length - 1 ? fr(segs[i + 1].inicio) : durationInFrames;
				return (
					<Sequence key={i} from={desde} durationInFrames={hasta - desde}>
						{/* 'visual' (frases de gancho grabadas): segundo de la escena en que empieza la imagen */}
						{s.cierre ? (
							<Final textos={textos} lang={lang} />
						) : (
							<Marco>
								<Congelar en={fr(Math.min(s.dur, (data.tramos[i].congela?.[lang] ?? Infinity) - (data.tramos[i].visual?.[lang] ?? s.desde))) - 1}>
									<Sequence from={-fr(data.tramos[i].visual?.[lang] ?? s.desde)}>
										<EscenaVisual plan={plan} lang={lang} id={data.tramos[i].escena} />
									</Sequence>
								</Congelar>
							</Marco>
						)}
						{/* se corta en 'hasta': sin endAt, la pausa entre tramos dejaba oír la palabra siguiente */}
						<Audio src={staticFile(`${raiz}/${s.src}`)} startFrom={fr(s.desde)} endAt={fr(s.desde) + fr(s.dur)} />
					</Sequence>
				);
			})}
			<Titulo lineas={textos.titulo[lang]} />
			<Subtitulos caps={caps} />
			<Audio src={staticFile(`${raiz}/musica/epica.mp3`)} volume={(f) => 0.1 * interpolate(f, [0, 15, durationInFrames - 30, durationInFrames], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})} />
		</AbsoluteFill>
	);
};

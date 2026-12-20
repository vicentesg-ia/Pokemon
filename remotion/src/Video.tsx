import React from 'react';
import {AbsoluteFill, Audio, Sequence, interpolate, staticFile, useCurrentFrame, useVideoConfig} from 'remotion';
import {FiltrosCrayon, FuentesCrayon} from './estilo';
import {Blanco, Clip, EscenaCarta, FondoCartas, EscenaRecord, Grafico, Ilustracion, Lang, Rotulo} from './componentes';
import {Grafico004, LineaPrecio, Ranking, TEMA_ACTUAL, ZoomCarta} from './ranking';

// ---------- Tipos del plan (videos/<NNN>/montaje/plan.json + duraciones) ----------
type Shot = {tipo: string; src?: string; desde?: number; dur?: number; peso?: number; mov?: string; particulas?: boolean; grafico?: string; cartas?: string[]; carta?: string; precio?: any; precio_izq?: any; etiqueta?: any; brillo?: boolean; ventas?: any; marcas?: number[]; alto?: number; vel?: number; precio_at?: number; modo?: string; foco?: [number, number]; zoom?: number; zoom_at?: [number, number]; notas?: any[]; circulo?: any; dorso?: string; dorso_at?: number; dorso_fin?: number; ratio?: number; alto_carta?: number};
type Escena = {id: string; musica: string; bloque?: boolean; shots: Shot[]; rotulo?: {tipo: string; at: number; relativo?: boolean; lado?: string; es: string[]; en: string[]}; sfx?: {src: string; at: number; relativo?: boolean; vol: number}[]; voz: Record<Lang, {src: string; dur: number}>};
export type Plan = {raiz: string; fps: number; padding: number; escenas: Escena[]; tema?: string; ranking?: string};

// épica bajada de 0,16 a 0,125 (unos -2 dB) tras #001: Vicente la notó demasiado fuerte
const VOL = {voz: 1, ambiental: 0.09, epica: 0.125};

export const duracionEscena = (e: Escena, lang: Lang, plan: Plan) => Math.round((e.voz[lang].dur + plan.padding) * plan.fps);
export const duracionTotal = (plan: Plan, lang: Lang) => plan.escenas.reduce((a, e) => a + duracionEscena(e, lang, plan), 0);

const segAFrames = (at: number, relativo: boolean | undefined, total: number, fps: number) => {
	if (relativo) return Math.round(at * total);
	if (at < 0) return Math.max(0, total + Math.round(at * fps));
	return Math.round(at * fps);
};

// Reparte la duración de la escena entre sus planos: los que tienen 'dur' fija la usan; el resto se reparte por 'peso'.
const repartirShots = (shots: Shot[], total: number, fps: number) => {
	const fijos = shots.reduce((a, s) => a + (s.dur ? Math.round(s.dur * fps) : 0), 0);
	const libres = shots.filter((s) => !s.dur);
	const pesoTotal = libres.reduce((a, s) => a + (s.peso ?? 1), 0) || 1;
	let resto = Math.max(0, total - fijos);
	const out: {shot: Shot; from: number; dur: number}[] = [];
	let cursor = 0;
	shots.forEach((s, i) => {
		let d = s.dur ? Math.round(s.dur * fps) : Math.round((resto * (s.peso ?? 1)) / pesoTotal);
		if (i === shots.length - 1) d = total - cursor; // el último plano cierra la escena
		out.push({shot: s, from: cursor, dur: Math.max(1, d)});
		cursor += d;
	});
	return out;
};

const RenderShot: React.FC<{s: Shot; lang: Lang}> = ({s, lang}) => {
	if (s.tipo === 'ilu') return <Ilustracion src={`${RAIZ.v}/${s.src}`} mov={s.mov} particulas={s.particulas} />;
	if (s.tipo === 'clip') return <Clip src={`${RAIZ.v}/${s.src}`} desde={s.desde} vel={s.vel} />;
	if (s.tipo === 'blanco') return <Blanco />;
	if (s.tipo === 'ranking') return <Ranking video={RAIZ.ranking} modo={s.modo ?? 'full'} lang={lang} raiz={RAIZ.v} />;
	if (s.tipo === 'linea') return <ZoomLento><LineaPrecio nombre={s.grafico!} lang={lang} raiz={RAIZ.v} /></ZoomLento>;
	if (s.tipo === 'zoomcarta') return <ZoomCarta src={`${RAIZ.v}/${s.src}`} lang={lang} foco={s.foco} zoom={s.zoom} zoomAt={s.zoom_at} etiqueta={s.etiqueta} notas={s.notas} brillo={s.brillo} alto={s.alto_carta} circulo={s.circulo} dorso={s.dorso ? `${RAIZ.v}/${s.dorso}` : undefined} dorsoAt={s.dorso_at} dorsoFin={s.dorso_fin} ratio={s.ratio} />;
	if (s.tipo === 'grafico' && /004[ab]?$/.test(s.grafico!)) return <ZoomLento><Grafico004 nombre={s.grafico!} lang={lang} raiz={RAIZ.v} /></ZoomLento>;
	if (s.tipo === 'grafico') return <ZoomLento><Grafico nombre={s.grafico!} lang={lang} raiz={RAIZ.v} /></ZoomLento>;
	if (s.tipo === 'fondo-cartas') return <FondoCartas />;
	if (s.tipo === 'carta') return <EscenaCarta lang={lang} cartas={s.cartas!.map((c) => `${RAIZ.v}/${c}`)} precio={s.precio} precioIzq={s.precio_izq} etiqueta={s.etiqueta} brillo={s.brillo} precioAt={s.precio_at} />;
	if (s.tipo === 'record') return <EscenaRecord lang={lang} carta={`${RAIZ.v}/${s.carta}`} ventas={s.ventas} marcas={s.marcas} alto={s.alto} />;
	return null;
};

const RAIZ = {v: '', ranking: ''};

// Zoom muy lento para que los gráficos no se queden quietos
const ZoomLento: React.FC<{children: React.ReactNode}> = ({children}) => {
	const f = useCurrentFrame();
	const {durationInFrames} = useVideoConfig();
	const k = interpolate(f, [0, durationInFrames], [1, 1.07], {extrapolateRight: 'clamp'});
	return <AbsoluteFill style={{transform: `scale(${k})`}}>{children}</AbsoluteFill>;
};

// Una escena del vídeo largo, solo imagen (sin voz ni música): la usan los Shorts en formato banda.
export const EscenaVisual: React.FC<{plan: Plan; lang: Lang; id: string}> = ({plan, lang, id}) => {
	const {fps} = useVideoConfig();
	RAIZ.v = plan.raiz;
	RAIZ.ranking = plan.ranking ?? '';
	TEMA_ACTUAL.v = plan.tema ?? 'planta';
	const e = plan.escenas.find((x) => x.id === id)!;
	const dur = duracionEscena(e, lang, plan);
	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<FiltrosCrayon />
			{repartirShots(e.shots, dur, fps).map(({shot, from: f0, dur: d0}, i) => (
				<Sequence key={i} from={f0} durationInFrames={d0}>
					<RenderShot s={shot} lang={lang} />
				</Sequence>
			))}
			{e.rotulo ? <Rotulo tipo={e.rotulo.tipo} lineas={e.rotulo[lang]} inicio={segAFrames(e.rotulo.at, e.rotulo.relativo, dur, fps)} lado={e.rotulo.lado} /> : null}
		</AbsoluteFill>
	);
};

export const VideoCronica: React.FC<{plan: Plan; lang: Lang}> = ({plan, lang}) => {
	const {fps} = useVideoConfig();
	RAIZ.v = plan.raiz;
	RAIZ.ranking = plan.ranking ?? '';
	TEMA_ACTUAL.v = plan.tema ?? 'planta';
	const total = duracionTotal(plan, lang);
	let cursor = 0;
	const tramos = plan.escenas.map((e) => {
		const d = duracionEscena(e, lang, plan);
		const t = {e, from: cursor, dur: d};
		cursor += d;
		return t;
	});

	// Música épica: un tramo por cada grupo de escenas seguidas marcadas como 'epica'.
	const epicas: {from: number; dur: number}[] = [];
	tramos.forEach((t) => {
		const ult = epicas[epicas.length - 1];
		if (t.e.musica === 'epica') {
			if (ult && ult.from + ult.dur === t.from) ult.dur += t.dur;
			else epicas.push({from: t.from, dur: t.dur});
		}
	});
	// La ambiental baja con un fundido que se solapa con la entrada de la épica (sin huecos de silencio, lección de #003)
	const silencioAmbiental = (f: number) => Math.max(0, ...epicas.map((x) => interpolate(f, [x.from - 10, x.from + 10, x.from + x.dur, x.from + x.dur + 20], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})));

	return (
		<AbsoluteFill style={{backgroundColor: '#000'}}>
			<FuentesCrayon />
			<FiltrosCrayon />
			{tramos.map(({e, from, dur}) => (
				<Sequence key={e.id} from={from} durationInFrames={dur} name={`Escena ${e.id}`}>
					{repartirShots(e.shots, dur, fps).map(({shot, from: f0, dur: d0}, i) => (
						<Sequence key={i} from={f0} durationInFrames={d0}>
							<RenderShot s={shot} lang={lang} />
						</Sequence>
					))}
					{e.rotulo ? <Rotulo tipo={e.rotulo.tipo} lineas={e.rotulo[lang]} inicio={segAFrames(e.rotulo.at, e.rotulo.relativo, dur, fps)} lado={e.rotulo.lado} /> : null}
					<Audio src={staticFile(`${plan.raiz}/${e.voz[lang].src}`)} volume={VOL.voz} />
					{(e.sfx ?? []).map((x, i) => (
						<Sequence key={`sfx${i}`} from={segAFrames(x.at, x.relativo, dur, fps)}>
							<Audio src={staticFile(`${plan.raiz}/${x.src}`)} volume={x.vol * 0.55} />
						</Sequence>
					))}
				</Sequence>
			))}

			{/* Música ambiental en bucle; se apaga cuando suena la épica */}
			<Audio
				src={staticFile(`${plan.raiz}/musica/ambiental-larga.mp3`)}
				volume={(f) => VOL.ambiental * (1 - silencioAmbiental(f)) * interpolate(f, [total - 90, total], [1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
			/>
			{epicas.map((x, i) => (
				<Sequence key={`epica${i}`} from={Math.max(0, x.from - 10)} durationInFrames={x.dur + 25}>
					<Audio
						src={staticFile(`${plan.raiz}/musica/epica.mp3`)}
						startFrom={i === 0 || x.dur > 36 * fps ? 0 : 20 * fps} // epica.mp3 dura ~58 s audibles: los tramos largos empiezan desde 0 (lección #002)
						volume={(f) => VOL.epica * interpolate(f, [0, 15, x.dur + 5, x.dur + 25], [0, 1, 1, 0], {extrapolateLeft: 'clamp', extrapolateRight: 'clamp'})}
					/>
				</Sequence>
			))}
		</AbsoluteFill>
	);
};

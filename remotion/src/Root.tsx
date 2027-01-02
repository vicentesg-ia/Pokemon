import React from 'react';
import {Composition} from 'remotion';
import {VideoCronica, Plan, duracionTotal} from './Video';
import plan001 from './data/001-bulbasaur.json';
import plan002 from './data/002-ivysaur.json';
import plan003 from './data/003-venusaur.json';
import plan004 from './data/004-charmander.json';
import plan005 from './data/005-charmeleon.json';
import plan006 from './data/006-charizard.json';
import {ShortVertical, ShortData, duracionShort} from './Short';
import short0031 from './data/short-003-1.json';
import {ShortBanda, ShortBandaData, duracionShortBanda} from './ShortBanda';
import short0041 from './data/short-004-1.json';
import short0042 from './data/short-004-2.json';
import short0011 from './data/short-001-1.json';
import short0021 from './data/short-002-1.json';
import short0051 from './data/short-005-1.json';
import short0052 from './data/short-005-2.json';

// Un vídeo = dos composiciones (ES y EN) con las mismas imágenes y distinta voz/rótulos.
const videos: Record<string, Plan> = {'001': plan001 as unknown as Plan, '002': plan002 as unknown as Plan, '003': plan003 as unknown as Plan, '004': plan004 as unknown as Plan, '005': plan005 as unknown as Plan, '006': plan006 as unknown as Plan};

export const RemotionRoot: React.FC = () => (
	<>
		{Object.entries(videos).flatMap(([num, plan]) =>
			(['es', 'en'] as const).map((lang) => (
				<Composition
					key={`${num}-${lang}`}
					id={`V${num}-${lang.toUpperCase()}`}
					component={VideoCronica}
					durationInFrames={duracionTotal(plan, lang)}
					fps={plan.fps}
					width={1920}
					height={1080}
					defaultProps={{plan, lang}}
				/>
			)),
		)}
		{/* Shorts verticales (1080×1920), hechos con escenas de los vídeos largos */}
		{([['003-1', short0031]] as [string, unknown][]).flatMap(([n, d]) =>
			(['es', 'en'] as const).map((lang) => (
				<Composition key={`S${n}-${lang}`} id={`S${n}-${lang.toUpperCase()}`} component={ShortVertical} durationInFrames={duracionShort(d as ShortData, lang)} fps={30} width={1080} height={1920} defaultProps={{data: d as ShortData, lang}} />
			)),
		)}
		{/* Shorts en formato banda (desde #004): escenas del vídeo largo + gancho + pregunta final */}
		{([['001-1', short0011, plan001], ['002-1', short0021, plan002], ['004-1', short0041, plan004], ['004-2', short0042, plan004], ['005-1', short0051, plan005], ['005-2', short0052, plan005]] as [string, unknown, unknown][]).flatMap(([n, d, p]) =>
			(['es', 'en'] as const).map((lang) => (
				<Composition key={`S${n}-${lang}`} id={`S${n}-${lang.toUpperCase()}`} component={ShortBanda} durationInFrames={duracionShortBanda(d as ShortBandaData, lang)} fps={30} width={1080} height={1920} defaultProps={{data: d as ShortBandaData, plan: p as Plan, lang}} />
			)),
		)}
	</>
);

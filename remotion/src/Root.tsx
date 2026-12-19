import React from 'react';
import {Composition} from 'remotion';
import {VideoCronica, Plan, duracionTotal} from './Video';
import plan001 from './data/001-bulbasaur.json';
import plan002 from './data/002-ivysaur.json';
import plan003 from './data/003-venusaur.json';
import plan004 from './data/004-charmander.json';
import {ShortVertical, ShortData, duracionShort} from './Short';
import short0031 from './data/short-003-1.json';

// Un vídeo = dos composiciones (ES y EN) con las mismas imágenes y distinta voz/rótulos.
const videos: Record<string, Plan> = {'001': plan001 as unknown as Plan, '002': plan002 as unknown as Plan, '003': plan003 as unknown as Plan, '004': plan004 as unknown as Plan};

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
	</>
);

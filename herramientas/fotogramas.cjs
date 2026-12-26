// Fotogramas de TODOS los planos de un vídeo (medio y final de cada plano).
// Otros momentos del plano: FR=0.2,0.35 node herramientas/fotogramas.cjs …
// Uso: node herramientas/fotogramas.cjs <video> <ES|EN> <bundle> <salida> [escena,escena…]
const path = require('path');
const R = path.join(__dirname, '..', 'remotion');
const {openBrowser, renderStill, selectComposition} = require(require.resolve('@remotion/renderer', {paths: [R]}));
const fs = require('fs');
const [video, LANG, bundle, out, solo] = process.argv.slice(2);
const lang = LANG.toLowerCase();
const plan = JSON.parse(fs.readFileSync(path.join(R, 'src/data', video + '.json')));
const dur = (e) => e.voz[lang].dur;
(async () => {
	const id = `V${video.slice(0, 3)}-${LANG}`;
	fs.mkdirSync(out, {recursive: true});
	const nav = '/opt/pw-browsers/chromium';
	const opt = {browserExecutable: fs.existsSync(nav) ? nav : undefined, chromeMode: 'chrome-for-testing'};
	const b = await openBrowser('chrome', opt);
	const composition = await selectComposition({serveUrl: bundle, id, puppeteerInstance: b, ...opt});
	const tareas = []; let t0 = 0;
	for (const e of plan.escenas) {
		const n = Math.round((dur(e) + plan.padding) * plan.fps);
		const ini = e.shots.map((s, i) => s.ini ? Math.round(s.ini[lang] * plan.fps) : Math.round(i * n / e.shots.length));
		if (!solo || solo.split(',').includes(e.id)) ini.forEach((a, i) => {
			const f = (ini[i + 1] ?? n) - 1;
			if (process.env.FR) process.env.FR.split(',').forEach((x, j) => tareas.push([`${e.id}-${i}${'cdefgh'[j]}`, t0 + Math.round(a + (f - a) * x)]));
			else tareas.push([`${e.id}-${i}a`, t0 + Math.round(a + (f - a) * 0.5)], [`${e.id}-${i}b`, t0 + f - 1]);
		});
		t0 += n;
	}
	let k = 0;
	await Promise.all([0, 1, 2, 3].map(async () => {
		while (k < tareas.length) {
			const [nom, frame] = tareas[k++];
			const una = () => renderStill({composition, serveUrl: bundle, frame: Math.min(frame, composition.durationInFrames - 1), output: path.join(out, nom + '.jpg'), imageFormat: 'jpeg', scale: 0.34, puppeteerInstance: b, ...opt});
			await una().catch(una); // a veces la primera carga se cuelga
		}
	}));
	await b.close({silent: true}); console.log(tareas.length, 'fotogramas');
})().catch((e) => { console.error(e); process.exit(1); });

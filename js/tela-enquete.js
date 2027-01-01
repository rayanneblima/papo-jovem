class Tela extends Papo {
	estado() {
		return { v0: -1, v1: -1, ...Papo.ler('votos', {}) };
	}
	valores(s, up, sal) {
		const votar = (e, j) => {
			const v = { v0: s.v0, v1: s.v1, ['v' + e]: j };
			Papo.guardar('votos', v);
			up(v);
		};
		const E = [
			[45, 30, 15, 10],
			[63, 37],
		];
		E.forEach((l, e) => {
			const m = s['v' + e],
				tot = l.reduce((a, x) => a + x, 0) + (m >= 0 ? 1 : 0);
			l.forEach((x, j) => {
				const p = Math.round(((x + (m === j ? 1 : 0)) / tot) * 100);
				sal['e' + e + j] = {
					on: m === j ? 'true' : 'false',
					t: m < 0 ? '' : p + '%' + (m === j ? ', seu voto' : ''),
					st: '--p:' + (m < 0 ? 0 : p / 100),
					go: () => votar(e, j),
				};
			});
			sal['et' + e] = m < 0 ? 'Toque pra votar' : tot + ' votos';
			sal['ev' + e] = m >= 0;
			sal['ez' + e] = () => votar(e, -1);
		});
		return {};
	}
}

new Tela().iniciar();

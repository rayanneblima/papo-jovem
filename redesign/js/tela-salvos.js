class Tela extends Papo {
	estado() {
		return { z: 0 };
	}
	valores(s, up, sal) {
		const nS = Object.values(s.salvos).filter(Boolean).length;
		for (let i = 0; i < 6; i++) sal['t' + i] = !!s.salvos[i];
		return {
			sn:
				nS === 0 ? '' : nS === 1 ? '1 post, guardado só neste aparelho.' : nS + ' posts, guardados só neste aparelho.',
			tem: nS > 0,
			vaz: nS === 0,
		};
	}
}

new Tela().iniciar();

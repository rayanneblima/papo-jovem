class Tela extends Papo {
	estado() {
		return { ab: 0, f: 0 };
	}
	valores(s, up, sal) {
		for (let i = 0; i < 9; i++) {
			const on = s.ab === i;
			sal['a' + i + 'e'] = on ? 'true' : 'false';
			sal['a' + i + 'c'] = on ? 'ab2 on' : 'ab2';
			sal['a' + i + 't'] = () => up({ ab: on ? -1 : i });
		}
		const QK = [1, 1, 2, 2, 3, 3, 4, 4, 4];
		QK.forEach((k, i) => {
			sal['m' + i] = !s.f || s.f === k;
		});
		for (let i = 0; i < 5; i++)
			sal['f' + i] = { on: s.f === i ? 'true' : 'false', go: () => up({ f: i, ab: i ? QK.indexOf(i) : 0 }) };
		return {};
	}
}

new Tela().iniciar();

class Tela extends Papo {
	estado() {
		return { ab: 0 };
	}
	valores(s, up, sal) {
		for (let i = 0; i < 3; i++) {
			const on = s.ab === i;
			sal['a' + i + 'e'] = on ? 'true' : 'false';
			sal['a' + i + 'c'] = on ? 'ab2 on' : 'ab2';
			sal['a' + i + 't'] = () => up({ ab: on ? -1 : i });
		}
		return {};
	}
}

new Tela().iniciar();

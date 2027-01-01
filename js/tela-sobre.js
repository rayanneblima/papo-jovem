class Tela extends Papo {
	estado() {
		return { x: 50 };
	}
	valores(s, up, sal) {
		return { cx: '--x:' + s.x + '%', cv: s.x, cm: (e) => up({ x: +e.target.value }) };
	}
}

new Tela().iniciar();

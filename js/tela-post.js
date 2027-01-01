class Tela extends Papo {
	estado() {
		return { c: 0, g: false, aj: '' };
	}
	valores(s, up, sal) {
		for (let i = 0; i < 3; i++) sal['c' + i] = s.c === i ? 'true' : 'false';
		return {
			gOn: s.g ? 'true' : 'false',
			gL: s.g ? 'Letra normal' : 'Letra maior',
			gT: () => up({ g: !s.g }),
			gc: s.g ? 'corpo gr2' : 'corpo',
			aS: s.aj === 's' ? 'true' : 'false',
			aN: s.aj === 'n' ? 'true' : 'false',
			tS: () => up({ aj: s.aj === 's' ? '' : 's' }),
			tN: () => up({ aj: s.aj === 'n' ? '' : 'n' }),
			aT: s.aj === 's' ? 'Que bom.' : s.aj === 'n' ? 'Conta pra gente na dúvida.' : '',
		};
	}

	montou() {
		try {
			this.io = new IntersectionObserver(
				(l) =>
					l.forEach((x) => {
						if (x.isIntersecting) {
							const c = +x.target.id.slice(1);
							if (c !== this.state.c) this.setState({ c: c });
						}
					}),
				{ rootMargin: '-12% 0px -62% 0px' },
			);
			this.t0 = setTimeout(() => document.querySelectorAll('.corpo h2[id]').forEach((h) => this.io.observe(h)), 400);
		} catch (e) {}
	}
}

new Tela().iniciar();

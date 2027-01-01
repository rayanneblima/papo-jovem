class Tela extends Papo {
	estado() {
		return { i: 0, r: -1, pts: 0, fim: false };
	}
	valores(s, up, sal) {
		const M = [
			[
				'HIV e AIDS são a mesma coisa.',
				0,
				'HIV é o vírus. AIDS é o estágio avançado, que o tratamento evita.',
				'#FF9A2E',
			],
			['Dá pra engravidar na primeira vez.', 1, 'Dá, sim. Se existe ovulação, existe chance.', '#62A2FF'],
			['Quem tem IST sempre percebe.', 0, 'Muita gente não sente nada. O teste é o jeito de saber.', '#FF5F50'],
			['Dá pra mudar de ideia no meio.', 1, 'Sempre. Consentimento vale para cada momento.', '#A98BFF'],
			['Camisinha no posto é de graça.', 1, 'É só pedir, sem precisar de consulta.', '#35D684'],
		];
		const resp = (v) => up({ r: v, pts: s.pts + (v === M[s.i][1] ? 1 : 0) });
		return {
			mbg: 'background:' + M[s.i][3],
			mp: s.fim ? 'Acabou' : 'Frase ' + (s.i + 1) + ' de 5',
			mj: !s.fim,
			mf: s.fim,
			mev: s.i % 2 ? 'eB' : 'eA',
			mq: M[s.i][0],
			mn: s.r < 0,
			mr: s.r >= 0,
			mt: (s.r === M[s.i][1] ? 'Acertou. ' : 'Quase. ') + (M[s.i][1] ? 'É verdade.' : 'É mito.'),
			me: M[s.i][2],
			m0: () => resp(0),
			m1: () => resp(1),
			mvt: s.i === 4 ? 'Ver resultado' : 'Próxima',
			mv: () => (s.i === 4 ? up({ fim: true }) : up({ i: s.i + 1, r: -1 })),
			mpt: s.pts,
			mft:
				s.pts > 3
					? 'Você manda bem. Conta pra alguém que ainda acredita nos mitos.'
					: 'Agora você sabe mais do que há cinco minutos.',
			mz: () => up({ i: 0, r: -1, pts: 0, fim: false }),
		};
	}
}

new Tela().iniciar();

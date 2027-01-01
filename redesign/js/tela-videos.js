class Tela extends Papo {
	estado() {
		return { i: 0, toca: false };
	}
	valores(s, up, sal) {
		const V = [
			['Prevenção às IST e ao HIV', 'Ministério da Saúde'],
			['Sexualidade na adolescência', 'Canal Saúde'],
			['Uso correto do preservativo', 'UNAIDS Brasil'],
			['O que são IST e como se prevenir', 'do projeto'],
			['Puberdade e desenvolvimento humano', 'do projeto'],
		];
		V.forEach((_, i) => {
			const on = i === s.i;
			sal['v' + i] = {
				on: on ? 'true' : 'false',
				st: on ? 'opacity:1' : 'opacity:0',
				go: () => up({ i: i, toca: false }),
			};
		});
		return {
			vt: V[s.i][0],
			va: s.toca ? 'Os links de 2018 eram só de exemplo, então aqui não toca nenhum vídeo.' : V[s.i][1],
			toca: () => up({ toca: !s.toca }),
			tocaT: s.toca ? 'Fechar' : 'Assistir',
		};
	}
}

new Tela().iniciar();

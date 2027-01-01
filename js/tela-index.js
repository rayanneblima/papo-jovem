class Tela extends Papo {
	estado() {
		return { n: 0, v: 0, ant: false, ...Papo.duvida.estado };
	}
	valores(s, up, sal) {
		const T = [
			[
				'Tudo começa na conversa.',
				'Vontade, limite e consentimento, antes, durante e depois.',
				'Ler sobre relações',
				'#FF5F50',
				'Relações',
				'assunto-relacoes.html',
			],
			[
				'Seu corpo, no seu tempo.',
				'O que muda, quando muda e por que ninguém muda igual.',
				'Ler sobre corpo',
				'#A98BFF',
				'Corpo',
				'assunto-corpo.html',
			],
			[
				'Se proteger é se cuidar.',
				'Os métodos, como cada um funciona e onde pegar de graça.',
				'Ver os métodos',
				'#62A2FF',
				'Contracepção',
				'assunto-contra.html',
			],
			[
				'Saber deixa mais leve.',
				'O teste é rápido, gratuito e sigiloso. E existe tratamento.',
				'Ler sobre IST',
				'#FF9A2E',
				'IST e HIV',
				'assunto-ist.html',
			],
			[
				'Aqui cabe a sua dúvida.',
				'Você escreve sem dizer quem é. Do jeito que sair.',
				'Ler as respostas',
				'#35D684',
				'Perguntas',
				'respostas.html',
			],
		];
		const P = [
			['img/foto-saude.webp', 0, 'Saúde sexual é mais do que não pegar nada', '10 jun', 6, 'post-saude.html'],
			['img/foto-ist.webp', 3, 'IST: como evitar e como tratar', '22 mai', 5, 'post-ist.html'],
			['img/foto-corpo.webp', 1, 'Seu corpo mudou. E agora?', '15 abr', 4, 'post-corpo.html'],
			['img/foto-pais.webp', 0, 'Como puxar esse assunto com seus pais', '3 abr', 3, 'post-pais.html'],
			['img/foto-contra.webp', 2, 'Tudo que o SUS te dá de graça', '28 mar', 4, 'post-contra.html'],
			['img/foto-duvida.webp', 4, 'Qual a diferença entre HIV e AIDS?', '20 mar', 2, 'post-duvida.html'],
		];
		const n = s.n,
			li = P.findIndex((p) => p[1] === n),
			mz = P.map((_, i) => i)
				.filter((i) => i !== li)
				.slice(0, 4);
		const post = (i, d) => {
			const p = P[i],
				c = {
					img: p[0],
					cat: T[p[1]][4],
					t: p[2],
					data: p[3],
					min: p[4],
					href: p[5],
					d: d + 'px',
					so: sal['so' + i],
					sl: sal['sl' + i],
					sf: sal['sf' + i],
					sv: sal['sv' + i],
				};
			for (let k = 0; k < 5; k++) c['k' + k] = k === p[1];
			return c;
		};
		for (let i = 0; i < 5; i++) {
			const on = i === n;
			sal['i' + i] = {
				on: on ? 'true' : 'false',
				st: on ? 'opacity:1;transform:none' : 'opacity:0;transform:translateY(80px)',
				fo: on ? 'opacity:1;transform:none' : 'opacity:0;transform:scale(.55) rotate(' + (i < n ? -70 : 70) + 'deg)',
				nv: on ? 'background:' + T[i][3] + ';color:#0E0E10' : 'background:#0E0E10;color:#FFFFFF',
				go: () => on || up({ n: i, v: s.v + 1 }),
			};
		}
		return {
			h: T[n][0],
			s: T[n][1],
			b: T[n][2],
			hr: T[n][5],
			bg: 'background:' + T[n][3],
			fc: 'color:' + T[n][3],
			ent: s.v % 2 ? 'eB' : 'eA',
			lead: [post(li, 0)],
			resto: mz.map((i, q) => post(i, 40 + q * 40)),
			nmc: s.ant ? 'ant' : 'mn',
			antOn: s.ant ? 'true' : 'false',
			antT: () => {
				document.querySelectorAll('.ltr').forEach((l) => {
					l.removeAttribute('data-w');
					l.style.width = '';
					l.style.fontVariationSettings = '';
				});
				up({ ant: !s.ant });
			},
			antL: s.ant ? 'Voltar pra marca nova' : 'Ver a marca de 2018',
			move: (e) => {
				const b = e.currentTarget,
					q = b.getBoundingClientRect();
				b.style.setProperty('--mx', (((e.clientX - q.left) / q.width) * 2 - 1).toFixed(3));
				b.style.setProperty('--my', (((e.clientY - q.top) / q.height) * 2 - 1).toFixed(3));
				if (s.ant || s.calmo || document.fonts.status !== 'loaded') return;
				b.querySelectorAll('.ltr').forEach((l) => {
					const r = l.getBoundingClientRect(),
						fs = parseFloat(getComputedStyle(l).fontSize);
					if (!l.dataset.w) {
						l.dataset.w = 1;
						l.style.width = (l.offsetWidth / fs).toFixed(3) + 'em';
						l.style.textAlign = 'center';
					}
					const d = Math.hypot(e.clientX - r.left - r.width / 2, e.clientY - r.top - r.height / 2),
						k = Math.max(0, 1 - d / (fs * 1.5));
					l.style.fontVariationSettings = "'wdth' 100,'wght' " + Math.round(820 - 560 * k);
				});
			},
			solta: (e) =>
				e.currentTarget.querySelectorAll('.ltr').forEach((l) => {
					l.style.fontVariationSettings = '';
					l.style.width = '';
					delete l.dataset.w;
				}),
			...Papo.duvida.valores(s, up),
		};
	}
}

new Tela().iniciar();

class Tela extends Papo {
	estado() {
		return { q: new URLSearchParams(location.search).get('q') || '' };
	}
	valores(s, up, sal) {
		const I = [
			['Saúde sexual é mais do que não pegar nada', 'Post, Relações', 'post-saude.html', '#FF5F50'],
			['IST: como evitar e como tratar', 'Post, IST e HIV', 'post-ist.html', '#FF9A2E'],
			['Seu corpo mudou. E agora?', 'Post, Corpo', 'post-corpo.html', '#A98BFF'],
			['Como puxar esse assunto com seus pais', 'Post, Relações', 'post-pais.html', '#FF5F50'],
			['Tudo que o SUS te dá de graça', 'Post, Contracepção', 'post-contra.html', '#62A2FF'],
			['Qual a diferença entre HIV e AIDS?', 'Post, Perguntas', 'post-duvida.html', '#35D684'],
			['Posso mudar de ideia no meio?', 'Resposta, Relações', 'respostas.html', '#FF5F50'],
			['Existe idade certa pra começar?', 'Resposta, Relações', 'respostas.html', '#FF5F50'],
			['É normal um lado crescer diferente do outro?', 'Resposta, Corpo', 'respostas.html', '#A98BFF'],
			['Meu corpo mudou antes dos meus amigos. Tem problema?', 'Resposta, Corpo', 'respostas.html', '#A98BFF'],
			['Dá pra engravidar na primeira vez?', 'Resposta, Contracepção', 'respostas.html', '#62A2FF'],
			['Pílula protege contra IST?', 'Resposta, Contracepção', 'respostas.html', '#62A2FF'],
			['Camisinha protege contra todas as IST?', 'Resposta, IST e HIV', 'respostas.html', '#FF9A2E'],
			['Dá pra ter IST sem sentir nada?', 'Resposta, IST e HIV', 'respostas.html', '#FF9A2E'],
			['Qual a diferença entre HIV e AIDS?', 'Resposta, IST e HIV', 'respostas.html', '#FF9A2E'],
			['Prevenção às IST e ao HIV', 'Vídeo', 'videos.html', '#FF9A2E'],
			['Sexualidade na adolescência', 'Vídeo', 'videos.html', '#A98BFF'],
			['Uso correto do preservativo', 'Vídeo', 'videos.html', '#62A2FF'],
			['O que são IST e como se prevenir', 'Aula', 'videos.html', '#FF5F50'],
			['Puberdade e desenvolvimento humano', 'Aula', 'videos.html', '#A98BFF'],
			['Ajuda agora', 'Telefones e onde ir', 'ajuda-agora.html', '#FF5F50'],
		];
		const no = (t) =>
				t
					.toLowerCase()
					.normalize('NFD')
					.replace(/[\u0300-\u036f]/g, ''),
			ql = no(s.q.trim());
		const cod = /^papo\s*(\d+)$/.exec(ql),
			dv = cod && window.PJ && PJ.buscar('perguntas', cod[1]);
		const rs = cod
			? dv
				? [
						{
							t: dv.perg,
							k: dv.resp || 'Ainda sem resposta. Volta aqui com o mesmo código.',
							h: 'respostas.html',
							c: '#CFF76A',
						},
					]
				: []
			: (ql ? I.filter((x) => no(x[0] + ' ' + x[1]).includes(ql)) : I.slice(0, 5)).map((x) => ({
					t: x[0],
					k: x[1],
					h: x[2],
					c: x[3],
				}));
		['camisinha', 'HIV', 'pais', 'engravidar'].forEach((w, i) => {
			sal['h' + i] = () => up({ q: w });
		});
		return {
			q: s.q,
			dq: (e) => up({ q: e.target.value }),
			qs: rs,
			q0: !rs.length,
			qn: !s.q.trim()
				? 'Mais procurados'
				: !rs.length
					? 'Nada com “' + s.q.trim() + '”'
					: rs.length + (rs.length === 1 ? ' resultado' : ' resultados'),
		};
	}
}

new Tela().iniciar();

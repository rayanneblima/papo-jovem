/*
 * Papo Jovem! (redesign): comportamento comum a todas as telas.
 *
 * O HTML já vem completo. Este arquivo só atualiza o que muda, a partir de marcações no HTML:
 *   <x-t b="nome">       texto que muda
 *   data-a='{"style":…}' atributos que mudam ({{ nome }} é trocado pelo valor)
 *   data-e='{"click":…}' eventos
 *   data-s="nome"        aparece só quando o valor é verdadeiro
 *   data-f="lista"       <template> repetido para cada item da lista
 *
 * Cada tela cria uma classe que estende Papo: estado() devolve o estado inicial e
 * valores(s, up, v) devolve o que o HTML usa.
 */
(function () {
	'use strict';
	var CHAVE = 'papojovem:redesign:';

	function ler(nome, padrao) {
		try {
			var v = localStorage.getItem(CHAVE + nome);
			return v ? JSON.parse(v) : padrao;
		} catch (e) {
			return padrao;
		}
	}
	function guardar(nome, valor) {
		try {
			localStorage.setItem(CHAVE + nome, JSON.stringify(valor));
		} catch (e) {
			/* navegador sem armazenamento */
		}
	}
	function pegar(ctx, caminho) {
		return caminho
			.trim()
			.split('.')
			.reduce(function (o, k) {
				return o == null ? o : o[k];
			}, ctx);
	}
	function trocar(texto, ctx) {
		return texto.replace(/\{\{(.+?)\}\}/g, function (_, c) {
			var v = pegar(ctx, c);
			return v == null ? '' : v;
		});
	}

	function Papo() {}
	Papo.ler = ler;
	Papo.guardar = guardar;
	Papo.prototype = {
		constructor: Papo,
		estado: function () {
			return {};
		},
		valores: function () {
			return {};
		},

		iniciar: function () {
			var eu = this;
			this.state = Object.assign(
				{ men: false, calmo: ler('calmo', false), salvos: ler('salvos', {}), toast: null },
				this.estado(),
			);
			this.pintar();
			window.addEventListener('pageshow', function () {
				document.documentElement.style.visibility = '';
			});
			document.addEventListener('keydown', function (e) {
				if (e.key === 'Escape' && eu.state.men) eu.setState({ men: false });
			});
			if (this.montou) this.montou();
			return this;
		},

		setState: function (novo) {
			var antes = this.state,
				eu = this;
			this.state = Object.assign({}, antes, novo);
			if (this.state.salvos !== antes.salvos) guardar('salvos', this.state.salvos);
			if (this.state.calmo !== antes.calmo) guardar('calmo', this.state.calmo);
			if (this.state.toast && this.state.toast !== antes.toast) {
				clearTimeout(this.relogio);
				this.relogio = setTimeout(function () {
					eu.setState({ toast: null });
				}, 6000);
			}
			this.pintar();
			if (this.state.men !== antes.men) {
				document.documentElement.style.overflow = this.state.men ? 'hidden' : '';
				var alvo = document.querySelector(this.state.men ? '.mn1 button' : '[aria-label="Abrir menu"]');
				if (alvo) alvo.focus();
			}
		},

		// Menu, sair rápido, animações, salvos e aviso: iguais em todas as telas.
		comum: function (s, up) {
			var v = {
				men: s.men,
				menu: function () {
					up({ men: !s.men });
				},
				// Esconde tudo na hora e troca a página pelo Google, para o botão Voltar não trazer esta tela.
				sair: function (e) {
					e.preventDefault();
					document.documentElement.style.visibility = 'hidden';
					location.replace('https://www.google.com.br/');
				},
				raiz: s.calmo ? 'r calmo' : 'r',
				calma: function () {
					up({ calmo: !s.calmo });
				},
				calmoOn: s.calmo ? 'true' : 'false',
				calmoT: s.calmo ? 'Ligar animações' : 'Desligar animações',
				toast: !!s.toast,
				toastT: s.toast ? (s.toast.on ? 'Salvo pra ler depois' : 'Tirado dos salvos') : '',
				toastD: function () {
					if (!s.toast) return;
					var volta = {};
					volta[s.toast.i] = !s.toast.on;
					up({ salvos: Object.assign({}, s.salvos, volta), toast: null });
				},
			};
			Papo.POSTS.forEach(function (titulo, i) {
				var on = !!s.salvos[i];
				v['so' + i] = on ? 'true' : 'false';
				v['sl' + i] = (on ? 'Tirar dos salvos: ' : 'Salvar pra ler depois: ') + titulo;
				v['sf' + i] = on ? 'fill:currentColor' : 'fill:none';
				v['sv' + i] = function () {
					var novo = {};
					novo[i] = !on;
					up({ salvos: Object.assign({}, s.salvos, novo), toast: { i: i, on: !on } });
				};
			});
			return v;
		},

		pintar: function () {
			var v = this.comum(this.state, this.setState.bind(this));
			this.aplicar(document.body, Object.assign(v, this.valores(this.state, this.setState.bind(this), v)));
		},

		aplicar: function (no, ctx) {
			var eu = this,
				f = no.firstElementChild;
			while (f) {
				var prox = f.nextElementSibling;
				if (f.localName === 'template' && f.dataset.f) prox = this.repetir(f, ctx);
				else if (f.localName !== 'script') {
					if (f.dataset.s !== undefined) {
						var mostra = !!pegar(ctx, f.dataset.s);
						if (mostra) f.removeAttribute('hidden');
						else f.setAttribute('hidden', '');
					}
					if (f.localName === 'x-t') {
						var t = pegar(ctx, f.getAttribute('b'));
						t = t == null ? '' : String(t);
						if (f.textContent !== t) f.textContent = t;
					}
					if (f.dataset.a) this.atributos(f, ctx);
					if (f.dataset.e) this.eventos(f, ctx);
					eu.aplicar(f, ctx);
				}
				f = prox;
			}
		},

		atributos: function (el, ctx) {
			var a = el._a || (el._a = JSON.parse(el.dataset.a)),
				u = el._u || (el._u = {});
			Object.keys(a).forEach(function (nome) {
				var valor = trocar(a[nome], ctx);
				if (nome === 'value') {
					if (el.value !== valor) el.value = valor;
					return;
				}
				if (u[nome] === valor) return;
				u[nome] = valor;
				if (el.getAttribute(nome) !== valor) el.setAttribute(nome, valor);
			});
		},

		eventos: function (el, ctx) {
			var novo = !el._e,
				mapa = novo ? JSON.parse(el.dataset.e) : el._m;
			el._m = mapa;
			el._e = {};
			Object.keys(mapa).forEach(function (tipo) {
				el._e[tipo] = pegar(ctx, mapa[tipo]);
				if (novo)
					el.addEventListener(tipo, function (ev) {
						if (el._e[tipo]) el._e[tipo](ev);
					});
			});
		},

		repetir: function (modelo, ctx) {
			var lista = pegar(ctx, modelo.dataset.f) || [],
				nome = modelo.dataset.como,
				el = modelo.nextElementSibling;
			for (var i = 0; i < lista.length; i++) {
				if (!el || el.dataset.i === undefined) {
					var novo = modelo.content.firstElementChild.cloneNode(true);
					novo.dataset.i = '';
					modelo.parentNode.insertBefore(novo, el);
					el = novo;
				}
				var c = Object.assign({}, ctx);
				c[nome] = lista[i];
				if (el.dataset.a) this.atributos(el, c);
				if (el.dataset.e) this.eventos(el, c);
				this.aplicar(el, c);
				el = el.nextElementSibling;
			}
			while (el && el.dataset.i !== undefined) {
				var fim = el.nextElementSibling;
				el.remove();
				el = fim;
			}
			return el;
		},
	};

	// O botão de dúvida aparece na home e em mandar-duvida.html. A dúvida vai para a mesma
	// coleção do site original, então a Área Administrativa antiga consegue responder.
	Papo.duvida = {
		estado: { txt: '', erro: '', foi: false, rasga: false, cod: '' },
		valores: function (s, up) {
			var pessoal = /@|\d{4,}/.test(s.txt),
				base = window.PJ;
			return {
				txt: s.txt,
				conta: s.txt.length + ' de 240',
				digita: function (e) {
					up({ txt: e.target.value, erro: '' });
				},
				avc: s.erro ? 'erro' : '',
				aviso: s.erro || (pessoal ? 'Parece que tem um contato aí. Melhor tirar.' : ''),
				manda: function () {
					if (!s.txt.trim()) return up({ erro: 'Escreve a dúvida antes de mandar.' });
					if (pessoal) return up({ erro: 'Tira o contato antes de mandar.' });
					var nova = base && base.inserir('perguntas', { perg: s.txt.trim(), resp: '' });
					if (!nova) return up({ erro: 'Não deu pra guardar neste navegador. Tenta em outro.' });
					up({ foi: true, erro: '', cod: nova.id });
				},
				aberto: !s.foi,
				foi: s.foi,
				cod: s.cod,
				desfaz: function () {
					base.excluir('perguntas', s.cod);
					up({ foi: false, rasga: false });
				},
				outra: function () {
					up({ foi: false, txt: '', rasga: false });
				},
				rc: s.rasga ? 'tk foi' : 'tk',
				rt: s.rasga ? 'Código copiado' : 'Destacar e copiar',
				rasga: function () {
					if (navigator.clipboard) navigator.clipboard.writeText('PAPO ' + s.cod).catch(function () {});
					up({ rasga: true });
				},
			};
		},
	};

	window.Papo = Papo;
})();

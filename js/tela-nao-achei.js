class Tela extends Papo {
	estado() {
		return {};
	}
	valores(s, up, sal) {
		return {
			sac: () => {
				if (!this.b) return;
				this.b.forEach((o, i) => {
					o.vy = -13 - (i % 4) * 3;
					o.vx = (i % 2 ? 1 : -1) * (3 + (i % 5));
				});
				this.q = 0;
				if (window.matchMedia('(prefers-reduced-motion:reduce)').matches || s.calmo) {
					for (let i = 0; i < 700; i++) this.passo();
					this.pinta();
				} else this.roda();
			},
		};
	}

	montou() {
		this.t0 = setTimeout(() => this.solta(), 250);
	}
	solta() {
		const S = document.querySelector('.queda');
		if (!S) return;
		const W = S.clientWidth,
			H = S.clientHeight,
			E = [...S.querySelectorAll('.cai')],
			f = W < 600 ? 0.62 : 1;
		this.b = E.map((e, i) => {
			const r = (+e.dataset.z * f) / 2;
			return {
				e,
				r,
				f,
				x: r + (W - 2 * r) * ((i * 0.37 + 0.08) % 1),
				y: -r - i * 70,
				vx: ((i % 3) - 1) * 1.5,
				vy: 0,
				a: i * 40,
			};
		});
		this.W = W;
		this.H = H;
		const parado = window.matchMedia('(prefers-reduced-motion:reduce)').matches || this.state.calmo;
		if (parado) {
			for (let i = 0; i < 700; i++) this.passo();
			this.pinta();
			return;
		}
		this.q = 0;
		this.roda();
	}
	passo() {
		const b = this.b;
		b.forEach((o) => {
			o.vy += 0.55;
			o.x += o.vx;
			o.y += o.vy;
			o.vx *= 0.985;
			o.a += o.vx * 1.6;
			if (o.x < o.r) {
				o.x = o.r;
				o.vx *= -0.5;
			}
			if (o.x > this.W - o.r) {
				o.x = this.W - o.r;
				o.vx *= -0.5;
			}
			if (o.y > this.H - o.r) {
				o.y = this.H - o.r;
				o.vy *= -0.38;
				o.vx *= 0.9;
			}
		});
		for (let n = 0; n < 3; n++)
			for (let i = 0; i < b.length; i++)
				for (let j = i + 1; j < b.length; j++) {
					const p = b[i],
						q = b[j],
						dx = q.x - p.x,
						dy = q.y - p.y,
						d = Math.hypot(dx, dy) || 1,
						m = (p.r + q.r) * 0.9;
					if (d < m) {
						const s = (m - d) / 2,
							nx = dx / d,
							ny = dy / d;
						p.x -= nx * s;
						p.y -= ny * s;
						q.x += nx * s;
						q.y += ny * s;
						const v = (q.vx - p.vx) * nx + (q.vy - p.vy) * ny;
						if (v < 0) {
							p.vx += v * nx * 0.6;
							p.vy += v * ny * 0.6;
							q.vx -= v * nx * 0.6;
							q.vy -= v * ny * 0.6;
						}
					}
				}
	}
	pinta() {
		this.b.forEach((o) => {
			const c = +o.e.dataset.z / 2;
			o.e.style.transform =
				'translate(' +
				(o.x - c).toFixed(1) +
				'px,' +
				(o.y - c).toFixed(1) +
				'px) rotate(' +
				o.a.toFixed(1) +
				'deg) scale(' +
				o.f +
				')';
		});
	}
	roda() {
		cancelAnimationFrame(this.af);
		const g = () => {
			this.passo();
			this.pinta();
			if (++this.q < 520) this.af = requestAnimationFrame(g);
		};
		this.af = requestAnimationFrame(g);
	}
}

new Tela().iniciar();

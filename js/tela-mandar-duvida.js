class Tela extends Papo {
	estado() {
		return { ...Papo.duvida.estado };
	}
	valores(s, up, sal) {
		return { ...Papo.duvida.valores(s, up) };
	}
}

new Tela().iniciar();

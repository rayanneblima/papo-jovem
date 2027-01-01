# Papo Jovem!

- **Raiz:** redesign conceitual de 2027.
- **`v1/`:** o site original de 2018, sem alterações.

O redesign é feito em HTML, CSS e JavaScript puros. Não precisa instalar nada.

## Como abrir

Na raiz do repositório: `python3 -m http.server`. O redesign abre em `http://localhost:8000/` e o site antigo em `http://localhost:8000/v1/`.

## Como está organizado

- `*.html`: uma página por tela, com o conteúdo completo no HTML.
- `css/site.css`: todo o visual. As quebras são em 1180, 1080, 960, 820 e 599 px.
- `js/papo.js`: menu, sair rápido, salvos, formulário de dúvida e animações. O topo do arquivo explica as marcações `data-*`.
- `js/tela-*.js`: o que é só daquela tela.
- `img/` e `fonts/`: imagens e fontes (Archivo e Caladea, licença SIL OFL).
- `404.html`: cópia de `nao-achei.html` que também leva os endereços antigos para `v1/`. O `<base>` precisa mudar se o site trocar de endereço.

## Ligação com o site original

- A dúvida usa `v1/js/dados.js`, a mesma coleção de perguntas do site antigo. Dá para responder na Área Administrativa antiga e achar a resposta na busca pelo código.
- Os PDFs da biblioteca vêm de `v1/artigos/`.
- Tudo fica no `localStorage`, só naquele navegador. Para receber dúvidas de verdade, é preciso um servidor.

## Antes de divulgar

- Revisar os textos de saúde e os telefones com um profissional.
- Resolver os direitos das fotos `foto-contra`, `foto-ist`, `recorte-contra` e `recorte-ist`, que vieram do site antigo.
- Trocar os vídeos, que eram só exemplos.

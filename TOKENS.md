# Tokens do site da GCFA (desde a v74)

Arquivo: `assets/tokens.css`, carregado antes do `labels.css` em todas as páginas.
Regra: todo CSS novo usa só estas variáveis. Valor fora da lista só entra virando token aqui primeiro.

- **Cores:** preto, branco, off-white #F6F4EF, verde #DCEBE5 (fundo de seção), verde-tinta #1F9A6A (risografia, detalhe e foco), texto #000, texto de apoio #4a4a48, rótulo preto 45%, fio preto 12%.
- **Tipografia:** Helvetica Neue/Arial em tudo; IBM Plex Mono só nas etiquetas e na nota da conta. Exceção aprovada pelo Gabriel em 22/12 (v116): o título da seção "Onde pesa" em IBM Plex Mono 500, tracking -.06em; os títulos dos itens seguem na Helvetica em negrito. Tamanhos 12, 14, 16, 18, 22 (títulos dos passos, em negrito), 24, 32 e o display (40 a 96). Pesos 400, 500 e, só nos títulos dos passos, 700.
- **Espaço:** 8, 16, 32, 64, 128 (no celular, 48 e 96 nos dois maiores).
- **Raios:** etiqueta 2, cartão 8, pílula 999.

## Usados desde a v77
- Seção "Onde pesa", dúvidas e pilha de notas usam só tokens (exceto o papel das notas, --papel, que é da nota).

## Regras de layout (v93)
- **Seções justas ao conteúdo**, como embalagem de remédio: respiro vertical --s4; etiqueta → título --s2; título → conteúdo --s3. Pode quebrar a regra quando o respiro destacar a informação.
- **Títulos de seção** em Helvetica Bold, entrelinha justa, espaçamento entre letras levemente negativo. Textos de apoio em peso normal.
- **Componente rótulo** (`.rotulo`): caixa com contorno preto 1.5px, fundo branco, mono 11px em caixa alta, rótulo em negrito seguido de dois-pontos. Uso: rótulo de dado ou de estado (ex.: "Status: em preparação").
- **Menu (v113):** cor base `--c-menu-base` #FFFFFF, com `mix-blend-mode: difference`: o menu aparece preto sobre o branco e branco sobre o preto. O verde da marca foi testado na v109 e saiu na v113, por escolha dele.
- **Ritmo vertical (v114):** `--s-ritmo` = clamp(24px, 5svh, 48px). Distância padrão da divisão de uma seção até a etiqueta e do fim do conteúdo até a próxima divisão, em todas as seções. Etiqueta → título: `--s2`. Título → conteúdo: `--s2`. A placa verde usa o dobro do ritmo. Regra dele: o mesmo padrão no site todo.

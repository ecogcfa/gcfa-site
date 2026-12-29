# Regras de trabalho do site da GCFA

Toda versão do site passa por esta lista antes de ser entregue.

0. **Ser encontrado (regra principal):** o site existe para ser achado pelos "escavadores", tanto quem busca o serviço no Google quanto as IAs que pesquisam. As avaliações futuras do site se pautam nisto. Toda versão confere:
   - HTML semântico e um só h1 por página.
   - Title e meta description próprios em cada página.
   - JSON-LD schema.org: LegalService/Attorney (nome GCFA, OAB, endereço no Rio de Janeiro e areaServed Brasil, knowsAbout com direito tributário da saúde); FAQPage onde houver dúvidas; Article em cada artigo publicado.
   - robots.txt liberando buscadores e robôs de IA (Googlebot, Bingbot, Google-Extended, GPTBot, ClaudeBot, PerplexityBot e afins).
   - sitemap.xml com todas as páginas e llms.txt com o resumo do escritório e dos serviços.
   - Texto sempre em HTML, nunca dentro de imagem, e alt descritivo em toda foto.
   - Open Graph e canonical em cada página.
   - Imagens comprimidas, em tamanhos para celular e computador, e carregamento rápido no celular.

1. **Tipografia:** Helvetica Neue em todo o texto, com Arial como reserva. IBM Plex Mono só nas etiquetas do início de cada seção, por decisão do Gabriel em 21/12. Nada de serifa ou outra fonte decorativa. Exceção aprovada pelo Gabriel em 22/12 (v116): IBM Plex Mono só no título da seção "Onde pesa"; os títulos dos itens continuam na Helvetica.
2. **Cor:** base branca e preto só como detalhe, também no celular em modo escuro.
3. **Leitor:** dono de clínica no celular, entre um paciente e outro. Cada tela é testada no iPhone antes de chegar ao Gabriel.
4. **Menos é mais:** uma ideia por bloco, e título e subtítulo com no máximo duas linhas cada no celular.
5. **Imagem:** fotos coloridas e vibrantes, nunca P&B; nenhuma entra sem aprovação do Gabriel; nada torto ou genérico, de preferência com gente.
6. **Um caminho só:** quem entra vai para o diagnóstico e dali para o contato. Nada compete com isso.
7. **Mudança cirúrgica:** muda só o que foi pedido; o que mais parecer necessário vai como sugestão, não como fato.
8. **Versão e publicação:** toda mudança é uma prévia numerada, e nada sobe sem o "publica" do Gabriel.
9. **Conferência antes de entregar:** cada versão é comparada com esta lista, e o que não passou é dito.
10. **OAB:** Provimento 205 como piso, sem preço, gratuidade, "especialista" ou promessa.
11. **Onde atende:** "Sediados no Rio de Janeiro. Atendimento no Brasil todo." (decisão do Gabriel em 21/12). Nenhum texto, título, descrição ou dado estruturado sugere atendimento só no Rio.
12. **Design suíço, sempre:** regra do Gabriel em 25/12/2026, nas palavras dele: "tem que ser swiss design duet, meu caro" / "never forget". Toda versão confere: grade clara e alinhamentos firmes; assimetria em vez de centralizar; Helvetica e hierarquia feita pela tipografia (tamanho e peso), não por enfeite; muito branco; nada de ornamento, sombra, textura ou efeito que não informe. As exceções que ele já aprovou (siglas e números em Bodoni; o cursor asterisco que gira, porque, nas palavras dele em 25/12, "eu gosto do cursor que gira") ficam, e qualquer nova exceção precisa do sim dele.

13. **Links com seta à direita:** regra do Gabriel em 27/12/2026, nas palavras dele: "Deixar isso como regra". Todo link no estilo texto, seta e sublinhado (classe `seta`) fica alinhado à direita no bloco a que pertence, em todas as páginas. Ao lado de um botão, ele vai para a ponta direita da mesma linha; no meio de um parágrafo, desce para uma linha própria, à direita.

14. **Numeração só em um lugar:** regra do Gabriel em 28/12/2026, nas palavras dele: "isso só vai acontecer uma vez em todo o site". A sequência 1, 2, 3 existe apenas em "Como começa", na página do diagnóstico, onde os passos têm ordem. Nenhuma outra seção usa número de ordem, contador ("1 de 3") ou 01, 02, 03. Números que são dado (3,65%, 5 anos) continuam.

15. **Explorar e Marcar uma conversa, a nossa marca:** decisão do Gabriel em 28/12/2026, nas palavras dele: "nossa marca nesses dois queridos". Os dois botões da capa ficam lado a lado, alinhados à esquerda, com 8px entre eles (variável `--par`), no celular e no computador. A regra vale só para esses dois.

16. **A imagem fala do título, nunca o título da imagem:** regra do Gabriel em 28/12/2026, nas palavras dele: "a imagem que tem que falar do título". Todo título precisa fazer sentido sozinho, sem a foto; a foto entra para ilustrá-lo.

17. **Sem fio em botão:** regra do Gabriel em 29/12/2026, nas palavras dele: "fino nao, pelo amor de deus, não faz fino nem grosso" / "eu odeio coisa fina". Botão não ganha contorno, nem fino nem grosso, em nenhum estado; a leitura vem da cor do fundo e do texto.

18. **Espaço entre seções:** pedido do Gabriel em 29/12/2026: "o espaçamento entre as sessões... seria de 3 dedos" / "esse é o espaçamento padrão entre as seções do nosso site". Token --entre-secoes (v257: clamp(80px,13vw,200px), depois de ele achar a v256 "um dedo a mais" e pedir "talvez sejam 2.2 dedos", e depois "2.5"), do fim do conteúdo de uma seção até a etiqueta da seguinte; o fio cinza fica 16px acima da etiqueta.

19. **Espaço dentro das seções:** pedido do Gabriel em 29/12/2026: "criar um padrão e fazer um negócio assim editorial... eles têm que ficar próximos". Três passos: --e-1 8px (etiqueta até título), --e-2 16px (título até texto, peças do mesmo bloco), --e-3 24 a 32px (cabeçalho até conteúdo, texto até botões). Nada fora dessa escala dentro de uma seção. A frase abaixo da etiqueta usa o estilo do título das seções (500, 22 a 30px), também no celular.

20. **Tipografia dos textos:** referência que o Gabriel mandou em 29/12/2026 ("minha sugestão de escolha de fontes para textos"). Só Helvetica Neue, em quatro estilos: etiqueta 500 13 a 15px em cinza #5c5c57 (v263: "estão muito fininhas"); título 500 24 a 34px, entrelinha 1,06, -0,035em; destaque 500 18 a 22px, 1,34, -0,03em; texto 500 16 a 18px, 1,45, -0,022em, em quase preto #161616 (v260, depois de "ainda tá fino"). v261, pelas medidas do print da referência: texto 500 17 a 19px, 1,32, -0,03em; destaque 500 19 a 22px, 1,28, -0,035em; título -0,045em; títulos grandes -0,05em. v262: 1px a menos (texto 16 a 18px, destaque 18 a 21px, título 23 a 33px). Títulos grandes em -0,04em.

## Fase do site (23/12/2026)

A v145 é o protótipo lo-fi do site, aprovado pelo Gabriel em 23/12/2026. Até a v180, a meta é transformar esse protótipo numa versão high-end, seguindo esta linha ou outra estética, sempre minimalista. Nas palavras dele: "essa é a nossa versão de protótipo Lo-Fi... Até 180 a gente vai pensar formas de... transformar disso para uma versão high-end. Ou seguindo essa linha, ou uma estética diferente. Mas, claro, eu continuo apoiando o minimalismo."

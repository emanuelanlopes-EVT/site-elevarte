---
name: vitrine-viva
description: Estilo "Vitrine Viva" da Elevarte. Cria vídeos verticais de motion design para lançamentos e imóveis no estilo da referência "Reserva Buriti" (brandtpro), com foto que vira card, palavras entrando com desfoque, contadores, cortina de folhagem, mosaico com zoom e CTA. Use quando pedirem "Vitrine Viva", "edição igual à referência", "estilo Reserva Buriti", motion imobiliário ou vídeo de lançamento.
---

# Vitrine Viva: motion de lançamento (referência: instagram.com/reel/DhQUUm9hJaT)

Copie a GRAMÁTICA (ritmo, movimentos, hierarquia). Não copie as fotos, o logo, os textos nem a música da referência.
Nunca invente metragem, preço, localização ou diferencial: peça ao cliente.

## Ficha técnica (medida no arquivo)
- 9:16, 30 fps, 24,0 s, 8 cenas. Mix: -14,1 LUFS, pico -0,7 dBFS, música estimada em ~117 BPM.
- O Reel é um "bastidor": o vídeo real aparece em perspectiva num monitor com editor falso (VU verde, timeline, luz âmbar). Essa moldura é estática e OPCIONAL. O estilo é o que está dentro da tela.
- Quase tudo são imagens paradas animadas em camadas; não há corte seco. Cada passagem é uma transformação.

## Roteiro e tempos
| s | Cena | Texto | Movimento |
|---|---|---|---|
| 0,0-2,8 | Desejo: paisagem em tela cheia | caixa-alta "LOCAL · UF"; "Acordar na / **Chapada**" | palavras com desfoque; texto some em ~0,3 s |
| 2,8-3,1 | Transição 1 | - | folhagem desfocada cruza da esquerda para a direita; cobre tudo em 2,90 |
| 3,0-6,3 | Nome: aérea em tela cheia | "Reserva / **Buriti**"; linha de apoio | nome sobe por TRÁS da montanha (3,0-3,8); folhas desfocadas nos cantos |
| 6,35-7,0 | Transição 2 | "Lotes" | a foto cheia ENCOLHE e vira card arredondado sobre creme; as folhas de canto saem |
| 7,0-8,2 | Número | "a partir de / **1.000 m²**" | contador de ~0,5 s com dígitos desfocados; retângulo branco marca um lote |
| 8,2-8,6 | Transição 3 | - | card desfoca e some; contorno fino se desenha onde nasce o próximo |
| 8,5-11,5 | Diferenciais: 3 cards em zigue-zague | "Clube", "Piscina de borda infinita", "Trilhas no cerrado" | 1º nasce do contorno, 2º entra pela direita (9,0), 3º pela esquerda (10,5); traço + legenda ao lado |
| 11,6-11,75 | Transição 4 | - | cortina de faixas diagonais verdes, ~5 quadros |
| 11,75-14,5 | Segurança, fundo verde | pílula "Portaria 24h"; "Zero dor de / **cabeça**" | foto quase cheia encolhe até o card em ~0,6 s |
| 14,6-14,9 | Transição 5 | - | a pílula branca cresce e vira a pílula dourada do preço; fundo em fusão |
| 14,9-16,4 | Preço | "Entrada a partir de / **R$ 60.000**" | dígitos rolam como odômetro até ~15,8; cifrões claros no fundo |
| 16,5-16,8 | Transição 6 | - | plano verde inclinado sobe de baixo para cima |
| 16,8-18,3 | Escassez: mosaico 3x3 | "**Poucos lotes** / nessa primeira fase" | blocos entram um a um, ~0,07-0,1 s entre eles, de fora, com desfoque; logo no centro |
| 18,35-18,75 | Transição 7 | - | zoom ATRAVÉS do bloco central até virar o fundo escuro |
| 18,75-24 | CTA | logo; "Clique no link"; nome; local | foto aérea volta sob véu verde; último ~3 s quase parado para leitura; textos somem no fim |

## Movimentos
- **Palavra a palavra:** opacidade 0→1, blur ~12→0 px, leve deslocamento, 0,25-0,35 s. A palavra entra quando é dita, não em intervalo fixo.
- **Saída de texto:** ~0,3 s, só opacidade, e termina ANTES da imagem se transformar.
- **Curva:** rápida no início e freada longa (`expo.out`/`power4.out`). Nada quica.
- **Desfoque de movimento** em tudo que passa rápido; nitidez total ao parar.
- **Ritmo:** transição de 0,15-0,6 s, depois 1-2,5 s de leitura. Algo muda a cada ~0,5 s até 18,75 s; depois, calma.
- **Continuidade:** um elemento da cena anterior sempre vira algo da próxima (foto→card, pílula→preço, bloco→fundo).

## Design
- Fonte muito próxima de **Outfit** (identificação visual): linha 1 em 300, linha 2 em 700-800 e ~1,3-1,5x maior. Rótulo em caixa-alta 500 com espaçamento largo.
- Cores medidas: creme `#f0ebe4`, verde `#7a9a7c`, morros `#668668`, verde-escuro `#30493b`, dourado `#b18c5c`. Troque pelas cores da marca mantendo os papéis: claro, médio, escuro e 1 destaque só para preço e CTA.
- Cards: raio ~3% da largura, sombra grande e suave. Pílula com raio total.
- 3 profundidades: fundo (grade quase invisível, silhuetas a ~30%), conteúdo, primeiro plano (folha muito desfocada nos cantos).
- Fotos com a mesma luz (fim de tarde quente). Margem ~10%.

## Regra de cor (obrigatória)
- Use SEMPRE as cores da marca do cliente. As cores medidas acima são só da referência.
- Sem as cores do cliente, peça códigos, logo ou manual; não adivinhe.
- Troque a linha `:root` do HTML: `--claro` fundo, `--medio` fundo colorido, `--morro` relevo, `--escuro` texto e CTA, `--destaque` só preço e botão, `--folha` folhagem (pode seguir a marca).
- Confira o contraste: `--escuro` sobre `--claro`, e branco sobre `--medio` e `--destaque`.
- Miriam: cores AINDA NÃO recebidas.

## Som
- Há sinal forte e central na faixa de voz, 13-24 dB acima das laterais, até ~20,5 s, e palavras em tempo irregular: indica **narração contínua** com a música embaixo. As palavras NÃO foram transcritas; o texto na tela serve de resumo.
- Estrutura da fala: desejo → nome e local → produto e número → 3 diferenciais → objeção → preço → escassez → CTA.
- A narração manda no tempo: grave primeiro, marque o segundo de cada palavra-chave, depois anime.
- Efeitos sugeridos (não isolados da mixagem da referência): whoosh em cada transição, toque leve em card, tique no contador, grave no zoom final.
- Mix final: -14 LUFS, pico ≤ -1 dBTP, voz ~12 dB acima da música. Use música licenciada.

## Como executar
1. Reunir: 7-9 fotos ou quadros nítidos, logo, cores, dados CONFIRMADOS, narração, música licenciada.
2. `npm install` nesta pasta (Outfit e GSAP).
3. Copiar `exemplo.html`, trocar textos, imagens (pasta `img/` ao lado do HTML) e tempos. Funções em `motor.js`.
4. `node render.js cena.html saida.mp4` (1080x1920, 30 fps, com efeitos sonoros sintetizados por `sons.py`, que usa numpy).
   Para narração e música: `--voz voz.wav --musica musica.mp3`.
5. Conferir folha de quadros das transições: nada cortado, texto legível por ≥ 1 s, nenhum tranco.

Com vídeo gravado (ex.: corretor falando), use a fala como narração e aplique cards, rótulos e transições sobre os trechos; não cubra o rosto.

## Padrão de nomes
- Estilo: **Vitrine Viva**. Pedido típico: "faz um Vitrine Viva do imóvel X".
- Arquivo final: `vitrine-viva_<cliente>_<imovel>_v1.mp4` (minúsculas, sem acento; suba o número a cada versão).
- Testes com dados de exemplo levam `_TESTE` no fim e não são publicados.

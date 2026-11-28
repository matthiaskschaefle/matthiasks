# Estúdio de filmes dos cases

`npm run film -- <nome>` lê `films/<nome>/film.json` e gera, em `public/media/`:
`<nome>-film.mp4`, a legenda `<nome>-film.en.vtt` (tirada do roteiro) e `<nome>-film-poster.jpg`.

Precisa do Edge (Windows) ou do Chrome. O ffmpeg vem pelo pacote `ffmpeg-static`.
Para usar outro navegador ou outro ffmpeg: variáveis `BROWSER` e `FFMPEG`.

## Tipos de cena

- `statement`: frase grande, com eyebrow, logo e linha de apoio opcionais.
- `shot`: texto à esquerda e um print em moldura de navegador (`url`) ou de celular (`"frame": "phone"`).
- `numbers`: até quatro números que contam uma vez.
- `end`: logo e frase final.
- `demo`: o produto em uso. Abre `url`, e um cursor desenhado segue os `steps`:
  - `{ "move": "<seletor>" }`, `{ "click": "<seletor>" }`, `{ "type": "<seletor>", "text": "..." }`
  - `{ "scroll": 400 }`, `{ "key": "Escape" }`
  - `{ "note": "<seletor>", "text": "...", "side": "right | left | below" }` desenha anel, seta e nota
  - `{ "clearNotes": true }` apaga as notas
  - `seconds` muda a velocidade do cursor, e `hold` segura a tela depois do passo.

Os seletores são os do Playwright (`button:has-text("Salvar")`, `.c-job >> nth=0`).
Cada cena aceita `dark`, `duration` (exceto demo) e `caption` (texto da legenda).

## Opções

- `--stills`: só quadros de conferência em `films/<nome>/.work/`, sem vídeo.
- `--scene 3`: refaz só uma cena que não seja demo, e não monta o filme.

## Mappe

As cenas demo filmam o Mappe em modo local, com dados de demonstração e empresas inventadas.
Nunca filme as candidaturas reais.

1. Copie o repositório do Mappe para uma pasta temporária.
2. Troque `src/data/seed/applications.json` e `src/data/seed/jobs.json` pelos arquivos de `films/mappe/demo-data-en/`
   (o filme é em inglês: as cenas abrem o Mappe com `?lang=en`; `demo-data/` tem a versão em português).
3. Rode `npx vite --port 5175` nessa cópia, sem as variáveis do Supabase.
4. Rode `npm run film -- mappe` aqui. O `"date"` do film.json fixa o dia do app, para o filme não mudar com o calendário.

## Delivery

O app do cliente não pode aparecer (NDA). As cenas demo filmam `films/delivery/prototype.html`,
um protótipo do fluxo redesenhado com códigos, nomes, endereços e fotos inventados.
O `url` de uma cena demo pode ser um arquivo da pasta do filme (`"prototype.html#form"`), e
`"pointer": "touch"` troca a seta por um dedo. Num `numbers`, um item com `text` aparece sem contagem.

O corte da home (`delivery-short.mp4`) sai do filme pronto, sem render novo:
`ffmpeg -ss 29.1 -to 40.5 -i delivery-film.mp4 -vf scale=1120:630 -an delivery-short.mp4`.

## Cenas novas (técnicas de awesome-opus5-5-videos)

Tirei dos 703 prompts de [awesome-opus5-5-videos](https://github.com/yihui-dev/awesome-opus5-5-videos)
as técnicas que mais se repetem nos vídeos de lançamento de produto, e cada uma virou um tipo de cena.
O exemplo completo está em `films/mappe-teaser` (`npm run film -- mappe-teaser`).

**Relógio virtual.** Toda cena, menos as `demo`, roda com o tempo parado: `performance.now`,
`Date.now`, `requestAnimationFrame`, `setTimeout` e `setInterval` só andam quando o render pede o
próximo quadro. Por isso canvas, GSAP e animações criadas por script saem quadro a quadro, sem
pular. Animações CSS ou `element.animate()` criadas no meio da cena contam o tempo a partir de
quando nasceram.

`kinetic`: tipografia cinética. Cada linha entra palavra por palavra, a anterior apaga, a última
chega com um impacto. Palavra entre `*asteriscos*` vira destaque.

```json
{ "type": "kinetic", "dark": true, "duration": 5, "lines": ["Every application.", "One *Mappe*."] }
```

Uma linha pode ser `{ "text": "...", "at": 1.2 }` para marcar o segundo exato. `"dim": false`
deixa as linhas anteriores acesas.

`zoom`: a câmera entra na tela. Cada foco é um retângulo em frações da imagem (0 a 1). A câmera
chega nele, um anel marca a área e um rótulo explica. `"out": true` volta para a tela inteira no
fim. `"maxScale"` (padrão 2) limita o zoom para o screenshot não borrar: para chegar mais perto,
use um screenshot em 2x.

```json
{ "type": "zoom", "duration": 8, "src": "painel.jpg", "url": "app.exemplo.com",
  "focus": [{ "x": 0.09, "y": 0.4, "w": 0.31, "h": 0.58, "label": "Tudo que foi enviado" }] }
```

`fragments`: recortes da interface flutuando em profundidade, com a câmera girando devagar. Cada
peça é um recorte (`x`, `y`, `w`, `h` em frações) de `src`, com `left` e `top` em %, `z` em px
(profundidade) e `size` em fração da largura do vídeo.

`html`: um arquivo HTML da pasta do filme, como os que os prompts do repo geram. O render injeta
`<base>` (os caminhos relativos funcionam), `window.FILM` (`W`, `H`, `duration`, `theme`,
`params`) e o tema em variáveis CSS (`--film-accent`, `--film-dark`...). Se o HTML desenha em
canvas, carregue as fontes antes e avise em `window.__ready` (uma promise), como em
`films/mappe-teaser/flow.html`.

Para usar um prompt do repo: escolha o vídeo, peça ao agente o HTML com o seu tema e a sua
história, salve na pasta do filme e chame como cena `html`.

Opções de saída no `film.json`: `"output"` manda o filme para outra pasta (fora do site, para
testes), `"file"` troca o nome do arquivo, `"endframe": true` grava o último quadro e
`"captions": false` pula a legenda.

## Curtos da home

Cada case tem um curto de uns 7 segundos em `films/short-<case>` que abre com o resultado e depois
mostra o trabalho. Saem como `public/media/<case>-short.mp4`, com pôster e último quadro:
`npm run film -- short-delivery`.

@AGENTS.md

# Grupo Costa — site institucional

Next.js 16 (App Router) + Tailwind v4 + GSAP/ScrollTrigger + Lenis. Site de um
grupo de Taquari/RS com cinco unidades: Plano, Centro Clínico, Ambulâncias,
Funerária e Memorial da Paz — mais o Memórias de 4 Patas, serviço de cremação
pet da Funerária, com rota própria.

**Não há backend.** Todo formulário monta uma mensagem e abre o WhatsApp da
unidade. O Supabase, as rotas `/api/*` e o `/painel` saíram em dez/2026
(cópias em `_anterior/`). Se um dia voltar a gravar dados, a Política de
Privacidade precisa voltar junto.

**Fontes são locais** (`@fontsource-variable/*` via `next/font/local` em
`layout.js`): o build não depende de rede. Depois de clonar ou puxar, rode
`npm install`.

Trabalho de desenvolvimento acontece na branch **`develop`**. `main` é produção.

```bash
npm run dev     # localhost:3000
npm run build
npm run lint
```

---

## A regra que mais importa: não invente conteúdo

Este site é de um negócio real, em segmento sensível. **Nenhuma afirmação sobre
a empresa pode ser inventada** — nem tempo de resposta, nem quantidade de
atendimentos, nem certificação, nem ano de fundação.

Cada página tem uma fonte declarada no topo do seu `content.js`. Se a informação
não está lá, ela não entra. Se parecer que falta alguma coisa, **pergunte**.

Erros reais já cometidos aqui: "nada é terceirizado", "respondemos em minutos",
"desde 1995" na Funerária; indicadores fabricados no topo das Ambulâncias.
Nenhum existia.

**Corolário sobre formato:** um erro mais sutil é manter o texto e trocar o
formato de um jeito que o distorce. "Monitoramento cardíaco avançado, garantindo
acompanhamento dos sinais vitais em tempo real" virou a célula `Monitoramento |
Cardíaco` numa tabela — o dado sobreviveu, o sentido não. Se um texto não couber
num formato, **troque o formato, não o texto**.

---

## Contatos — cada unidade tem a sua regra

Não unifique. Estão separados de propósito, em `src/lib/whatsapp.js`.

| Unidade | Voz | WhatsApp |
|---|---|---|
| Funerária | `0800 000 4356` | `(51) 98121-1131` — **só WhatsApp, não atende ligação** |
| Funerária — coroas | — | `(51) 99721-1151` (`WHATSAPP_COROAS`), o de Taquari |
| Ambulâncias | `0800 000 4356` (emergência) + `(51) 2129-4040` (suporte) | número geral |
| Plano | `(51) 2129-4040` (central) + `0800 000 4356` (emergência 24h) | número geral |
| Demais | — | `WHATSAPP_NUMBER` (`555121294040`) |

**Nunca coloque o 98121-1131 num `href="tel:"`.** Por isso o campo se chama
`whatsappNumero` e não tem href de voz.

**Endereços são diferentes por unidade.** Plano: Rua Sete de Setembro, 2356.
Ambulâncias: Tv. Quatro de Julho, 30. Funerária: Rua 14 de Julho, 30. Não
reaproveite.

---

## Cada página tem identidade própria

Não replique o layout de uma unidade em outra. São irmãs em qualidade, não em
forma.

**Referências visuais** de algumas páginas: [indigo-laboratory.it](https://indigo-laboratory.it),
[sohub.digital](https://sohub.digital), [noth.in](https://www.noth.in).

### Funerária (`/funeraria`) — "O post" (21/dez/2026, aguardando aprovação)

A identidade **não foi inventada**: vem da fachada e do Instagram oficial
**@funeraria.costa** (o @funerariacosta e o @costafuneraria são de outras
empresas). A página fala como os posts da marca:

- papel branco-acinzentado em degradê (`#f4f4f3` → `#e4e5e7`), como o fundo
  dos posts;
- **Archivo** pesada (800, `wdth` 84–86) em caixa-alta **terminando em ponto**
  — o ponto é dourado —, com **contralinha leve em itálico** cinza, como em
  "CADA HISTÓRIA É ÚNICA. / E CADA HOMENAGEM TAMBÉM MERECE SER.";
- lockup FUNERÁRIA leve + COSTA pesado, colados, e a pomba em traço
  (`Marca.jsx` — o `d` é o vetor do catálogo);
- **grafite** `#26282c` da placa da fachada, só no bloco do atendimento 24h;
- **um dourado** (`#8a6a2b`/`#b8913f`) e Fraunces itálico só para o que é
  carinho: coroas, a linha da bio, a frase do 4 Patas — como no post da
  floricultura.

Frases da marca em `IDENTIDADE` (`content.js`), copiadas dos posts e da bio.
**Não reescreva.** Seções: hero-post → frase da marca acendendo palavra a
palavra → placa 24h → serviços (lista + painel com um "post" por serviço,
trocado pelo ScrollTrigger; no celular, fotos na lista) → estrutura (capela
em tela cheia + cartões) → coroas → Memorial da Paz / 4 Patas → contato.
No celular, uma barra fixa com Ligar 0800 + WhatsApp aparece depois do hero.

- O título do hero entra por keyframes (é o LCP). As máscaras têm folga em
  cima (`padding-top: .16em`) porque com entrelinha 0.84 cortavam o acento
  de HISTÓRIA e É ÚNICA.
- `Coroas.jsx`: a fita é branca com letras douradas, **na diagonal**, como
  nas fotos do catálogo. Sem preço e sem prazo. O pedido vai para o
  WhatsApp de Taquari **(51) 99721-1151** (`WHATSAPP_COROAS`), confirmado em
  22/dez — não para o 98121-1131.
- **Filial em Nova Santa Rita** confirmada pelo cliente (21/dez); endereço da
  página que a bio do Instagram linka.
- **Correções do diretor (Maicon, 22/dez):** são **31 anos** (o catálogo
  dizia 30); telefones por unidade — Taquari **(51) 99721-1151**, Nova Santa
  Rita **(51) 99635-2070** — nos cartões de contato, com `tel:`; existe o
  **Memorial de Nova Santa Rita** (Estrutura, só o nome); a foto da copa foi
  trocada pela que ele mandou; a das urnas foi recortada para tirar as roupas
  da prateleira de baixo. Originais em `_anterior/funeraria-fotos/`.
- Versões anteriores: `_anterior/funeraria/` (o livro) e
  `_anterior/funeraria-vigilia/` (a vela).

### Memórias de 4 Patas (`/memorias-4-patas`) — "Memória" (21/dez/2026, aguardando aprovação)

A página **desenha a frase do serviço**: "Porque o amor não tem fim, ele se
transforma em memória." Uma pegada feita de 126 pontos de luz caramelo no
papel creme; o palco fica preso e, com a rolagem, a tarde vira noite, os
pontos se soltam e sobem até virar um céu de lembranças, e a segunda metade
da frase aparece. Depois, o texto do serviço na noite, e um campo de nome: o
nome aparece escrito grande e a mensagem do WhatsApp sai com ele. Termina
com a marca da Funerária ("Um serviço da"). Creme, cacau e caramelo
(herdados); Fraunces para afeto, Geist para informação.

- `pontos.js` gera a pegada **no servidor, com semente fixa**, e o destino
  de cada ponto já em porcentagem do próprio ponto (`xPercent`/`yPercent`).
  O cliente não mede nada.
- **Uma animação de CSS por ponto travava o celular** (tarefas de 300 ms,
  TBT 1 s). A entrada anima a pegada inteira e o cintilar anima três grupos.
  O GSAP é o único que mexe em cada ponto.
- A entrada por CSS da primeira frase fica num `<span>` dentro do `<p>` que
  o GSAP apaga. No mesmo elemento, o GSAP gravava a opacidade 0 do meio da
  animação como ponto de partida e a frase nunca aparecia.
- Creme → cacau direto passa por cinza: há uma camada de **tarde** (âmbar)
  entre as duas.
- Só tem o texto do material de divulgação. As fotos das urnas pet existem
  mas **não foram aprovadas**: `FOTOS_APROVADAS = false` em `content.js`.
  Contato é o WhatsApp da Funerária (só mensagem).
- Versão anterior ("Pegadas") em `_anterior/memorias-4-patas-pegadas/`.

### Ambulâncias (`/ambulancias`) — pronta

**Full-bleed e fotográfica**: bandas de foto em tela cheia alternando com blocos
de texto, paralaxe, animações curtas (0,4–0,6s). Carvão `#0e1114`, laranja
`#f97316`, display em **Archivo**. Sem preloader — cortina em página de
emergência é o oposto do que ela precisa fazer.

**O monitor cardíaco (`PulseLine.jsx`)** fica só na abertura, atrás do conteúdo.
É um **canvas**, não CSS. A versão em SVG deslizando de lado foi rejeitada por
parecer morta, e os três motivos valem para qualquer "linha de ECG" em CSS:

1. Linha inteira acesa com o mesmo brilho. Monitor de verdade tem um **feixe**
   que desenha e um rastro que apaga atrás dele; sem decaimento não há para
   onde o olho ir.
2. Batidas idênticas em intervalo perfeito. Coração não é metrônomo — aqui o
   intervalo respira (arritmia sinusal) e varia a cada batida.
3. O pico do R não era um **evento**. Agora o brilho da cabeça acompanha a
   amplitude, e o R estala.

Detalhes que custaram depuração:

- O rastro decai por `destination-out`, que **remove alfa sem pintar fundo** —
  é o que deixa a foto do hero aparecer por baixo.
- O alfa do decaimento vem de `dt` (`1 - exp(-dt/τ)`), nunca uma constante por
  quadro: com constante, o rastro dura o dobro a 120 Hz e some a 30 Hz.
- O estado do feixe (`x`, `yAnterior`) é declarado **antes** de `dimensionar`,
  que zera os dois. Com `let` embaixo, a primeira chamada caía na zona morta
  temporal e a página explodia inteira.
- A opacidade no chamador subiu de `0.18` para `0.5`: com o rastro decaindo, a
  média de tinta na tela é muito menor que a da onda antiga, e em 0.18 o
  estalo do R não aparecia.

### Plano (`/plano`) — "Família" (21/dez/2026)

A única página que **vende**. Recriada do zero: clara e quente, o roxo da
marca (`#9333ea`) só no que importa (preço, plano, ação) e o dourado da luz
do vídeo como brilho. Um bloco escuro só, na rede. CSS em
`plano.module.css`; `page.jsx` é servidor, a casca `PlanoExperience` liga
Lenis (desligado no celular) e GSAP por etapas.

Ordem de venda: hero (vídeo da família numa faixa que cresce até a largura
toda por `scale(--s0)`; "a partir de R$ 19,99/mês"; 0800 sobre o vídeo) →
benefícios (título fixo à esquerda, grupos à direita) → **rede** (mapa
esquemático das 8 cidades em posição real, `Mapa.jsx`, com as rotas se
desenhando a partir de Taquari; categorias em abas) → **Monte sua família**
(`Familia.jsx`) → planos lado a lado (`Planos.jsx`) → dúvidas (`<details>`
nativo, sem JS) → contato.

- **O plano que a empresa quer vender é o Esmeralda (R$ 39,99)**, mesmo
  para quem usa sozinho, por causa dos benefícios. A primeira versão puxava
  para o de R$ 19,99 ("a partir de") e foi corrigida. `PLANO_FOCO` em
  `content.js`; o hero destaca o Esmeralda com os três pontos que o Topázio
  não tem, o cartão dele fica no meio e maior (primeiro no celular) com
  "Por R$ X a mais que o Topázio…" — `argumentoFoco()` calcula a diferença
  e o "N× maior" do auxílio funeral a partir dos próprios preços, então
  acompanha se eles mudarem. **Não volte a abrir o hero com o menor preço.**
- **Monte sua família**: a pessoa conta cônjuge, filhos, pais, sogros,
  sobrinhos e tios; um retrato se forma e aparece o plano indicado:
  Esmeralda até 4 dependentes, Diamante de 5 a 6, central acima disso.
  Quando o Topázio também serviria (até 1 dependente, sem sogros, sobrinhos
  ou tios), ele aparece numa linha discreta abaixo — a opção existe e não é
  escondida. O cartão do
  plano indicado ganha o selo "Indicado para você", e "Quero este" abre a
  adesão já com os dependentes. Estado compartilhado em `Adesao.jsx`.
- O vídeo é `/plano/familia.mp4` (720p, ~1 MB, sem áudio), reencodado do
  `/hero.mp4` original (7 MB), que ficou sem uso em `/public`.
- Duas versões escuras do início ao fim foram rejeitadas há tempos: plano de
  saúde se vende com família e cor.
- Versão anterior em `_anterior/plano-dez18/`.

### Home (`/`) — "A soleira", refeita (21/dez/2026, aguardando aprovação)

**Uma tela só. Não rola. É navegação, e nada além disso.**

A tela é partida por uma **costura diagonal dourada**: SAÚDE em luz (Plano,
Centro Clínico, Ambulâncias), LUTO em sombra (Funerária, Memórias de 4 Patas
como linha menor, Memorial). Ao apontar para um lado, ele avança sobre o
outro, a costura desliza e o lado recuado **encolhe em `scale`**. Escolher
inunda a tela com a cor do primeiro quadro da página de destino, **num
círculo que nasce do ponto do clique** (do centro do nome, no teclado), e só
então navega (`location.assign`).

O que a versão refeita acrescenta:

- **Cada nome é desenhado como a página dele** (`HomeNome.jsx`): Plano em
  Geist 800 + "Costa" 300 itálico; Centro *Clínico* Costa em 300 com o meio
  800 itálico; COSTA AMBULÂNCIAS em Archivo caixa-alta; o lockup da
  Funerária com a pomba (`Marca.jsx` da Funerária); o monograma e a Fraunces
  espaçada do Memorial (`Monograma.jsx`); a pegada do 4 Patas. **Se a página
  de uma unidade mudar de identidade, mude aqui também** — e a cor `entrada`
  em `home-content.js`.
- O **momento** de cada unidade (Prevenção, Cuidado, Urgência, Despedida,
  Memória) em versalete acima do nome.
- Um **selo** redondo "Grupo Costa · Taquari — RS" girando devagar no meio da
  costura, correndo com ela.

Por que dois territórios e não cinco itens soltos: quem procura plano de
saúde não pode cair sem aviso na funerária, e quem acabou de perder alguém
não deveria atravessar publicidade de consultas para achar o telefone.

**Três tentativas foram rejeitadas antes da costura** — faixas de identidade,
cinco nomes gigantes com foto trocando no hover, e a mesma abertura com
conteúdo institucional rolando abaixo. O veredito foi sempre "genérico". Se
for mexer, **não devolva a rolagem**, não transforme isto num menu de cartões
e não troque a foto do território no hover.

Detalhes que não são estéticos:

- Os recortes usam `clip-path` com o **mesmo número de vértices** nos dois
  lados: transição de CSS pura, sem GSAP e sem `requestAnimationFrame`.
- **Duas fórmulas de recorte**, trocadas por `matchMedia("(max-width:
  1023px)")` — que precisa bater com a quebra em `home.module.css`.
- No celular a costura **não desliza**.
- **Só o nome é clicável** (link `width: fit-content`).
- O 0800 fica fora dos dois territórios, sempre visível, em
  `mix-blend-difference`.
- A entrada da foto do território é **só escala** (`animation-fill-mode:
  backwards`): a foto é o LCP, e com opacidade 0 na entrada ela só contava
  como pintada no fim. `backwards`, não `both`, para o zoom do hover andar.
- A camada `sr-only` em `page.jsx` carrega as unidades em texto: as frases
  só existem em `:hover`.

Conteúdo em `src/app/home-content.js`; estilos em `src/app/home.module.css`.
Versão anterior em `_anterior/home-costura/`.

### Memorial da Paz (`/memorial`) — "O arco" (21/dez/2026, aguardando aprovação)

A forma vem do **monograma do logotipo** (a cruz sobre os arcos): o arco é a
moldura de tudo — o portão, o nicho, a foto.

- **Abertura:** monograma, nome e descritivo em caixa-alta espaçada sobre o
  verde; no pé da tela, um arco pequeno mostra o portão aberto lá no fim da
  alameda. O palco fica preso e o arco **cresce até cobrir a tela**; a frase
  do cliente aparece sobre a alameda.
- Como: o arco cresce por `scale` **uniforme** (o raio cresce junto e ele
  continua arco) a partir da base; a foto dentro recebe `1/scale` a cada
  atualização (`onUpdate` da timeline — `quickSetter` dentro do tween não
  disparou), então fica parada enquanto a moldura cresce. A escala final sai
  da caixa do arco: largura da tela e altura reta (sem o semicírculo) maior
  que a viewport. Só transform; nenhum clip-path animado.
- A foto da alameda é posicionada em CSS (`.alamedaZoom`) para o **portão
  cair no centro do arco** em qualquer proporção: largura
  `max(116vw, 186svh)`, ponto do portão (44,5% × 67,2% da foto) ancorado no
  centro. Se trocar a foto, meça de novo (`ALAMEDA.foco`).
- A entrada do arco é só por opacidade: o transform dele é do GSAP.
- **2018** grande (o ano sai do título da estação) + o texto do cliente e a
  alameda num arco; **o columbário visto por três nichos** em arco — a mesma
  foto atravessa os três; **Onde fica** no verde, com "Como chegar", 0800 e
  central.
- `Monograma.jsx` foi **vetorizado do PNG do logotipo** (que veio de JPG): tem
  ondulações que só somem em tamanho pequeno. Use até ~120 px; para maior,
  peça o vetor ao cliente.

Verde de mata `#15251b`, dourado `#b89860`, claro `#ece9e2`, amostrados do
logotipo. **Continua a página mais curta do site, de propósito**: só
administração desde 2018, cemitério ecumênico luterano e Rua da Paz, 35. Não
acrescente jazigos, área, capacidade nem horário de visitação. Sem linha
própria: atende pelo 0800 e pela central. Versões anteriores: a "alameda" em
`_anterior/memorial/` e "o portão" em `_anterior/memorial-portao/`.

### Centro Clínico (`/centro-clinico`) — "A recepção" (21/dez/2026)

A página é feita da arquitetura da própria clínica:

- **Hero = dividido, com a vitrine** (`Vitrine.jsx`): título, frase e dois
  caminhos à esquerda; à direita uma foto alta passa sozinha pelos ambientes
  (`VITRINE` em `content.js`), trocando por uma cortina que sobe — a moldura
  entra de baixo e a imagem dentro dela desce na mesma medida, então a foto
  fica parada e só a borda se move. Para com a aba escondida e fora da tela.
  **Duas versões foram recusadas antes desta**: a parede vazada em canvas
  (travava e não agradou) e o cartão central com fotos flutuando em volta
  ("poluído", "efeito de template"). O pedido foi limpo e direto: não volte
  a encher o hero de elementos.
- **Sobre = as ripas da parede** (`Lamelas.jsx`): o papel com o nome vazado
  é desenhado UMA vez num canvas fora da tela (medindo o texto de verdade),
  vira imagem, e cada uma das 12 lamelas é um `<div>` com essa imagem de
  fundo deslocada em px. A rolagem gira as lamelas em cascata, **cada metade
  para o seu lado e além de 90°**: girando todas para o mesmo lado, as da
  direita continuavam mostrando a face de viés (perspectiva) e a foto não
  abria inteira.
- **Fio de luz das sancas** (`.led`), lista + retrato fixo no corpo clínico,
  galeria lateral fixa na Estrutura (desktop), pedido de consulta com a
  prévia do WhatsApp.
- **`page.jsx` é componente de servidor** com todo o HTML; a casca
  `CentroClinicoExperience` liga Lenis e GSAP. Hidratam só `Vitrine`,
  `Lamelas`, `CorpoClinico` e `Pedido` (estas duas dividem o médico escolhido por
  `Escolha.jsx`).

**Desempenho — o que travava e não pode voltar** (a primeira versão de
21/dez, com a parede vazada, travava muito, sobretudo no Safari):

1. Canvas de tela cheia redesenhado a cada quadro + `clip-path` animado por
   cima. No hero só animam `transform` e `opacity`.
2. Máscara SVG dentro de elemento girando em 3D: repinta a cada quadro, 12
   vezes. Rasterize uma vez (textura) e gire divs com fundo estático.
3. `backdrop-filter` sobre conteúdo animado (topo e cartão da história).
   Fundo sólido.
4. Animação de CSS com preenchimento (`both`) no mesmo elemento em que o GSAP
   escreve `transform`: a de CSS vence. Entrada em CSS fica numa camada
   própria (`.centroEntra`, `.heroRodape > *`).
5. Criar ~40 ScrollTriggers num bloco só, dentro do commit do React, era uma
   tarefa longa logo depois do carregamento. A casca monta por etapas
   (`etapa(...)`, uma por `setTimeout 0`), na ordem da página.

Identidade mantida: papel `#FDF9EE`, tinta `#1C1C15`, Geist leve com segunda
linha pesada e itálica; luz quente `#f2c58a` só como brilho. A foto da parede
em alta está em `/public/profissionais/hero2.webp` (foi onde ela chegou).
Ficou de fora: "+10 Especialidades" (o corpo clínico tem 8). Versões
anteriores em `_anterior/`.

### Demais rotas

`/painel` — removido. Os pedidos vão direto para o WhatsApp.

---

## Armadilhas já pagas

Cada item custou depuração. Leia antes de mexer em animação ou CSS.

### CSS

**Classes utilitárias em `@layer components`.** Toda classe `.fc-*` / `.amb-*` /
`.pl-*` vive dentro de `@layer components` no `globals.css`. Fora de camada elas
entram depois dos utilitários do Tailwind e, com a mesma especificidade, ganham
por ordem de origem: `.fc-mask { display: block }` anulava `md:hidden` e as duas
versões do logotipo apareciam empilhadas.

**`overflow-x-clip`, nunca `overflow-x-hidden`.** `hidden` faz o browser computar
`overflow-y: auto`, o que transforma o elemento em contêiner de rolagem e **mata
todo `position: sticky` lá dentro**.

**Cache de CSS do dev server.** O Turbopack às vezes serve CSS obsoleto. Force
com uma alteração real no arquivo ou reinicie o dev. Se algo "não fez efeito",
verifique isso antes de refazer o trabalho.

**Link em `flex` é largo como a linha inteira.** Um `<a className="flex ...">`
é flex de **nível de bloco** e ocupa 100% da largura, mesmo com o texto
ocupando um terço. Na home viraram cinco faixas invisíveis empilhadas cobrindo
a tela: o fundo trocava ao mover o ponteiro em qualquer lugar e um clique no
vazio à direita levava para dentro de uma unidade. Use `w-fit`.

**Coluna que estreita quebra nome em duas linhas.** Na home, "Centro Clínico
Costa" partia ao meio quando o território recuava para 35% da tela. Encolher
por `scale` resolve sem refluxo e ainda diz a coisa certa; `whitespace-nowrap`
sozinho só empurra o texto para fora da caixa.

### R3F / WebGL (hoje sem uso — vale se voltar)

**`alpha: false` no `<Canvas>` mata qualquer fallback por baixo.** O canvas
fica opaco e pinta por cima da camada de `<Image>` durante todo o carregamento
das texturas — e para sempre, se uma falhar. Era a "tela cinza" da home. Use
`alpha: true` sempre que houver imagem de fallback embaixo.

**`useLoader` suspende.** Sem um `<Suspense>` **dentro** do `<Canvas>`, a
suspensão sobe e apaga a árvore inteira enquanto as texturas baixam.

**Capacidade de WebGL não se descobre em `useEffect`.** É síncrona e não muda:
use inicializador preguiçoso do `useState`. O React 19 acusa `setState` em
efeito como render em cascata, e o lint quebra.

### GSAP / ScrollTrigger

**Nunca ponha estado nas dependências do `useGSAP` quando houver pin.** O efeito
roda de novo e registra um **segundo pin** sobre a mesma seção; os pin-spacers
somam e o trecho de rolagem dobra. Use `useRef` + callback.

**`end` com percentual em seção com pin compõe a cada refresh.** `"+=120%"` é
resolvido contra o pin-spacer que o próprio pin criou. Use função ancorada na
viewport: `end: () => "+=" + window.innerHeight * 1.15`.

**Contadores vêm do progresso do ScrollTrigger**, não de um objeto interpolado
sob `scrub` — o proxy tem vida própria e dessincroniza.

**`toggleActions: "play none none reverse"`** em tudo que revela por rolagem. O
padrão toca uma vez e quem volta ao topo encontra tudo estático.

**Anime só com a aba visível.** Em aba de fundo o `requestAnimationFrame`
congela e um `gsap.from` trava no estado inicial — quem abre o link vindo do
WhatsApp encontra a tela em branco.

**`gsap.matchMedia()` não é revertido pelo contexto do `useGSAP`.** Chame
`mm.revert()` na limpeza.

**Ids de seção são carga estrutural.** As rotas da pomba e do ECG ancoram por
`getElementById`. A seção do hero da Funerária não tinha `id="hero"` e o voo
inteiro andava deslocado.

### JSX

Comentário `//` **dentro** de uma tag de abertura JSX é frágil. Use `{/* */}`
acima do elemento.

---

## A pomba (versão anterior da Funerária, em `_anterior/`)

Vale se a pomba voltar em alguma página.

O `d` em `Brand.jsx` **veio do vetor original** do catálogo, convertido com
`pdftocairo -svg`. **Não substitua por aproximação:** duas tentativas de
redesenhar de olho falharam, porque a capa mostra a pomba *sangrada* e a
silhueta recortada lê como uma cadeia de morros.

**Não anime as asas por transformação do contorno.** Já foi tentado e removido —
girar trechos do path abre e fecha o "V" como uma tesoura. Asa de verdade muda
de silhueta ao longo do ciclo; isso exige quadros desenhados ou um modelo com
rig. Se for retomar, comece por um asset animado de verdade.

Falta o **vetor do logotipo completo** (lockup + pomba) — peça ao cliente.

---

## Aviso de cookies

O aviso sai no HTML do servidor; um script no `<head>` (layout.js) marca o
`<html>` com `data-cookies` para quem já respondeu, e o CSS esconde. Antes ele
só aparecia depois da hidratação e virava o LCP no celular. O `<html>` tem
`suppressHydrationWarning` por causa desse atributo.

## Mapas

`src/components/MapaFacade.jsx`: o embed do Google Maps só carrega quando a
pessoa toca em "Ver mapa aqui". O embed pesa ≈1 MB e grava cookies do Google
antes do consentimento — o que contradizia o banner. Não volte a usar
`<iframe>` direto.

## Convenções

- **Português nos comentários e nos nomes de domínio.** Nomes técnicos seguem
  inglês.
- **Comentário explica o porquê.** Vários registram uma armadilha específica —
  não os apague ao refatorar; são o motivo de o código estar daquele jeito.
- **Conteúdo em `content.js`**, separado do componente, com a fonte no topo.
- **Camada `sr-only` em toda página nova**, com o conteúdo em texto corrido, na
  ordem das seções.
- **SEO** em `src/lib/seo/config.js`, `src/lib/schema.js` e `src/app/sitemap.js`.
  Rota nova precisa de entrada nos três.
- **Páginas novas usam CSS Module** (`*.module.css` na pasta da rota): o CSS
  só carrega naquela rota. Não misture utilitário do Tailwind no mesmo
  elemento para a mesma propriedade — o módulo está fora de camada e ganha.
- A raiz de cada página é um `<main>`.
- **`prefers-reduced-motion`** respeitado em tudo.
- **Imagens** em `next/image` com `sizes` correspondente à largura real.

---

## Pendências conhecidas

- **Funerária — Nova Santa Rita:** o telefone veio do diretor como
  "51 9635-2070" (um 9 a menos); usado o (51) 99635-2070 da placa da
  fachada. Faltam foto e descrição do Memorial de Nova Santa Rita.
- **Aprovar** as novas Funerária, Memorial e Memórias de 4 Patas.
- **Memorial Faxinal dos Pacheco**: entra na Estrutura da Funerária só com o
  nome. Falta foto e descrição. Não escreva uma descrição genérica.
- **A fachada diz "DESDE 1995"** — não usado (seria ano de fundação; o site
  diz "há 31 anos", confirmado pelo diretor). A foto da fachada segue fora
  da página.
- `velorio.webp` e `fachada.webp` seguem sem uso em `/public/funeraria`.
- Fotos das urnas pet (`pet-cachorro`, `pet-gato`) aguardam aprovação para o
  Memórias de 4 Patas.
- Dra. Thereana (Dermatologia) entrou no corpo clínico em 22/dez/2026, a
  pedido do cliente. O sobrenome não foi informado.
- Falta o vetor do logotipo completo da Funerária.
- **Preços do Plano precisam de confirmação comercial** antes de qualquer
  publicação: mensalidades, taxa de adesão, limites de dependentes e valores de
  auxílio funeral foram copiados da versão anterior, mas não conferidos com o
  cliente.
- Variáveis de ambiente do Supabase, `NEXT_PUBLIC_SENHA_PAINEL` e
  `GA_PROPERTY_ID`/`GA_CLIENT_EMAIL`/`GA_PRIVATE_KEY` não são mais usadas —
  podem sair da Vercel. `NEXT_PUBLIC_GA_ID` continua.

// Conteúdo da página inicial do Grupo Costa.
//
// FONTES: cada frase vem da página da própria unidade ou do metadado de SEO
// dela, ambos material já aprovado. Nada aqui é escrito do zero — a home não é
// lugar de estrear afirmação sobre a empresa.
//
// A HOME NÃO ROLA. É uma tela só, de navegação, dividida em dois territórios.
// Não acrescente seção institucional aqui: se precisar de texto sobre o grupo,
// ele vive nas páginas das unidades.
//
// A PALETA DE CADA UNIDADE É A PALETA DA PÁGINA DE DESTINO. Não invente cor
// nova aqui: se a Funerária mudar de papel para outro tom, a home muda junto,
// senão ela passa a prometer uma coisa e entregar outra.
//
// As fotos dos territórios ficam em /public/home (1760×990).

/**
 * As unidades, na ordem do arco de uma vida:
 * prevenção → cuidado → urgência → despedida → memória.
 *
 * Não é ordem de importância comercial nem alfabética. É a ordem em que uma
 * família encontra o Grupo Costa ao longo do tempo. O Memórias de 4 Patas
 * entra como linha menor sob a Funerária, porque é um serviço dela.
 *
 * O NOME DE CADA UNIDADE É DESENHADO COMO NA PÁGINA DELA (`HomeNome.jsx`):
 * Plano e Centro Clínico na Geist pesada/leve, Ambulâncias na Archivo em
 * caixa-alta, a Funerária com o lockup FUNERÁRIA leve + COSTA pesado e a
 * pomba, o Memorial com o monograma e Fraunces espaçada.
 *
 * `acento` — realce do nome no hover. No lado claro é a cor da página um grau
 * mais fechada (pousa sobre papel); no escuro, a cor da página.
 * `entrada` — cor que inunda a tela ao sair da home. Tem que ser a cor do
 * primeiro quadro da página de destino, senão o salto aparece.
 */
export const UNIDADES = [
  {
    id: "plano",
    href: "/plano",
    nome: "Plano Costa",
    momento: "Prevenção",
    frase:
      "Assistência familiar com rede credenciada, ambulância 24h e auxílio funeral.",
    acento: "#7e22ce",
    entrada: "#fbf9f6",
  },
  {
    id: "centro-clinico",
    href: "/centro-clinico",
    nome: "Centro Clínico Costa",
    momento: "Cuidado",
    frase:
      "Consultas médicas, especialidades e exames, com atendimento humanizado.",
    acento: "#a16207",
    entrada: "#fdf9ee",
  },
  {
    id: "ambulancias",
    href: "/ambulancias",
    nome: "Costa Ambulâncias",
    momento: "Urgência",
    frase: "Remoções e transporte de pacientes, 24 horas por dia.",
    acento: "#c2410c",
    entrada: "#0e1114",
  },
  {
    id: "funeraria",
    href: "/funeraria",
    nome: "Funerária Costa",
    momento: "Despedida",
    frase: "Serviços funerários completos, com atendimento 24 horas.",
    acento: "#c9a65a",
    entrada: "#f4f4f3",
  },
  {
    id: "memorias-4-patas",
    href: "/memorias-4-patas",
    nome: "Memórias de 4 Patas",
    momento: "Pet",
    frase: "O serviço de cremação pet da Funerária Costa.",
    acento: "#e0a46f",
    entrada: "#f4ede3",
    menor: true,
  },
  {
    id: "memorial",
    href: "/memorial",
    nome: "Memorial da Paz",
    momento: "Memória",
    frase:
      "Cemitério Ecumênico Luterano — um ambiente sereno para homenagens e despedidas.",
    acento: "#b89860",
    entrada: "#15251b",
  },
];

/**
 * Os dois territórios da tela.
 *
 * A divisão é literal: SAÚDE em luz, LUTO em sombra, separados por uma costura
 * diagonal. Não é enfeite — é a linha que o próprio grupo atravessa, e é o que
 * orienta quem chega. Ninguém que procura plano de saúde deve cair sem aviso
 * na funerária.
 *
 * Os acentos das unidades foram ESCURECIDOS no lado claro (roxo, azul e laranja
 * mais fechados que os das páginas) porque ali eles pousam sobre papel, não
 * sobre carvão. Continuam sendo a cor da página de destino, um grau abaixo.
 */
export const TERRITORIOS = [
  {
    id: "saude",
    rotulo: "Saúde",
    frase: "Prevenção, cuidado e urgência.",
    foto: "/home/clinica.webp",
    fotoAlt: "Fachada do Centro Clínico Costa iluminada ao anoitecer.",
    // Véu claro sobre a foto: o lado da vida é o lado iluminado.
    veu: "rgba(244,242,237,0.84)",
    tinta: "#14100c",
    unidades: ["plano", "centro-clinico", "ambulancias"],
  },
  {
    id: "luto",
    rotulo: "Luto",
    frase: "Despedida e memória.",
    foto: "/home/funeraria.webp",
    fotoAlt: "Interior da capela do Memorial Costa.",
    veu: "rgba(10,11,10,0.80)",
    tinta: "#ebe8e2",
    unidades: ["funeraria", "memorias-4-patas", "memorial"],
  },
];

/** Emergência, sempre alcançável a partir da home. */
export const EMERGENCIA = {
  numero: "0800 000 4356",
  href: "tel:08000004356",
  rotulo: "Emergência 24h",
};

export const ABERTURA = {
  grupo: "Grupo Costa",
  local: "Taquari — RS",
  dica: "Escolha um lado",
};

/** Razão social e CNPJ — presentes na home para verificação (Meta) e nos rodapés. */
export const EMPRESA = {
  razaoSocial: "Costa Assistencial Ltda",
  cnpj: "25.529.733/0001-49",
};

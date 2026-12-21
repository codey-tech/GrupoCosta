// Conteúdo do Plano Costa.
//
// FONTE: a página anterior do site (material aprovado pelo cliente). Preços,
// número de dependentes, valores de auxílio funeral, taxa de adesão, rede
// credenciada e FAQ vieram todos de lá.
//
// ATENÇÃO — esta é a única página do site que VENDE. Preço errado aqui não é
// erro de texto, é problema comercial. Antes de qualquer publicação, confirme
// com o cliente: valores mensais, taxa de adesão, limites de dependentes e os
// valores do auxílio funeral. Não altere nenhum destes números por conta.
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const CONTATO = {
  central: "(51) 2129-4040",
  centralHref: "tel:+555121294040",
  emergencia: "0800 000 4356",
  emergenciaHref: "tel:08000004356",
  whatsappHref: whatsappLink(WHATSAPP_MESSAGES.plano),
};

export const REDES = {
  instagram: "https://www.instagram.com/planocosta/",
  facebook: "https://www.facebook.com/planocosta/",
};

/** Endereço do Plano — NÃO é o mesmo da Costa Ambulâncias. */
export const ENDERECO = {
  rua: "Rua Sete de Setembro, 2356",
  bairro: "Centro — Taquari/RS",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Rua+Sete+de+Setembro,+2356,+Centro,+Taquari+RS",
  mapaEmbed:
    "https://maps.google.com/maps?q=Rua+Sete+de+Setembro,+2356+-+Centro,+Taquari+-+RS&t=&z=16&ie=UTF8&iwloc=&output=embed",
};

/** Âncoras da navegação, na ordem em que aparecem na página. */
export const SECOES = [
  { id: "beneficios", nome: "Benefícios" },
  { id: "rede", nome: "Rede" },
  { id: "planos", nome: "Família" },
  { id: "faq", nome: "Dúvidas" },
  { id: "contato", nome: "Contato" },
];

/** Títulos e textos de abertura de cada seção. */
export const TEXTOS = {
  heroTitulo: ["Conectando você a", "cuidados de saúde de"],
  heroDestaque: "excelência.",
  heroResumo:
    "Planos assistenciais acessíveis e completos, com cobertura que vai além do essencial.",

  beneficiosTitulo: ["Nossos", "Benefícios"],

  redeRotulo: "Rede de Convênios",
  redeTitulo: "Estrutura de",
  redeDestaque: "Atendimento.",
  redeResumo:
    "Conexão direta com as principais instituições e profissionais de saúde da região.",

  planosRotulo: "Para você e sua família",
  planosTitulo: "Escolha sua",
  planosDestaque: "modalidade.",

  faqRotulo: "Dúvidas frequentes",
  faqTitulo: "Tudo o que você",
  faqDestaque: "precisa saber.",
  faqResumo:
    "Ainda tem alguma dúvida sobre os benefícios, coberturas ou como funciona a adesão ao Plano Costa?",

  contatoRotulo: "Fale conosco",
  contatoTitulo: "Estamos aqui",
  contatoDestaque: "por você.",
  contatoResumo:
    "Equipe especializada pronta para tirar suas dúvidas, agendar consultas e oferecer o suporte que sua família merece.",
};

export const TAXA_ADESAO = {
  valor: "R$ 49,99",
  detalhe: "taxa de adesão + proporcional ao mês na abertura",
};

/**
 * Os três planos.
 *
 * `comparaveis` são os campos que entram na matriz de comparação, na mesma
 * ordem para os três — é o que permite ler a tabela na horizontal e enxergar
 * a diferença. Não reordene um plano sem reordenar os outros.
 */
export const PLANOS = [
  {
    id: "topazio",
    nome: "Topázio",
    resumo: "Cuidado essencial para você e sua família",
    preco: "19,99",
    dependentes: 1,
    destaque: false,
    comparaveis: {
      pessoas: "1 + 1",
      pessoasDetalhe: "Titular + cônjuge, filho(a) ou pais",
      rede: "Rede local",
      redeDetalhe: "Convênios em Taquari",
      ambulancia: "Ambulância 24h",
      ambulanciaDetalhe: "Valores exclusivos para associados",
      funeral: "R$ 1.000,00",
    },
  },
  {
    id: "esmeralda",
    nome: "Esmeralda",
    resumo: "A proteção mais inteligente e procurada",
    preco: "39,99",
    dependentes: 4,
    destaque: true,
    comparaveis: {
      pessoas: "1 + 4",
      pessoasDetalhe: "Inclui sogros, sobrinhos e tios",
      rede: "Local + regional",
      redeDetalhe: "Cobertura expandida em toda a região",
      ambulancia: "Ambulância 24h gratuita",
      ambulanciaDetalhe: "Emergências no perímetro urbano",
      funeral: "R$ 3.000,00",
    },
  },
  {
    id: "diamante",
    nome: "Diamante",
    resumo: "Cuidado VIP para quem não abre mão do melhor",
    preco: "59,99",
    dependentes: 6,
    destaque: false,
    comparaveis: {
      pessoas: "1 + 6",
      pessoasDetalhe: "Família completa com máxima abrangência",
      rede: "Premium regional",
      redeDetalhe: "Prioridade absoluta em especialistas",
      ambulancia: "Ambulância 24h gratuita",
      ambulanciaDetalhe: "Emergências no perímetro urbano",
      funeral: "R$ 5.000,00",
    },
  },
];

/**
 * Linhas da matriz de comparação. A ordem aqui é a ordem da tabela.
 * `chave` bate com uma chave de `comparaveis`; `detalhe` é a segunda linha,
 * menor, que explica o valor.
 */
export const LINHAS_COMPARACAO = [
  { rotulo: "Pessoas cobertas", chave: "pessoas", detalhe: "pessoasDetalhe" },
  { rotulo: "Rede credenciada", chave: "rede", detalhe: "redeDetalhe" },
  { rotulo: "Ambulância", chave: "ambulancia", detalhe: "ambulanciaDetalhe" },
  { rotulo: "Auxílio funeral", chave: "funeral" },
];

/** O que vale para todos os planos — dito uma vez, fora da tabela. */
export const BENEFICIOS = [
  {
    titulo: "Medicina & hospitalar",
    itens: [
      "Acesso a internações hospitalares",
      "Tratamentos médicos especializados",
      "Atendimento humanizado e próximo",
    ],
  },
  {
    titulo: "Saúde integrada & exames",
    itens: [
      "Tratamentos odontológicos e profissionais de saúde",
      "Acesso a exames complementares",
      "Acesso a exames laboratoriais",
    ],
  },
  {
    titulo: "Cobertura & estrutura",
    itens: [
      "Acesso a ampla rede de convênios",
      "Ampla área de abrangência estadual",
      "Serviços de ambulância 24h",
    ],
  },
  {
    titulo: "Apoio & vantagens",
    itens: [
      "Equipamentos ortopédicos e hospitalares",
      "Acesso a descontos no comércio",
      "Auxílio funeral de até R$ 5.000",
    ],
  },
];

export const REDE_CIDADES = [
  "Taquari",
  "Lajeado",
  "Estrela",
  "Montenegro",
  "Venâncio Aires",
  "Porto Alegre",
  "Tabaí",
  "Teutônia",
];

export const REDE_CATEGORIAS = [
  {
    id: "hospitalar",
    titulo: "Hospitais e diagnóstico",
    resumo: "Amparo regional garantido com as principais instituições do Vale.",
    itens: [
      "Hospital São José (Taquari)",
      "Hospital Ouro Branco (Teutônia)",
      "Hospital Bruno Born (Lajeado)",
      "Clínica Diagnóstica (Taquari)",
      "Clínica EspaçoRad (Lajeado)",
      "Clínica Unimagem (Estrela)",
      "Laboratório Grams",
      "Laboratório Laborvida",
    ],
  },
  {
    id: "clinicas",
    titulo: "Especialidades clínicas",
    resumo: "Corpo clínico completo para acompanhamento e prevenção.",
    itens: [
      "Cardiologia",
      "Dermatologia",
      "Endocrinologia",
      "Gastroenterologia",
      "Ginecologia e Obstetrícia",
      "Hematologia",
      "Mastologia",
      "Neurologia",
      "Pediatria",
      "Pneumologia",
      "Psiquiatria",
      "Reumatologia",
    ],
  },
  {
    id: "cirurgia",
    titulo: "Cirurgia e trauma",
    resumo: "Intervenções cirúrgicas com profissionais de alta precisão.",
    itens: [
      "Ortopedia e Traumatologia",
      "Urologia",
      "Cirurgia Geral",
      "Cirurgia Plástica",
      "Cirurgia Pediátrica",
      "Coloproctologia",
      "Cirurgia Vascular",
      "Otorrinolaringologia",
      "Oftalmologia",
      "Medicina da Dor",
    ],
  },
  {
    id: "bemestar",
    titulo: "Saúde e bem-estar",
    resumo: "Cuidado multidisciplinar para qualidade de vida diária.",
    itens: [
      "Fisioterapia",
      "Psicologia",
      "Nutrição",
      "Fonoaudiologia",
      "Osteopatia e Pilates",
      "Acupuntura e Massoterapia",
      "Psicopedagogia",
      "Neuropsicologia",
    ],
  },
  {
    id: "odonto",
    titulo: "Odonto & imagem",
    resumo: "Tecnologia de ponta para laudos exatos e saúde bucal.",
    itens: [
      "Cirurgia Geral Odonto",
      "Ortodontia e Endodontia",
      "Bucomaxilofacial",
      "Ressonância Magnética",
      "Tomografia Computadorizada",
      "Ecografias e Mamografia",
      "Endoscopia Digestiva",
      "Radiografias (RX)",
    ],
  },
];

export const FAQS = [
  {
    p: "Quando poderei acessar os benefícios do Plano Costa?",
    r: "Imediatamente após aderir ao plano. Não há carência para começar a utilizar os serviços com planos familiares. 30 dias após a adesão no caso do plano individual.",
  },
  {
    p: "A ambulância 24h possui algum custo?",
    r: "A nossa ambulância é totalmente gratuita exclusivamente para casos de emergência ocorridos dentro do perímetro urbano de Taquari para clientes dos planos familiares.",
  },
  {
    p: "Como funciona a locação de equipamentos?",
    r: "Clientes têm acesso facilitado e valores especiais para locação de itens como andadores, cadeiras de rodas, camas hospitalares, muletas e nebulizadores.",
  },
  {
    p: "Onde o plano oferece cobertura?",
    r: "Nossa rede de parceiros abrange diversas cidades, incluindo Taquari, Lajeado, Estrela, Montenegro, Venâncio Aires, Porto Alegre, Tabaí, Teutônia.",
  },
];

/**
 * "Monte sua família" — quem pode entrar como dependente, tirado do que os
 * próprios planos dizem: o Topázio cobre "cônjuge, filho(a) ou pais"; o
 * Esmeralda "inclui sogros, sobrinhos e tios"; o Diamante é a "família
 * completa". `ampliado` marca quem só entra a partir do Esmeralda.
 */
export const MEMBROS = [
  { id: "conjuge", nome: "Cônjuge", max: 1, ampliado: false },
  { id: "filhos", nome: "Filhos", max: 6, ampliado: false },
  { id: "pais", nome: "Pais", max: 2, ampliado: false },
  { id: "sogros", nome: "Sogros", max: 2, ampliado: true },
  { id: "sobrinhos", nome: "Sobrinhos", max: 6, ampliado: true },
  { id: "tios", nome: "Tios", max: 6, ampliado: true },
];

/**
 * O plano que a empresa quer vender: o Esmeralda, mesmo para quem vai usar
 * sozinho, por causa dos benefícios (ambulância gratuita, auxílio funeral
 * maior, rede regional). É ele que o hero destaca e que o simulador indica
 * até 4 dependentes.
 */
export const PLANO_FOCO = "esmeralda";

/**
 * Plano indicado para uma família.
 *
 * Até 4 dependentes: o Esmeralda (decisão comercial — ver PLANO_FOCO). De 5 a
 * 6: o Diamante, o único que cabe. Mais de 6 não cabe em nenhum: devolve
 * `plano: null` e a página manda falar com a central.
 *
 * `alternativa` é o Topázio quando ele também serviria (até 1 dependente,
 * sem sogros/sobrinhos/tios). A página mostra isso numa linha discreta —
 * esconder a opção mais barata seria enganar quem só precisa do básico.
 */
export function planoIndicado(contagem) {
  const total = MEMBROS.reduce((t, m) => t + (contagem[m.id] || 0), 0);
  const ampliado = MEMBROS.some((m) => m.ampliado && contagem[m.id] > 0);
  const porId = (id) => PLANOS.find((p) => p.id === id);
  const foco = porId(PLANO_FOCO);
  const topazio = porId("topazio");
  const diamante = porId("diamante");

  let plano = null;
  if (total <= foco.dependentes) plano = foco;
  else if (total <= diamante.dependentes) plano = diamante;

  const alternativa =
    plano === foco && total <= topazio.dependentes && !ampliado ? topazio : null;
  return { plano, total, alternativa };
}

/** "39,99" → 39.99 */
const valor = (preco) => parseFloat(preco.replace(".", "").replace(",", "."));
const reais = (n) =>
  n.toLocaleString("pt-BR", { minimumFractionDigits: 2, maximumFractionDigits: 2 });

/**
 * O argumento do Esmeralda, montado só com números que já estão nos planos:
 * quanto custa a mais que o Topázio e quantas vezes o auxílio funeral é
 * maior. Se os preços mudarem em PLANOS, isto acompanha sozinho.
 */
export function argumentoFoco() {
  const foco = PLANOS.find((p) => p.id === PLANO_FOCO);
  const base = PLANOS.find((p) => p.id === "topazio");
  const diferenca = valor(foco.preco) - valor(base.preco);
  const funeralFoco = valor(foco.comparaveis.funeral.replace("R$", "").trim());
  const funeralBase = valor(base.comparaveis.funeral.replace("R$", "").trim());
  const vezes = funeralBase ? Math.round((funeralFoco / funeralBase) * 10) / 10 : null;
  return {
    plano: foco,
    diferenca: reais(diferenca),
    vezesFuneral: vezes,
    // Os três pontos que o Esmeralda tem e o Topázio não, em formato curto
    // (número + rótulo) para caber lado a lado. A condição da ambulância NÃO
    // some: vai em `nota`, que a página mostra embaixo — "gratuita" sem
    // "em emergências no perímetro urbano" seria prometer mais do que o
    // plano dá.
    destaques: [
      {
        valor: (foco.comparaveis.ambulancia.match(/\d+h/) || ["24h"])[0],
        rotulo: "Ambulância gratuita*",
      },
      {
        valor: foco.comparaveis.funeral.replace(/,00$/, ""),
        rotulo: "Auxílio funeral",
      },
      {
        valor: "Regional",
        rotulo: `Rede ${foco.comparaveis.rede.toLowerCase()}`,
      },
    ],
    nota: `*${foco.comparaveis.ambulanciaDetalhe}.`,
  };
}

/**
 * Cidades da área de abrangência com coordenadas reais (graus decimais),
 * para o mapa esquemático da rede. Taquari é a sede.
 */
export const MAPA_CIDADES = [
  { nome: "Taquari", lat: -29.7997, lon: -51.8644, sede: true },
  { nome: "Lajeado", lat: -29.4669, lon: -51.9614, rotulo: "esquerda" },
  { nome: "Estrela", lat: -29.5019, lon: -51.9603, rotulo: "abaixo-esquerda" },
  { nome: "Teutônia", lat: -29.4483, lon: -51.8044 },
  { nome: "Venâncio Aires", lat: -29.6143, lon: -52.1932 },
  { nome: "Tabaí", lat: -29.643, lon: -51.683 },
  { nome: "Montenegro", lat: -29.6884, lon: -51.4613 },
  { nome: "Porto Alegre", lat: -30.0346, lon: -51.2177 },
];

// Conteúdo da Funerária Costa.
//
// FONTES: catálogo oficial "Memórias e Homenagens" (Grupo Costa, jan/2025),
// o material de divulgação do Memórias de 4 Patas e o Instagram oficial
// @funeraria.costa (frases de marca, dez/2026 — ver IDENTIDADE abaixo).
// Nada aqui deve ser inventado — se não está numa dessas fontes, não entra.
//
// A filial de Nova Santa Rita foi confirmada pelo cliente (21/dez/2026). O
// endereço vem da página que a bio do Instagram linka
// (vivernovasantarita.com.br/p/funeraria).
//
// Correções do diretor (Maicon, 22/dez/2026): são 31 anos, não 30; telefone
// de Taquari (51) 99721-1151 e de Nova Santa Rita (51) 99635-2070; existe
// também o Memorial de Nova Santa Rita.
import {
  whatsappLink,
  WHATSAPP_MESSAGES,
  WHATSAPP_FUNERARIA,
} from "@/lib/whatsapp";

/**
 * Os dois canais têm papéis distintos e NÃO devem ser trocados:
 * o 0800 é a linha de voz, o 98121-1131 responde só por WhatsApp.
 * Nunca ligue o número do WhatsApp num `href="tel:"`.
 */
export const CONTATO = {
  // Linha principal de voz, gratuita, 24h.
  tel0800: "0800 000 4356",
  tel0800Href: "tel:08000004356",
  // Só WhatsApp — este número não atende ligação.
  whatsappNumero: "(51) 98121-1131",
  whatsapp: WHATSAPP_FUNERARIA,
  whatsappHref: whatsappLink(WHATSAPP_MESSAGES.funeraria, WHATSAPP_FUNERARIA),
};

/**
 * Frases do catálogo, inteiras. A primeira é a assinatura da marca; as
 * outras duas são a apresentação da empresa. "Há 31 anos" foi corrigido pelo
 * diretor (o catálogo dizia 30). NUNCA converta em ano de fundação ("desde
 * 1995" já foi inventado aqui) — o número envelhece, o ano não seria fonte.
 */
export const FRASE_MARCA = "Estamos ao seu lado em todos os momentos.";

// Texto do catálogo; atualizados os anos (31, pelo diretor em 22/dez/2026) e
// a lista de filiais (Nova Santa Rita, confirmada em 21/dez/2026).
export const APRESENTACAO = [
  "A Funerária Costa está há 31 anos no mercado, oferecendo serviços funerários com excelência, respeito e dedicação.",
  "Com matriz em Taquari e filiais em Tabaí e Nova Santa Rita, nossa missão é proporcionar apoio e cuidado em momentos difíceis, garantindo homenagens dignas e personalizadas para os entes queridos.",
];

/**
 * Frases de marca tiradas, palavra por palavra, dos posts e da bio do
 * Instagram @funeraria.costa. São a voz da própria empresa: não reescreva.
 *
 * - `titulo`/`contra`: post "Cada história é única." (título pesado em
 *   caixa-alta + contralinha leve em itálico, como no post).
 * - `bio`: a primeira linha da bio do perfil.
 * - `coroas`: fecho do post da floricultura, em itálico dourado no original.
 */
export const IDENTIDADE = {
  titulo: ["Cada", "história", "é única"],
  contra: ["E cada homenagem", "também merece ser."],
  bio: "Cuidando de sua família nos momentos mais difíceis.",
  coroas: "Sua demonstração de carinho faz diferença para quem fica.",
};

export const ATENDIMENTO_24H =
  "Atendimento humanizado disponível 24 horas por dia, todos os dias da semana.";

/** Navegação do topo. `id` precisa bater com o id da <section>. */
export const SECOES = [
  { id: "funeraria", nome: "A Funerária" },
  { id: "servicos", nome: "Serviços" },
  { id: "estrutura", nome: "Estrutura" },
  { id: "coroas", nome: "Coroas" },
  { id: "contato", nome: "Contato" },
];

export const UNIDADES = [
  {
    cidade: "Taquari",
    tipo: "Matriz",
    endereco: "Rua 14 de Julho, 30",
    referencia: "Em frente ao Hospital São José",
    telefone: "(51) 99721-1151",
    telefoneHref: "tel:+5551997211151",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Rua+14+de+Julho,+30,+Taquari+RS",
  },
  {
    cidade: "Tabaí",
    tipo: "Filial",
    endereco: "R. Vinte e Oito de Dezembro, 333",
    referencia: null,
    telefone: null,
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Rua+Vinte+e+Oito+de+Dezembro,+333,+Tabaí+RS",
  },
  {
    cidade: "Nova Santa Rita",
    tipo: "Filial",
    endereco: "Rua Dr. Lourenço Zaccaro, 1091",
    referencia: null,
    // O diretor passou "51 9635-2070", com um 9 a menos; a placa da fachada
    // (foto da sede no Instagram) traz 51 99635-2070, que é o formato de
    // celular. Confirmar se ficar alguma dúvida.
    telefone: "(51) 99635-2070",
    telefoneHref: "tel:+5551996352070",
    mapsHref:
      "https://www.google.com/maps/search/?api=1&query=Rua+Dr.+Lourenço+Zaccaro,+1091,+Nova+Santa+Rita+RS",
  },
];

/**
 * Serviços — o que a funerária faz.
 *
 * Substitui o antigo capítulo de urnas: a família que chega aqui precisa saber
 * o que está coberto, não escolher modelo de urna. Cada item vem da linha de
 * serviços e do cerimonial descritos no catálogo.
 */
export const CUIDADOS = [
  {
    titulo: "Translado",
    nota: "Frota própria",
    foto: "/funeraria/frota.webp",
    alt: "Dois veículos brancos da frota de translado da Funerária Costa.",
    contain: true,
    texto:
      "Veículos adequados às necessidades de cada situação, garantindo dignidade e respeito em todos os momentos.",
  },
  {
    titulo: "Cerimonial",
    nota: "Preparação e condução",
    texto:
      "Preparação e organização de todo o cerimonial, do primeiro ao último momento da despedida.",
  },
  {
    titulo: "Organização de velórios",
    nota: "Memorial Costa",
    foto: "/funeraria/memorial-costa.webp",
    alt: "Interior da capela do Memorial Costa, com poltronas e cruz iluminada.",
    texto:
      "Condução do velório em capela preparada para receber quem vem se despedir.",
  },
  {
    titulo: "Sepultamento",
    nota: "Condução completa",
    texto:
      "Condução do sepultamento, do preparo à despedida, com o acompanhamento da equipe em cada etapa.",
  },
  {
    titulo: "Cremação",
    nota: "Urnas cinerárias",
    foto: "/funeraria/urnas-cremacao.webp",
    alt: "Urnas cinerárias de madeira em uma prateleira.",
    texto:
      "Cremação com acompanhamento da família e urna cinerária para guardar as cinzas de quem se foi.",
  },
  {
    titulo: "Documentação",
    nota: "Apoio completo",
    texto:
      "Apoio na obtenção dos documentos necessários, para que a burocracia não chegue até a família.",
  },
  {
    titulo: "Serviço de copa",
    nota: "Durante o velório",
    foto: "/funeraria/copa.webp",
    alt: "Copa com bancada, xícaras, cesta de biscoitos e sucos, e máquina de café.",
    texto:
      "Copa disponível ao longo de toda a cerimônia, para a família e para quem vem prestar homenagem.",
  },
  {
    titulo: "Coroas e ornamentações",
    nota: "Flores naturais",
    foto: "/funeraria/flores.webp",
    alt: "Rosas brancas e vermelhas de uma ornamentação.",
    texto:
      "Coroas, corbélias e ornamentação montadas com flores naturais e fita personalizada de homenagem.",
  },
];

/**
 * As coroas do catálogo, com as fotos extraídas dele.
 *
 * O catálogo fala em "fita personalizada de homenagem": o compositor da
 * página monta o texto da fita e manda o pedido pelo WhatsApp. Sem preço e
 * sem prazo de entrega — nenhum dos dois está em fonte alguma.
 */
export const COROAS = [
  {
    nome: "Crisântemos e Gérberas",
    src: "/funeraria/coroa-crisantemos-gerberas.webp",
  },
  {
    nome: "Gérberas e Astromélias",
    src: "/funeraria/coroa-gerberas-astromelias.webp",
  },
  { nome: "Crisântemos", src: "/funeraria/coroa-crisantemos.webp" },
  { nome: "Rosas", src: "/funeraria/coroa-rosas.webp" },
  { nome: "Gérberas", src: "/funeraria/coroa-gerberas.webp" },
  { nome: "Corbélias", src: "/funeraria/coroa-corbelias.webp" },
];

/** Limite de caracteres da frase da fita, para caber numa faixa legível. */
export const FITA_MAX = 48;

/** Mensagem do pedido de coroa, montada só com o que a pessoa escreveu. */
export function mensagemCoroa({ coroa, homenageado, frase, remetente }) {
  const linhas = [
    "Olá! Vim pelo site da Funerária Costa e gostaria de encomendar uma coroa de flores.",
    "",
    `Coroa: ${coroa}`,
  ];
  if (homenageado) linhas.push(`Em homenagem a: ${homenageado}`);
  if (frase) linhas.push(`Frase da fita: ${frase}`);
  if (remetente) linhas.push(`De: ${remetente}`);
  return linhas.join("\n");
}

/**
 * A estrutura própria da Funerária Costa.
 * O Memorial da Paz NÃO entra aqui: é do Grupo Costa e tem página própria.
 */
export const ESTRUTURAS = [
  {
    n: "01",
    titulo: "Memorial Costa",
    tipo: "Capela",
    texto:
      "A Funerária Costa disponibiliza também o Memorial Costa, uma capela acolhedora e preparada para proporcionar conforto e tranquilidade às famílias durante o cerimonial.",
    src: "/funeraria/memorial-costa.webp",
    alt: "Interior da capela do Memorial Costa, com poltronas, cruz iluminada e revestimento em madeira.",
  },
  {
    n: "02",
    titulo: "Memorial de Nova Santa Rita",
    tipo: "Memorial",
    // Confirmado pelo diretor (22/dez/2026). Só o nome: sem texto e sem foto
    // até chegarem — o componente cai no placeholder.
    texto: null,
    src: null,
    alt: "Memorial de Nova Santa Rita.",
    pendente: "Foto e descrição a confirmar com o cliente",
  },
  {
    n: "03",
    titulo: "Memorial Faxinal dos Pacheco",
    tipo: "Capela",
    // SEM TEXTO DESCRITIVO ATÉ O CLIENTE CONFIRMAR. Não escreva aqui o que a
    // capela "oferece" — nada sobre ela foi confirmado além do nome e do
    // distrito. Falta a foto: `src: null` faz o componente cair no placeholder.
    texto: null,
    src: null,
    alt: "Memorial Faxinal dos Pacheco.",
    pendente: "Foto e descrição a confirmar com o cliente",
  },
  {
    n: "04",
    titulo: "Veículos para translado",
    tipo: "Frota",
    texto:
      "Veículos para translado adequados às necessidades de cada situação, garantindo dignidade e respeito em todos os momentos.",
    src: "/funeraria/frota.webp",
    alt: "Dois veículos brancos da frota de translado da Funerária Costa.",
    contain: true,
  },
];

/**
 * As frentes que têm página própria.
 *
 * São coisas distintas: um cemitério e um serviço de cremação pet. Não as
 * numere nem as apresente como um par de opções equivalentes — cada uma é uma
 * porta para outro lugar. A autoria (Grupo Costa / Funerária Costa) vive
 * dentro do texto, em frase corrida: como etiqueta solta não dizia nada a
 * quem está lendo.
 *
 * Aqui só cabe a apresentação. Não detalhe serviço nem preço neste bloco.
 */
export const MEMORIAIS = [
  {
    marca: "Memorial da Paz",
    tipo: "Cemitério ecumênico",
    texto:
      "Do Grupo Costa, o Memorial da Paz é um empreendimento ecumênico com um novo conceito de acolher a saudade. Administrado com respeito e cuidado, proporciona um ambiente sereno para homenagens e despedidas.",
    href: "/memorial",
    cta: "Conhecer o Memorial da Paz",
    src: "/funeraria/memorial-paz.webp",
    alt: "Jardim do Memorial da Paz, com muro de nichos florido, banco e vegetação.",
  },
  {
    marca: "Memórias de 4 Patas",
    tipo: "Cremação pet",
    texto:
      "O serviço de cremação pet da Funerária Costa. Todo o amor e cuidado que o seu Pet merece — cuidamos de todos os detalhes para que as lembranças do seu companheiro sejam eternizadas.",
    frase: "Porque o amor não tem fim, ele se transforma em memória.",
    href: "/memorias-4-patas",
    cta: "Conhecer o Memórias de 4 Patas",
    src: null,
  },
];

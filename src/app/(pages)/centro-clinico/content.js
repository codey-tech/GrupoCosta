// Conteúdo do Centro Clínico Costa.
//
// FONTE: a página anterior, que estava em produção (ver
// `_anterior/centro-clinico-page.jsx`). Só o que era informação foi trazido:
// textos de apresentação, estrutura, exames, corpo clínico, modalidades e
// endereço.
//
// FICOU DE FORA de propósito:
//  · "+10 Especialidades" — o corpo clínico listado tem 9 especialidades.
//  · Adjetivos de vitrine sem dado ("altamente capacitados", "tecnologia
//    médica confiável").
//
// Dra. Thereana, Dermatologia, foto /profissionais/thereana.webp: incluída
// em 22/dez/2026 a pedido do cliente. O sobrenome não foi informado.
import { whatsappLink, WHATSAPP_MESSAGES } from "@/lib/whatsapp";

export const CONTATO = {
  whatsappNumero: "(51) 2129-4040",
  whatsappHref: whatsappLink(WHATSAPP_MESSAGES.centroClinico),
  endereco: "Rua Sete de Setembro, 2356 — Centro",
  cidade: "Taquari — RS",
  mapsHref:
    "https://www.google.com/maps/search/?api=1&query=Rua+Sete+de+Setembro,+2356,+Taquari+RS",
};

export const ABERTURA = {
  selo: "Atendimento humanizado",
  titulo: ["Cuidar de você é a", "nossa prioridade."],
};

export const MANIFESTO =
  "Nós acreditamos que a saúde não se resume apenas a tratar sintomas, mas a acolher pessoas. No Centro Clínico Costa, a tecnologia, o cuidado e o conforto andam sempre juntos para garantir o seu bem-estar.";

export const HISTORIA = [
  "O Centro Clínico Costa nasceu com a missão de oferecer atendimento de saúde humanizado e de qualidade para toda a família. Com uma equipe qualificada e diversas especialidades, estamos sempre próximos de você, cuidando do que mais importa: a sua saúde.",
  "Além disso, somos um espaço moderno que oferece salas para médicos autônomos trabalharem com autonomia e conforto, promovendo um ambiente colaborativo e profissional.",
];

export const ESTRUTURA = [
  {
    n: "3",
    nome: "Consultórios",
    texto:
      "Ambientes modernos projetados para o seu acolhimento e bem-estar.",
  },
  {
    n: "1",
    nome: "Sala técnica",
    texto: "Sala de exames equipada para avaliações complementares.",
  },
];

/** Fotos dos ambientes, na ordem da galeria da Estrutura. */
export const AMBIENTES = [
  {
    foto: "/clinica/consultorio1.webp",
    legenda: "Consultório",
    alt: "Consultório do Centro Clínico Costa, com mesa oval, poltronas e luz indireta.",
  },
  {
    foto: "/clinica/consultorio2.webp",
    legenda: "Consultório",
    alt: "Consultório com mesa oval, maca e parede iluminada em forma de nuvem.",
  },
  {
    foto: "/clinica/exames.webp",
    legenda: "Sala técnica",
    alt: "Sala técnica com esteira ergométrica e estação de exames.",
  },
];

/** Fotos de apoio. `parede` é a versão em alta da parede do Grupo Costa. */
export const FOTOS = {
  recepcao: {
    src: "/clinica/clinica.webp",
    alt: "Recepção do Centro Clínico Costa, com balcão curvo, teto com sanca iluminada e planta.",
  },
  parede: {
    src: "/profissionais/hero2.webp",
    alt: "Parede vazada da recepção, com o nome Grupo Costa iluminado num nicho.",
  },
  porta: {
    src: "/clinica/hero1.webp",
    alt: "Porta de vidro com o nome Centro Clínico gravado na vertical.",
  },
  fachada: {
    src: "/clinica/fachada.webp",
    alt: "Fachada do Centro Clínico Costa ao entardecer, com as luzes acesas.",
  },
};

export const EXAMES = [
  "ECG",
  "Teste Ergométrico",
  "Holter",
  "MAPA",
  "Espirometria",
  "Eletroencefalograma (Vigília)",
];

/** Modalidades de atendimento, como estavam na página anterior. */
export const MODALIDADES = ["Particular", "Plano Costa"];

export const PROFISSIONAIS = [
  { nome: "Dr. Anderson Silveira", especialidade: "Clínica Geral", foto: "/profissionais/anderson.webp" },
  { nome: "Dra. Lívia Morsch", especialidade: "Otorrinolaringologia", foto: "/profissionais/livia.webp" },
  { nome: "Dr. Giuliano Chagas", especialidade: "Traumatologia e Ortopedia", foto: "/profissionais/giuliano.webp" },
  { nome: "Dra. Mariana Bellonci", especialidade: "Endocrinologia", foto: "/profissionais/mariana.webp" },
  { nome: "Dr. Guilherme Vogt", especialidade: "Cardiologia", foto: "/profissionais/guilherme.webp" },
  { nome: "Dra. Jessica Litran", especialidade: "Ginecologia", foto: "/profissionais/jessica.webp" },
  { nome: "Dra. Caroline Luchese", especialidade: "Neurologia", foto: "/profissionais/caroline.webp" },
  { nome: "Dr. Luiz Augusto", especialidade: "Psiquiatria", foto: "/profissionais/luiz.webp" },
  { nome: "Dra. Thereana", especialidade: "Dermatologia", foto: "/profissionais/thereana.webp" },
];

/** Preferência de horário de quem pede — não é agenda da clínica. */
export const PERIODOS = ["Manhã", "Tarde", "Tanto faz"];

/**
 * Mensagem do pedido de consulta. Vai para o WhatsApp geral; a recepção
 * confirma horário por lá. Só entra o que a pessoa preencheu.
 */
export function mensagemPedido({ tipo, item, modalidade, periodo, nome }) {
  const linhas = [
    "Olá! Vim pelo site e gostaria de agendar no Centro Clínico Costa.",
    "",
  ];
  if (tipo === "consulta" && item) {
    linhas.push(`Consulta: ${item.especialidade} — ${item.nome}`);
  } else if (tipo === "exame" && item) {
    linhas.push(`Exame: ${item}`);
  }
  if (modalidade) linhas.push(`Atendimento: ${modalidade}`);
  if (periodo && periodo !== "Tanto faz") linhas.push(`Prefiro: ${periodo.toLowerCase()}`);
  if (nome) linhas.push(`Meu nome: ${nome}`);
  return linhas.join("\n");
}

/** Fotos da vitrine do hero, na ordem em que passam. `legenda` é o nome do
 * ambiente, só descritivo. */
export const VITRINE = [
  { src: "/clinica/clinica.webp", legenda: "Recepção", alt: "Recepção com balcão curvo, sanca iluminada e planta." },
  { src: "/clinica/consultorio1.webp", legenda: "Consultório", alt: "Consultório com mesa oval, poltronas e luz indireta." },
  { src: "/clinica/exames.webp", legenda: "Sala técnica", alt: "Sala técnica com esteira ergométrica e estação de exames." },
  { src: "/clinica/consultorio2.webp", legenda: "Consultório", alt: "Consultório com parede iluminada em forma de nuvem." },
  { src: "/clinica/hero1.webp", legenda: "Entrada", alt: "Porta de vidro com o nome Centro Clínico gravado na vertical." },
  { src: "/clinica/fachada.webp", legenda: "Fachada", alt: "Fachada do Centro Clínico Costa ao entardecer, com as luzes acesas." },
];

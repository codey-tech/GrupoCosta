// Política de Privacidade do site institucional do Grupo Costa.
//
// FONTE: o que o próprio código coleta e transmite — formulários que montam
// mensagens de WhatsApp (adesão ao Plano em `plano/AdesaoModal.jsx`, pedido
// de consulta em `centro-clinico/Pedido.jsx`, coroas da Funerária e nome do
// pet no Memórias de 4 Patas), banner de cookies, Google Analytics / Vercel
// Analytics, mapas do Google carregados só a pedido e links `wa.me`.
// Desde dez/2026 o site NÃO grava formulário em banco nenhum (o Supabase e o
// painel interno saíram). Se isso voltar, esta política precisa voltar junto. Controladora e endereço vêm de `src/lib/schema.js`.
// Canais de contato são os já usados no site. Nada aqui é inventado: sem DPO,
// sem e-mail exclusivo de privacidade, sem prazo de retenção.

export const POLITICA = {
  titulo: "Política de Privacidade",
  atualizadoEm: "18 de dezembro de 2026",
  intro:
    "Esta política descreve quais dados pessoais o site grupocosta.online coleta, para que são usados e como você pode pedir acesso, correção ou exclusão. Ela vale para as páginas do Grupo Costa: Plano Costa, Centro Clínico Costa, Costa Ambulâncias, Funerária Costa, Memórias de 4 Patas e Memorial da Paz.",
  secoes: [
    {
      titulo: "Quem controla os dados",
      paragrafos: [
        "A controladora é a Costa Plano de Assistência Familiar e Empresarial Ltda, CNPJ 08.070.693/0001-09, com endereço na Rua Sete de Setembro, 2356, Centro, Taquari/RS, CEP 95860-000.",
        "O site reúne as unidades do Grupo Costa. Os dados que você manda pelo WhatsApp a partir do site são tratados por essa empresa para atender a solicitação feita.",
      ],
    },
    {
      titulo: "Quais dados coletamos",
      paragrafos: [
        "Você não precisa criar conta para navegar. O site não grava em servidor nenhum o que você digita nos formulários.",
        "Os formulários do site — adesão ao Plano Costa (nome, cidade, plano e número de dependentes), pedido de consulta ou exame no Centro Clínico Costa (especialidade ou exame, modalidade, período e nome), pedido de coroa da Funerária Costa (coroa, homenageado, frase da fita e remetente) e o nome do pet no Memórias de 4 Patas — apenas montam uma mensagem e abrem o WhatsApp. O texto só é enviado se você tocar em enviar no aplicativo, e chega à unidade como qualquer mensagem de WhatsApp.",
        "Na navegação, se você aceitar cookies de medição: informações técnicas de uso do site (páginas visitadas, dispositivo, origem da visita e cidade aproximada), por meio do Google Analytics e do Vercel Analytics.",
        "Quando você clica em um botão de WhatsApp, a conversa acontece no aplicativo da Meta. O site só abre o link; o conteúdo da conversa não fica armazenado neste site. O texto pré-preenchido vai no endereço do link, por isso os formulários não pedem CPF nem outros documentos.",
        "Os mapas do Google só são carregados quando você toca em \"Ver mapa aqui\". Antes disso, nenhuma requisição é feita ao Google Maps.",
      ],
    },
    {
      titulo: "Para que usamos",
      paragrafos: [
        "As mensagens enviadas pelo WhatsApp servem para atender o pedido feito: adesão ao plano, agendamento, encomenda de coroa ou informação.",
        "Os dados de medição, só se você aceitar, servem para entender como o site é usado e melhorar as páginas. Recusar não impede a navegação nem o envio dos formulários.",
      ],
    },
    {
      titulo: "Com quem compartilhamos",
      paragrafos: [
        "Se você aceitar cookies de medição, o Google (Analytics) e a Vercel (Analytics) recebem dados de navegação.",
        "Se você clicar em WhatsApp, Instagram ou Facebook, passa a tratar com a Meta nesses serviços.",
        "Se você tocar em \"Ver mapa aqui\", o Google (Maps) recebe a visita ao mapa.",
        "Não vendemos dados pessoais. Não há pagamento online neste site.",
      ],
    },
    {
      titulo: "Cookies",
      paragrafos: [
        "O site guarda no seu navegador a escolha do banner de cookies (aceitar ou recusar). Isso é necessário para lembrar a decisão.",
        "Cookies e ferramentas de medição de audiência só são carregados depois que você aceita. Você pode recusar no banner. Para mudar a escolha depois, limpe os dados deste site no navegador e recarregue a página.",
      ],
    },
    {
      titulo: "Seus direitos",
      paragrafos: [
        "Nos termos da Lei Geral de Proteção de Dados (Lei nº 13.709/2018), você pode pedir confirmação de tratamento, acesso, correção, anonimização, portabilidade, informação sobre compartilhamentos, oposição e exclusão dos dados que nos enviou, quando couber.",
        "Para exercer esses direitos, fale com a central pelo (51) 2129-4040 ou pelo WhatsApp do número geral do Grupo Costa. Em emergência, o 0800 000 4356 permanece disponível; pedidos de privacidade devem ir à central, não à linha de emergência.",
      ],
    },
    {
      titulo: "Dependentes e menores",
      paragrafos: [
        "A adesão pelo site informa apenas quantos dependentes haverá. Os dados de cada dependente, inclusive de menores, são tratados na conversa com a central, por quem tem autorização para informá-los.",
      ],
    },
    {
      titulo: "Atualizações",
      paragrafos: [
        "Se esta política mudar, a data no topo da página será atualizada. O uso do site após a alteração significa que a versão vigente passou a valer para aquele uso.",
      ],
    },
  ],
};

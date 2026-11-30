// =====================================================================
// IZABEL KARINE · LASH DESIGN — Configuração do site
// Edite aqui textos, preços, fotos, dúvidas frequentes e contatos.
// Não é preciso mexer em nenhum outro arquivo do site.
// =====================================================================

// Dados gerais da marca
export const site = {
  name: "Izabel Karine",
  role: "Lash Design",
  url: "https://izabelkarine.com.br",
};

// Textos do link de compartilhamento (WhatsApp, Instagram)
export const meta = {
  title: "Izabel Karine · Lash Design — Cílios e Sobrancelhas",
  description:
    "Cílios e sobrancelhas com atendimento personalizado, preciso e acolhedor. Agende seu horário pelo WhatsApp.",
};

// WhatsApp: número com DDI + DDD, apenas dígitos (ex.: 5511999999999)
export const whatsapp = {
  number: "557188403481",
  defaultMessage: "Olá! Vi seu portfólio e gostaria de agendar um horário.",
};

export function whatsappLink(message) {
  const text = message || whatsapp.defaultMessage;
  return `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(text)}`;
}

// Menu do topo
export const nav = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre", href: "#sobre" },
  { label: "Galeria", href: "#galeria" },
  {
    label: "Serviços",
    children: [
      { label: "Pacotes", href: "#pacotes" },
      { label: "Cursos", href: "#cursos" },
    ],
  },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Contato", href: "#contato" },
];

// Início da página (destaque)
export const hero = {
  logo: "logos/logo-escuro-principal-transparente.png",
  headline: "Cuidado que realça o que há de mais bonito em você.",
  accentWord: "bonito",
  subline:
    "Cílios e sobrancelhas com atendimento personalizado, preciso e acolhedor.",
  cta: "Agendar pelo WhatsApp",
  secondaryCta: { label: "Ver pacotes", href: "#pacotes" },
  note: "Atendimento com hora marcada",
};

// Seção "Sobre mim"
export const about = {
  overline: "Sobre mim",
  title: "Beleza que nasce do cuidado",
  photos: [
    "/fotos/izabel/1.jpg",
    "/fotos/izabel/2.jpg",
    "/fotos/izabel/3.jpeg",
  ],
  alt: "Izabel Karine, lash designer",
  lead: "Beleza também é uma forma de cuidado: cada atendimento deve ser um momento de pausa, atenção e valorização pessoal.",
  paragraphs: [
    "Atendimento personalizado, preciso e acolhedor, unindo técnica, delicadeza e atenção aos detalhes.",
    "Resultados que respeitam os traços e a identidade de cada cliente.",
  ],
  values: [
    {
      name: "Elegância",
      description: "Sofisticação em cada detalhe do atendimento.",
    },
    {
      name: "Acolhimento",
      description: "Um espaço para você pausar e se sentir em casa.",
    },
    {
      name: "Confiança",
      description: "Técnica segura, produtos de qualidade e transparência.",
    },
    {
      name: "Naturalidade",
      description: "Resultados que realçam os seus traços, sem exageros.",
    },
  ],
};

// Galeria de trabalhos — cada modelo corresponde a uma pasta
// "fotos/trabalhos/{id}/" e "photos" lista as fotos dessa pasta (capa = primeira).
export const gallery = {
  overline: "Portfólio",
  title: "Galeria de trabalhos",
  models: [
    {
      id: "volume-brasileiro",
      name: "Volume Brasileiro",
      photos: [
        "/fotos/trabalhos/volume-brasileiro/1.jpeg",
        "/fotos/trabalhos/volume-brasileiro/2.jpeg",
        "/fotos/trabalhos/volume-brasileiro/3.jpeg",
        "/fotos/trabalhos/volume-brasileiro/4.jpeg",
        "/fotos/trabalhos/volume-brasileiro/5.jpeg",
      ],
    },
    {
      id: "volume-brasileiro-marrom",
      name: "Volume Brasileiro Marrom",
      photos: [
        "/fotos/trabalhos/volume-brasileiro-marrom/1.jpeg",
        "/fotos/trabalhos/volume-brasileiro-marrom/2.jpeg",
        "/fotos/trabalhos/volume-brasileiro-marrom/3.jpeg",
        "/fotos/trabalhos/volume-brasileiro-marrom/4.jpeg",
      ],
    },
    {
      id: "volume-americano",
      name: "Volume Americano",
      photos: [
        "/fotos/trabalhos/volume-americano/1.jpeg",
        "/fotos/trabalhos/volume-americano/2.jpeg",
        "/fotos/trabalhos/volume-americano/3.jpeg",
        "/fotos/trabalhos/volume-americano/4.jpeg",
        "/fotos/trabalhos/volume-americano/5.jpeg",
      ],
    },
    {
      id: "fox-eyes",
      name: "Fox Eyes",
      photos: [
        "/fotos/trabalhos/fox-eyes/1.jpeg",
        "/fotos/trabalhos/fox-eyes/2.jpeg",
        "/fotos/trabalhos/fox-eyes/3.jpeg",
        "/fotos/trabalhos/fox-eyes/4.jpeg",
      ],
    },
    {
      id: "mega-volume",
      name: "Mega Volume",
      photos: [
        "/fotos/trabalhos/mega-volume/1.jpeg",
        "/fotos/trabalhos/mega-volume/2.jpeg",
        "/fotos/trabalhos/mega-volume/3.jpeg",
      ],
    },
    {
      id: "micropigmentacao",
      name: "Micropigmentação",
      photos: [
        "/fotos/trabalhos/micropigmentacao/1.jpeg",
        "/fotos/trabalhos/micropigmentacao/2.jpeg",
        "/fotos/trabalhos/micropigmentacao/3.jpeg",
        "/fotos/trabalhos/micropigmentacao/4.jpeg",
      ],
    },
    {
      id: "micropigmentacao-fios",
      name: "Micropigmentação Fios",
      photos: [
        "/fotos/trabalhos/micropigmentacao-fios/1.jpeg",
        "/fotos/trabalhos/micropigmentacao-fios/2.jpeg",
      ],
    },
    {
      id: "brow-lamination",
      name: "Brow Lamination",
      photos: [
        "/fotos/trabalhos/brow-lamination/1.jpeg",
        "/fotos/trabalhos/brow-lamination/2.jpeg",
      ],
    },
  ],
};

// Pacotes e valores — edite nomes, descrições e preços à vontade
export const packages = {
  overline: "Pacotes e valores",
  title: "Escolha o seu momento de cuidado",
  note: "Os valores podem variar conforme a técnica indicada para você. Confirme os detalhes no WhatsApp.",
  cta: "Agendar",
  items: [
    {
      name: "Fox Eyes",
      description:
        "É uma técnica que alonga e levanta o olhar, com foco no canto externo. Manutenção entre 20 dias.",
      price: "R$ 175,00",
      maintenance: "R$ 130,00",
      featured: false,
    },
    {
      name: "Volume Americano 5D",
      description:
        "É uma técnica de extensão de cílios que utiliza feixes pré-montados com 5 fios ultrafinos entrelaçados em uma mesma base em formato de W.",
      price: "R$ 165,00",
      maintenance: "R$ 120,00",
      featured: false,
    },
    {
      name: "Volume Brasileiro",
      description:
        "É uma técnica de extensão de cílios que utiliza fios sintéticos em formato de \"Y\". Manutenção entre 20 dias.",
      price: "R$ 155,00",
      maintenance: "R$ 110,00",
      featured: true,
    },
    {
      name: "Volume Brasileiro Marrom",
      description:
        "É uma técnica de extensão de cílios que utiliza fios sintéticos em formato de \"Y\" Marrom. Manutenção entre 20 dias.",
      price: "R$ 150,00",
      maintenance: "R$ 115,00",
      featured: false,
    },
    {
      name: "Mega Volume",
      description:
        "É uma técnica de extensão de cílios focada em máxima densidade, preenchimento e acabamento escuro sem sobrecarregar os fios naturais.",
      price: "R$ 200,00",
      maintenance: null,
      featured: false,
    },
    {
      name: "Micropigmentação Shadow",
      description:
        "É uma técnica de preenchimento de sobrancelhas que utiliza micropixels para criar um efeito esfumado e degradê, simulando o visual de uma sobrancelha levemente maquiada.",
      pricePrefix: "A partir de:",
      price: "R$ 400,00",
      maintenance: null,
      featured: false,
    },
    {
      name: "Micropigmentação Fios",
      description:
        "É uma técnica de preenchimento de sobrancelhas que desenha traços finos e direcionados para imitar pelos naturais.",
      pricePrefix: "A partir de:",
      price: "R$ 400,00",
      maintenance: null,
      featured: false,
    },
    {
      name: "Brow Lamination",
      description:
        "Alinhar, modelar e fixar os fios das sobrancelhas para cima, criando um efeito de maior volume, densidade e aspecto penteado.",
      price: "R$ 150,00",
      maintenance: null,
      featured: false,
    },
  ],
};

// Cursos & Mentoria — formação para lash designers
export const courses = {
  overline: "Cursos & Mentoria",
  title: "Eleve sua carreira",
  subtitle: "Torne-se uma Lash Designer segura, valorizada e lucrativa.",
  cards: [
    {
      tag: "Especialização",
      name: "I.K. Lash Power",
      subtitle: "Para quem já atende e quer se destacar no mercado.",
      description:
        "Curso intensivo de 1 dia (08h às 18h) com teoria + prática para você atender com segurança e qualidade.",
      topics: [
        "Acoplagem perfeita dos fios",
        "Curvaturas ideais e tipos de fios",
        "Fio tecnológico e suas vantagens",
        "Mapeamento personalizado",
        "Biossegurança e postura profissional",
      ],
      bonus: ["1 hora de mentoria exclusiva após 30 dias."],
      price: "R$ 800,00",
      payment: "à vista ou até 12x no cartão",
      cta: "Quero me especializar",
      message: "Olá! Tenho interesse no Curso de Especialização I.K. Lash Power.",
    },
    {
      tag: "Iniciante",
      name: "I.K. Lash Power",
      subtitle: "Sua virada de chave na extensão de cílios.",
      description:
        "2 dias de imersão presencial. Você aprende técnica, prática e mentalidade de empresária. Aqui você não aprende só a colocar cílios, aprende a viver de cílios.",
      topics: [
        "Teoria completa e acoplagem perfeita",
        "Controle de adesivo e direcionamento",
        "Prática em modelo real",
      ],
      bonus: [
        "Aula de Marketing (atração de clientes) e Finanças (precificação e MEI)",
        "Kit Iniciante incluso (material novinho) + Apostila + Certificado",
      ],
      price: "R$ 1.000,00",
      payment: "à vista ou até 12x no cartão",
      cta: "Garantir minha vaga",
      message: "Olá! Tenho interesse no Curso Iniciante I.K. Lash Power.",
    },
  ],
  students: {
    title: "Algumas das nossas alunas em ação:",
    photos: [
      "/fotos/mentorias/1.jpeg",
      "/fotos/mentorias/2.jpeg",
      "/fotos/mentorias/3.jpeg",
    ],
  },
};

// Dúvidas frequentes — cada categoria vira uma aba.
// Respostas marcadas com "CONFIRMAR" são rascunho: revise antes de publicar.
export const faq = {
  overline: "Dúvidas",
  title: "Perguntas frequentes",
  more: "Não encontrou sua dúvida?",
  moreCta: "Pergunte no WhatsApp",
  categories: [
    {
      id: "procedimentos",
      label: "Procedimentos",
      items: [
        {
          // CONFIRMAR: tempo médio de aplicação
          q: "Quanto tempo leva uma aplicação de cílios?",
          a: "Em média de 2 a 3 horas, dependendo da técnica e do volume. A manutenção costuma ser mais rápida.",
        },
        {
          // CONFIRMAR: intervalo de manutenção e Mega Volume sem manutenção
          q: "De quanto em quanto tempo faço a manutenção?",
          a: "O ideal é a cada 20 dias, enquanto ainda resta boa parte dos fios. O Mega Volume não tem manutenção.",
        },
        {
          q: "A extensão estraga os cílios naturais?",
          a: "Não, quando a aplicação é bem feita: cada fio é colado a um único fio natural, sem pesar, e o adesivo não encosta na pele. O que mais protege seus cílios são os cuidados em casa e não puxar os fios.",
        },
        {
          // CONFIRMAR: cuidados pós-aplicação (24 h sem molhar)
          q: "Quais cuidados devo ter depois da aplicação?",
          a: "Não molhe os cílios nas primeiras 24 horas, evite demaquilante oleoso e rímel na região, não esfregue os olhos e penteie os fios todos os dias com a escovinha.",
        },
        {
          q: "Como escolher entre as técnicas de cílios?",
          a: "O Volume Brasileiro tem resultado mais natural, o Volume Americano 5D deixa o olhar mais cheio, o Fox Eyes alonga o canto externo e o Mega Volume é para quem quer o máximo de densidade. No atendimento, a Izabel indica a técnica que combina com o seu olhar e com os seus fios.",
        },
        {
          q: "Qual a diferença entre Micropigmentação Shadow e Fios?",
          a: "A Shadow usa micropixels para um efeito esfumado, como uma sobrancelha levemente maquiada. A Fios desenha traços finos que imitam pelos naturais. As duas custam a partir de R$ 400,00.",
        },
        {
          // CONFIRMAR: anestésico, duração e retoque
          q: "A micropigmentação dói? Quanto tempo dura?",
          a: "É usado anestésico tópico, então o desconforto é pequeno. O resultado dura de 1 a 2 anos, conforme a pele e os cuidados, e o retoque é feito cerca de 30 dias depois.",
        },
        {
          // CONFIRMAR: duração do Brow Lamination
          q: "Quanto tempo dura o Brow Lamination?",
          a: "De 4 a 6 semanas, dependendo do crescimento dos fios e dos cuidados em casa.",
        },
        {
          // CONFIRMAR: contraindicações
          q: "Quem não pode fazer os procedimentos?",
          a: "Gestantes, quem faz quimioterapia, tem alergia ao adesivo ou está com alguma inflamação nos olhos deve conversar antes. Na dúvida, chame no WhatsApp antes de agendar.",
        },
      ],
    },
    {
      id: "agendamento",
      label: "Agendamento e pagamento",
      items: [
        {
          q: "Como faço para agendar?",
          a: "Pelo WhatsApp, em qualquer botão Agendar do site. O atendimento é somente com hora marcada.",
        },
        {
          // CONFIRMAR: formas de pagamento
          q: "Quais são as formas de pagamento?",
          a: "Pix, dinheiro e cartão de débito ou crédito.",
        },
        {
          // CONFIRMAR: existe sinal?
          q: "Preciso pagar sinal para reservar o horário?",
          a: "Sim. Um sinal via Pix garante o seu horário e é descontado do valor do procedimento.",
        },
        {
          // CONFIRMAR: tolerância de atraso
          q: "E se eu me atrasar?",
          a: "A tolerância é de 15 minutos. Depois disso, pode ser preciso remarcar para não atrasar as próximas clientes.",
        },
        {
          // CONFIRMAR: antecedência para cancelar ou remarcar
          q: "Posso cancelar ou remarcar?",
          a: "Pode, avisando pelo WhatsApp com pelo menos 24 horas de antecedência.",
        },
        {
          q: "Por que o valor pode mudar?",
          a: "Os valores podem variar conforme a técnica indicada para você. Os detalhes são confirmados no WhatsApp antes do atendimento.",
        },
      ],
    },
    {
      id: "cursos",
      label: "Cursos e mentoria",
      items: [
        {
          q: "Qual curso é para mim?",
          a: "O Iniciante é para quem quer começar na extensão de cílios: 2 dias de imersão presencial. A Especialização é para quem já atende e quer se destacar: 1 dia intensivo, das 8h às 18h.",
        },
        {
          q: "Preciso ter experiência para o curso Iniciante?",
          a: "Não. O curso começa pela teoria completa e passa por acoplagem, controle de adesivo e prática em modelo real.",
        },
        {
          q: "O que está incluso no curso Iniciante?",
          a: "Kit Iniciante com material novo, apostila e certificado, além de aulas de marketing para atrair clientes e de finanças, com precificação e MEI.",
        },
        {
          q: "O que ganho depois da Especialização?",
          a: "Uma hora de mentoria exclusiva 30 dias depois do curso, para tirar as dúvidas que surgirem nos seus atendimentos.",
        },
        {
          q: "Quanto custam os cursos?",
          a: "A Especialização custa R$ 800,00 e o Iniciante R$ 1.000,00, à vista ou em até 12x no cartão.",
        },
        {
          q: "Quando são as próximas turmas?",
          a: "As datas são combinadas pelo WhatsApp. Chame para saber a próxima turma.",
        },
      ],
    },
    {
      id: "localizacao",
      label: "Localização e atendimento",
      items: [
        {
          q: "Onde fica o atendimento?",
          a: "Em dois estúdios: o Studio Lauro de Freitas, no MAG Empresarial sala 201 A, e o Studio Salvador, no Imbuí Torres Center. Os links do mapa estão na seção Contato e no rodapé.",
        },
        {
          q: "Quais são os horários?",
          a: "De terça a sábado, das 9h às 18h, somente com hora marcada.",
        },
        {
          q: "Como escolho o estúdio?",
          a: "Na hora de agendar pelo WhatsApp, é só dizer qual fica melhor para você.",
        },
        {
          // CONFIRMAR: atende a domicílio?
          q: "Vocês atendem a domicílio?",
          a: "Não. O atendimento é feito só nos estúdios, onde estão os materiais e a iluminação certa para o procedimento.",
        },
        {
          // CONFIRMAR: estacionamento nos dois locais
          q: "Tem estacionamento?",
          a: "Sim, os dois estúdios ficam em centros empresariais com estacionamento no local.",
        },
      ],
    },
  ],
};

// Contato e horários
export const contact = {
  overline: "Contato",
  title: "Vamos conversar",
  instagram: "lashemsalvador_",
  instagramUrl: "https://www.instagram.com/lashemsalvador_?vrfl=MTVuY3l1dDkyejh1Mg==",
  // Link do perfil no TikTok (ícone no rodapé)
  tiktokUrl: "https://www.tiktok.com/@izabelkarine1?_r=1&_t=ZS-9AbpPhryZqX",
  // Telefone exibido no card de WhatsApp da seção Contato
  phone: "(71) 8840-3481",
  hours: [
    "Terça a Sábado · 9h às 18h",
    "Somente com hora marcada",
  ],
};

// Onde atendo — locais exibidos no popover do rodapé
export const locations = {
  title: "Onde atendo",
  places: [
    {
      name: "Studio Lauro de Freitas",
      address: "MAG Empresarial sala 201 A",
      mapsUrl: "https://maps.app.goo.gl/U4y36BCEirJfxuz46",
    },
    {
      name: "Studio Salvador",
      address: "Imbui Torres Center",
      mapsUrl: "https://maps.app.goo.gl/iv4DgjnJtW5wgNiF6",
    },
  ],
};

// Faixa final de chamada para agendamento
export const cta = {
  title: "Pronta para realçar seu olhar?",
  text: "Escolha o seu momento de cuidado — estamos a apenas uma mensagem de distância.",
  button: "Agendar pelo WhatsApp",
};

// Rodapé
export const footer = {
  logo: "logos/logo-claro-variacao-transparente.png",
  tagline: "Cuidado que realça o que há de mais bonito em você.",
  note: "Atendimento com hora marcada em Salvador e Lauro de Freitas.",
  credit: "Feito com cuidado.",
  // Nome escrito bem grande no fim do rodapé
  wordmark: "Izabel Karine",
  // Coluna "Serviços" do rodapé
  services: [
    { label: "Extensão de cílios", href: "#pacotes" },
    { label: "Micropigmentação", href: "#pacotes" },
    { label: "Brow Lamination", href: "#pacotes" },
    { label: "Cursos e mentoria", href: "#cursos" },
  ],
};

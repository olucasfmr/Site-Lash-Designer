// Textos, preços, fotos, dúvidas e contatos do site ficam aqui;
// não é preciso mexer em nenhum outro arquivo.

// Dados gerais da marca
export const site = {
  name: "Izabel Karine",
  role: "Lash Design",
  url: "https://izabelkarine.com.br",
};

// Textos do link de compartilhamento (WhatsApp, Instagram)
export const meta = {
  title: "Izabel Karine · Lash Design | Cílios e Sobrancelhas",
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
  // "menu" abre um painel no cabeçalho (navMenus, mais abaixo); "href" é o
  // destino de reserva, usado pelo rodapé
  { label: "Serviços", href: "#pacotes", menu: "servicos" },
  { label: "Dúvidas", href: "#duvidas" },
  { label: "Cursos", href: "#cursos", menu: "cursos" },
  { label: "Contato", href: "#contato" },
];

// Início da página (destaque)
// "recorte" é a mesma foto de "foto" com o fundo removido (PNG do mesmo tamanho):
// ela fica na frente do nome que passa rolando.
export const hero = {
  title: "Cílios e sobrancelhas sob medida, em Salvador e Lauro de Freitas",
  pricesLink: { label: "Ver valores", href: "#pacotes" },
  marquee: "Izabel Karine · Lash Design",
  photo: "/fotos/izabel/1.jpg",
  cutout: "/fotos/izabel/fundo-removido.png",
  left: ["Extensão de cílios", "Micropigmentação", "Brow Lamination"],
  right: ["Salvador e Lauro de Freitas", "Atendimento com hora marcada"],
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
// Cada modelo tem uma categoria (filtro). A grade mostra as 3 primeiras
// fotos de cada modelo; as demais aparecem na foto ampliada.
export const gallery = {
  overline: "Portfólio",
  title: "Galeria de trabalhos",
  perModel: 3,
  // Ponto de corte de fotos específicas no quadro 4:5 (padrão: centro).
  // O rosto da foto 1 de Volume Brasileiro Marrom está à direita; 68% o centraliza.
  photoFocus: {
    "/fotos/trabalhos/volume-brasileiro-marrom/1.jpeg": "68% 50%",
  },
  filters: [
    { id: "todos", label: "Todos" },
    { id: "cilios", label: "Cílios" },
    { id: "sobrancelhas", label: "Sobrancelhas" },
  ],
  models: [
    {
      id: "volume-brasileiro",
      category: "cilios",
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
      category: "cilios",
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
      category: "cilios",
      name: "Volume Americano 5D",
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
      category: "cilios",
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
      category: "cilios",
      name: "Mega Volume",
      photos: [
        "/fotos/trabalhos/mega-volume/1.jpeg",
        "/fotos/trabalhos/mega-volume/2.jpeg",
        "/fotos/trabalhos/mega-volume/3.jpeg",
      ],
    },
    {
      id: "micropigmentacao",
      category: "sobrancelhas",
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
      category: "sobrancelhas",
      name: "Micropigmentação Fios",
      photos: [
        "/fotos/trabalhos/micropigmentacao-fios/1.jpeg",
        "/fotos/trabalhos/micropigmentacao-fios/2.jpeg",
      ],
    },
    {
      id: "brow-lamination",
      category: "sobrancelhas",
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
  // Aparece logo abaixo do título, antes dos cards
  deposit: "Para reservar o horário é cobrado um sinal de R$ 40,00, descontado no valor do procedimento.",
  groups: [
    { id: "cilios", label: "Extensão de cílios" },
    { id: "sobrancelhas", label: "Sobrancelhas" },
  ],
  cta: "Agendar",
  items: [
    {
      name: "Fox Eyes",
      category: "cilios",
      description:
        "É uma técnica que alonga e levanta o olhar, com foco no canto externo. Manutenção entre 20 dias.",
      price: "R$ 175,00",
      maintenance: "R$ 130,00",
      featured: false,
    },
    {
      name: "Volume Americano 5D",
      category: "cilios",
      description:
        "É uma técnica de extensão de cílios que utiliza feixes pré-montados com 5 fios ultrafinos entrelaçados em uma mesma base em formato de W.",
      price: "R$ 165,00",
      maintenance: "R$ 120,00",
      featured: false,
    },
    {
      name: "Volume Brasileiro",
      category: "cilios",
      description:
        "É uma técnica de extensão de cílios que utiliza fios sintéticos em formato de \"Y\". Manutenção entre 20 dias.",
      price: "R$ 155,00",
      maintenance: "R$ 110,00",
      featured: true,
    },
    {
      name: "Volume Brasileiro Marrom",
      category: "cilios",
      description:
        "É uma técnica de extensão de cílios que utiliza fios sintéticos em formato de \"Y\" Marrom. Manutenção entre 20 dias.",
      price: "R$ 150,00",
      maintenance: "R$ 115,00",
      featured: false,
    },
    {
      name: "Mega Volume",
      category: "cilios",
      description:
        "É uma técnica de extensão de cílios focada em máxima densidade, preenchimento e acabamento escuro sem sobrecarregar os fios naturais.",
      price: "R$ 200,00",
      // false = mostra "Sem manutenção" (técnica capping); null = não mostra a linha
      maintenance: false,
      featured: false,
    },
    {
      name: "Micropigmentação Shadow",
      category: "sobrancelhas",
      description:
        "É uma técnica de preenchimento de sobrancelhas que utiliza micropixels para criar um efeito esfumado e degradê, simulando o visual de uma sobrancelha levemente maquiada.",
      pricePrefix: "A partir de:",
      price: "R$ 400,00",
      maintenance: null,
      featured: false,
    },
    {
      name: "Micropigmentação Fios",
      category: "sobrancelhas",
      description:
        "É uma técnica de preenchimento de sobrancelhas que desenha traços finos e direcionados para imitar pelos naturais.",
      pricePrefix: "A partir de:",
      price: "R$ 400,00",
      maintenance: null,
      featured: false,
    },
    {
      name: "Brow Lamination",
      category: "sobrancelhas",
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
  title: "Cursos para lash designers",
  subtitle: "Para quem quer começar na extensão de cílios ou se especializar.",
  cards: [
    {
      tag: "Especialização",
      name: "I.K. Lash Power Especialização",
      subtitle: "Para quem já atende e quer aprofundar a técnica.",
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
      name: "I.K. Lash Power Iniciante",
      subtitle: "Para quem quer começar na extensão de cílios.",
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

// Painéis do menu (Serviços e Cursos). Os links saem dos pacotes e dos cursos
// acima, então um pacote novo aparece no menu sozinho.
const packageLinks = (category) =>
  packages.items
    .filter((item) => item.category === category)
    .map((item) => ({ label: item.name, href: `#pacotes-${category}` }));

export const navMenus = {
  servicos: {
    columns: [
      { label: "Cílios", links: packageLinks("cilios") },
      { label: "Sobrancelhas", links: packageLinks("sobrancelhas") },
    ],
    footerLinks: [
      { label: "Ver todos os valores", href: "#pacotes" },
      { label: "Galeria de trabalhos", href: "#galeria" },
    ],
    image: {
      src: "/fotos/trabalhos/fox-eyes/1.jpeg",
      alt: "Fox Eyes feito pela Izabel Karine",
    },
    // Com o painel aberto, a foto alterna entre todas as fotos da galeria
    slides: gallery.models.flatMap((model) =>
      model.photos.map((src) => ({ src, alt: `${model.name} feito pela Izabel Karine` }))
    ),
    caption: "Sinal de R$ 40,00 para reservar, descontado no procedimento.",
  },
  cursos: {
    columns: [
      {
        label: "Cursos",
        links: courses.cards.map((card) => ({ label: card.name, href: "#cursos" })),
      },
    ],
    footerLinks: [{ label: "Dúvidas sobre os cursos", href: "#duvidas" }],
    image: {
      src: "/fotos/mentorias/1.jpeg",
      alt: "Alunas da Izabel Karine com o certificado do curso",
    },
    caption: "Alunas em ação",
  },
};

// Dúvidas frequentes — cada categoria vira uma aba.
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
          q: "Quanto tempo leva uma aplicação de cílios?",
          a: "Em média de 1h30 a 2 horas. A manutenção é mais rápida: de 1 hora a 1h30.",
        },
        {
          q: "De quanto em quanto tempo faço a manutenção?",
          a: "A cada 21 dias. O Mega Volume não tem manutenção, porque é aplicado na técnica capping.",
        },
        {
          q: "A extensão estraga os cílios naturais?",
          a: "Não. Com uma aplicação feita da forma correta e produtos de qualidade, os seus fios naturais continuam saudáveis.",
        },
        {
          q: "Quais cuidados devo ter depois da aplicação?",
          a: "Lave os cílios todos os dias com sabão neutro e não esfregue com a toalha de banho. Pode molhar já no dia da aplicação.",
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
          q: "A micropigmentação dói? Tem retoque?",
          a: "O procedimento é feito com anestésico. O retoque pode ser feito 40 dias depois e já está incluso no valor.",
        },
        {
          q: "Quanto tempo dura o Brow Lamination?",
          a: "Em média 30 dias. Depende do crescimento dos seus fios: se for acelerado, pode durar um pouco menos.",
        },
        {
          q: "Quem não pode fazer os procedimentos?",
          a: "Extensão de cílios não é indicada para gestantes antes dos 3 meses. Micropigmentação não pode ser feita por gestantes nem por quem está amamentando. Na dúvida, chame no WhatsApp antes de agendar.",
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
          q: "Quais são as formas de pagamento?",
          a: "Pix, dinheiro e cartão de débito ou crédito.",
        },
        {
          q: "Preciso pagar sinal para reservar o horário?",
          a: "Sim. O sinal de agendamento é de R$ 40,00 e é abatido do valor no final do procedimento.",
        },
        {
          q: "E se eu me atrasar?",
          a: "A tolerância é de 10 minutos. Depois disso, pode ser preciso remarcar para não atrasar as próximas clientes.",
        },
        {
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
          a: "Kit Iniciante com material novo, apostila e certificado, além de aulas de marketing para atrair clientes e de finanças, com precificação e MEI. As modelos da prática são providenciadas pela Izabel.",
        },
        {
          q: "O que ganho depois da Especialização?",
          a: "Certificado e uma hora de mentoria exclusiva 30 dias depois do curso, para tirar as dúvidas que surgirem nos seus atendimentos.",
        },
        {
          q: "Como são as turmas?",
          a: "No máximo 2 alunas por turma, para que cada uma tenha todo o suporte durante o curso. As aulas acontecem no Studio Lauro de Freitas e as modelos são providenciadas pela Izabel.",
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
          q: "Vocês atendem a domicílio?",
          a: "Não. O atendimento é feito só nos estúdios, onde estão os materiais e a iluminação certa para o procedimento.",
        },
        {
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

// Onde atendo: endereços do rodapé e do card Endereço do contato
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
      address: "Imbuí Torres Center",
      mapsUrl: "https://maps.app.goo.gl/iv4DgjnJtW5wgNiF6",
    },
  ],
};

// Faixa final de chamada para agendamento
export const cta = {
  title: "Pronta para realçar seu olhar?",
  text: "Seu horário está a uma mensagem de distância.",
  button: "Agendar pelo WhatsApp",
};

// Rodapé
export const footer = {
  logo: "logos/logo-claro-variacao-recortado.png",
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

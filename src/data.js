// ============================================
// DRA. GLEICE FABIOLA — SITE DATA
// All official information for the institutional site
// ============================================

export const SITE_DATA = {
  name: 'Dra. Gleice Fabiola',
  tagline: 'Advocacia Previdenciária',
  phone: '+5515996101785',
  phoneDisplay: '(15) 99610-1785',
  whatsappLink: 'https://wa.me/5515996101785',
  instagram: 'https://www.instagram.com/dra_gleice.adv/',
  instagramHandle: '@dra_gleice.adv',
  address: {
    street: 'Av. Pedro Pires de Mello, 1291',
    neighborhood: 'Campo Largo',
    city: 'Salto de Pirapora',
    state: 'SP',
    cep: '18160-000',
    full: 'Av. Pedro Pires de Mello, 1291 - Campo Largo, Salto de Pirapora - SP, CEP 18160-000',
    mapsLink: 'https://www.google.com/maps/search/?api=1&query=Av.+Pedro+Pires+de+Mello,+1291+-+Campo+Largo,+Salto+de+Pirapora+-+SP'
  },
  experience: 'Mais de 20 anos',
  areas: [
    {
      id: 'previdenciario',
      title: 'Direito Previdenciário',
      icon: 'Shield',
      description: 'Orientação e defesa dos seus direitos junto ao INSS.',
      services: [
        'Aposentadoria por idade',
        'Aposentadoria e regras de transição',
        'Benefícios por incapacidade',
        'Auxílio-doença',
        'BPC/LOAS',
        'Orientação sobre direitos previdenciários'
      ],
      whatsappMessage: 'Olá, Dra. Gleice Fabiola! Gostaria de obter informações sobre aposentadoria e orientação previdenciária.'
    },
    {
      id: 'civel',
      title: 'Direito Cível',
      icon: 'Scale',
      description: 'Atuação em questões relacionadas ao Direito Civil.',
      services: [
        'Questões cíveis diversas',
        'Orientação jurídica especializada',
        'Defesa dos direitos do cliente'
      ],
      whatsappMessage: 'Olá, Dra. Gleice Fabiola! Gostaria de obter orientação sobre uma questão relacionada ao Direito Cível.'
    },
    {
      id: 'trabalhista',
      title: 'Direito Trabalhista',
      icon: 'Briefcase',
      description: 'Defesa dos direitos nas relações de trabalho.',
      services: [
        'Questões trabalhistas',
        'Direitos do trabalhador',
        'Orientação sobre relações de trabalho'
      ],
      whatsappMessage: 'Olá, Dra. Gleice Fabiola! Gostaria de conversar sobre uma questão relacionada ao Direito Trabalhista.'
    }
  ],
  differentials: [
    {
      icon: 'Award',
      title: 'Experiência Comprovada',
      description: 'Mais de 20 anos dedicados à advocacia.'
    },
    {
      icon: 'Heart',
      title: 'Atendimento Humanizado',
      description: 'Cada caso recebe atenção pessoal e dedicada.'
    },
    {
      icon: 'Eye',
      title: 'Transparência Total',
      description: 'Comunicação clara em todas as etapas do processo.'
    },
    {
      icon: 'Handshake',
      title: 'Compromisso Ético',
      description: 'Orientação responsável e alinhada aos seus direitos.'
    }
  ],
  steps: [
    {
      number: '01',
      title: 'Primeiro Contato',
      description: 'Entre em contato pelo WhatsApp e apresente sua necessidade jurídica.'
    },
    {
      number: '02',
      title: 'Análise do Caso',
      description: 'A advogada realiza uma análise inicial das informações e identifica a melhor orientação.'
    },
    {
      number: '03',
      title: 'Orientação Jurídica',
      description: 'O atendimento prossegue conforme as particularidades do caso e os procedimentos adequados.'
    }
  ],
  faq: [
    {
      question: 'Quais serviços jurídicos são oferecidos?',
      answer: 'O escritório atua nas áreas de Direito Previdenciário (aposentadorias, benefícios por incapacidade, BPC/LOAS), Direito Cível e Direito Trabalhista, oferecendo orientação jurídica responsável e personalizada.'
    },
    {
      question: 'Como funciona o atendimento previdenciário?',
      answer: 'O atendimento começa com uma conversa para entender sua situação. A partir daí, é feita uma análise dos seus direitos e das possibilidades de benefício junto ao INSS, sempre com transparência sobre cada etapa.'
    },
    {
      question: 'Quem pode ter direito ao BPC/LOAS?',
      answer: 'O Benefício de Prestação Continuada (BPC/LOAS) é destinado a idosos com 65 anos ou mais e pessoas com deficiência que comprovem baixa renda familiar. Cada caso possui particularidades que devem ser analisadas individualmente.'
    },
    {
      question: 'Como saber se tenho direito à aposentadoria?',
      answer: 'O direito à aposentadoria depende de diversos fatores como tempo de contribuição, idade, tipo de atividade exercida e regras de transição vigentes. Uma análise detalhada do seu histórico contributivo é necessária para uma orientação precisa.'
    },
    {
      question: 'Como funciona o primeiro atendimento?',
      answer: 'O primeiro contato é feito pelo WhatsApp, onde você apresenta sua necessidade. Em seguida, é agendada uma conversa para entender melhor o caso e definir os próximos passos da orientação jurídica.'
    },
    {
      question: 'Onde fica o escritório?',
      answer: 'O escritório está localizado na Av. Pedro Pires de Mello, 1291, no bairro Campo Largo, em Salto de Pirapora/SP, CEP 18160-000.'
    },
    {
      question: 'Como entrar em contato?',
      answer: 'Você pode entrar em contato pelo WhatsApp (15) 99610-1785, pelo Instagram @dra_gleice.adv ou visitar o escritório presencialmente em Salto de Pirapora/SP.'
    }
  ],
  navLinks: [
    { label: 'Início', href: '#inicio' },
    { label: 'Sobre', href: '#sobre' },
    { label: 'Áreas de Atuação', href: '#areas' },
    { label: 'Como Funciona', href: '#como-funciona' },
    { label: 'Dúvidas', href: '#faq' },
    { label: 'Contato', href: '#contato' }
  ]
};

// WhatsApp message templates
export const WHATSAPP_MESSAGES = {
  default: 'Olá, Dra. Gleice Fabiola! Acessei seu site e gostaria de obter informações sobre atendimento jurídico. Poderia me ajudar?',
  formTemplate: (data) =>
    `Olá, Dra. Gleice Fabiola! Acessei o site e gostaria de solicitar informações sobre atendimento jurídico.\n\nMeus dados:\nNome: ${data.name}\nWhatsApp: ${data.phone}\nAssunto: ${data.subject}\nPossui processo em andamento: ${data.hasProcess}\nDescrição: ${data.description}\n\nAguardo um retorno. Obrigado(a)!`
};
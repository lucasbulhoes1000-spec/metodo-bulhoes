/**
 * ══════════════════════════════════════════
 * FLOW.JS — Configuração do Funil Método Bulhões
 * ══════════════════════════════════════════
 *
 * COMO PERSONALIZAR:
 * 1. Altere CHECKOUT_URL para sua URL real do Eduzz
 * 2. Ajuste textos de copy conforme necessário
 * 3. Modifique campos do popup em POPUP_FIELDS
 * 4. Timer: ajuste TIMER_SECONDS (padrão: 900 = 15min)
 */

const FLOW_CONFIG = {

  // ─── URL DO CHECKOUT ───────────────────────────────────
  // Substitua pela sua URL real do Eduzz.
  // Os parâmetros ?name=, &email=, &phone= serão adicionados automaticamente.
  CHECKOUT_URL: 'https://sun.eduzz.com/XXXXXX',

  // ─── TIMER ─────────────────────────────────────────────
  // Tempo em segundos para o contador regressivo (900 = 15 minutos)
  TIMER_SECONDS: 900,

  // ─── POPUP DE CAPTURA ──────────────────────────────────
  POPUP_FIELDS: [
    {
      id: 'name',
      type: 'text',
      label: 'Seu nome completo',
      placeholder: 'Ex: Maria Silva',
      required: true,
      autocomplete: 'name',
      validation: {
        minLength: 3,
        errorMessage: 'Erro: Digite seu nome completo (mínimo 3 caracteres).'
      }
    },
    {
      id: 'email',
      type: 'email',
      label: 'Seu melhor e-mail',
      placeholder: 'Ex: maria@email.com',
      required: true,
      autocomplete: 'email',
      validation: {
        pattern: '^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$',
        errorMessage: 'Erro: Digite um e-mail válido (ex: maria@email.com).'
      }
    },
    {
      id: 'phone',
      type: 'tel',
      label: 'WhatsApp com DDD',
      placeholder: 'Ex: (11) 99999-9999',
      required: true,
      autocomplete: 'tel',
      validation: {
        pattern: '^\\(?\\d{2}\\)?\\s?\\d{4,5}-?\\d{4}$',
        errorMessage: 'Erro: Digite seu telefone com DDD (ex: 11999999999).'
      }
    }
  ],

  POPUP_CTA_TEXT: 'Quero Fazer Parte do Método Bulhões',
  POPUP_LOADING_TEXT: 'Redirecionando para o checkout...',
  POPUP_PRIVACY_TEXT: 'Seus dados estão seguros. Usamos apenas para entrar em contato sobre sua inscrição.',

  // ─── COPY DA PÁGINA ────────────────────────────────────

  // HEADER
  HEADER_BADGE: '+200 dentistas já transformaram seus resultados',

  // HERO
  HERO_HEADLINE: 'Domine as Lentes em Resina com Extrema Naturalidade Utilizando Apenas 2 Tonalidades de Resinas',
  HERO_SUBHEADLINE: 'Um método simples e prático para se tornar referência e lucrar mais de 50k por mês, mesmo que esteja começando agora.',
  HERO_CTA: 'Quero Dominar o Método Bulhões',

  // PROBLEMA / DOR
  PAIN_HEADLINE: 'Você se identifica com alguma dessas situações?',
  PAIN_ITEMS: [
    'Já fez cursos de lentes em resina, mas na hora de atender o paciente a insegurança trava tudo',
    'Usa 5, 6, 7 resinas diferentes e ainda assim o resultado não fica natural',
    'Depende de moldagem e guia de silicone — e quando dá errado, perde tempo e material',
    'Não consegue cobrar o que seu trabalho vale porque não confia no resultado final',
    'Vê colegas postando casos incríveis no Instagram enquanto você nem sabe por onde começar',
    'Trabalha o dia inteiro em clínica popular e no final do mês mal sobra dinheiro'
  ],
  PAIN_CLOSER: 'Se você marcou pelo menos uma, o Método Bulhões foi criado exatamente para você.',

  // MECANISMO ÚNICO
  MECHANISM_HEADLINE: 'Por Que o Método Bulhões Funciona Quando Outros Cursos Falharam',
  MECHANISM_SUBHEADLINE: 'A maioria dos cursos ensina técnicas complexas com muitas resinas, moldagens e guias palatinas. O Método Bulhões simplifica tudo:',
  MECHANISM_PILLARS: [
    {
      icon: '🎯',
      title: 'Apenas 2 Resinas',
      desc: 'Estratificação simplificada com apenas duas tonalidades. Menos material, menos confusão, mais previsibilidade e naturalidade no resultado final.'
    },
    {
      icon: '✋',
      title: 'Sem Moldagem, Sem Guia de Silicone',
      desc: 'Protocolo completo de construção da concha palatina direto em boca. Mais agilidade na cadeira clínica, sem depender de etapas que complicam.'
    },
    {
      icon: '✏️',
      title: 'Técnica Exclusiva de Marcação com Lápis',
      desc: 'Controle preciso de inclinação vestibular, volume, simetria e harmonia do sorriso. Uma guia visual simples que elimina o achismo.'
    }
  ],
  MECHANISM_CTA: 'Quero Aprender o Método Bulhões',

  // AUTORIDADE / QUEM É
  AUTHORITY_HEADLINE: 'Quem é o Dr. Bulhões?',
  AUTHORITY_TEXT: [
    'Especialista em lentes de resina com técnica própria que já formou mais de 200 dentistas em todo o Brasil.',
    'Criador do Método Bulhões de Estratificação Simplificada — a técnica que prova que você não precisa de dezenas de resinas, moldagens complexas ou guias caras para entregar sorrisos com naturalidade e sofisticação.',
    'Cada decisão clínica é ensinada com o raciocínio por trás. Não é uma sequência decorada — é um método que você entende, adapta e domina.'
  ],

  // O QUE VOCÊ VAI APRENDER
  CONTENT_HEADLINE: 'O Que Você Vai Dominar na Comunidade',
  CONTENT_MODULES: [
    {
      title: 'Casos Clínicos Completos',
      items: [
        'Casos filmados em tempo real, do início ao fim, dente por dente',
        'Diastemas, dentes escurecidos, conoides, desproporcionais',
        'Fechamento completo do sorriso (15 ao 25)',
        'Lentes inferiores, sobre coroa de porcelana e sobre implantes'
      ]
    },
    {
      title: 'Estratificação Simplificada',
      items: [
        'Método Bulhões: lentes com apenas 2 resinas sem perder naturalidade',
        'Estratificação tradicional e simplificada em aulas teóricas, manequim e pacientes reais',
        'Protocolos exclusivos de execução clínica'
      ]
    },
    {
      title: 'Técnicas Exclusivas',
      items: [
        'Lentes sem moldagem e sem guia de silicone',
        'Construção da concha palatina direto em boca',
        'Marcação com lápis para inclinação, volume, simetria e harmonia',
        'Término cervical em 0 perfeito e curva do sorriso harmônica'
      ]
    },
    {
      title: 'Anatomia e Estética Avançada',
      items: [
        'Translucidez incisal, halo opalescente e mamelos naturais',
        'Anatomia aplicada do 15 ao 25: inclinações, ameias, zênites, proporções',
        'Domínio de cor com escala Bleach e pigmentos (Ochre, White, Blue, Violet)'
      ]
    },
    {
      title: 'Oclusão, Acabamento e Polimento',
      items: [
        'Quando indicar levante de mordida e como executar table tops',
        'Protocolo completo de acabamento com marcação, brocas e verificação oclusal',
        'Polimento de alto nível para brilho duradouro e estabilidade de cor',
        'Manutenção e reparos sem refazer as lentes'
      ]
    },
    {
      title: 'Mentoria e Suporte Contínuo',
      items: [
        'Mentoria semanal em grupo ao vivo',
        'Grupo exclusivo no WhatsApp para networking e dúvidas',
        'Suporte online para análise de casos e direcionamento clínico',
        'Atualizações constantes com novos casos e técnicas'
      ]
    }
  ],

  // BÔNUS
  BONUS_HEADLINE: 'Bônus Exclusivos Para Quem Entrar Agora',
  BONUSES: [
    {
      icon: '📸',
      title: 'Fotografia Profissional para Dentistas',
      desc: 'Aprenda a produzir fotos que valorizam seus resultados e fortalecem sua autoridade no Instagram.'
    },
    {
      icon: '💰',
      title: 'Como Precificar e Fechar Lentes em Resina',
      desc: 'Conduza a conversa de cadeira com segurança e aumente sua taxa de fechamento.'
    },
    {
      icon: '📱',
      title: 'Posicionamento Digital para Dentistas',
      desc: 'Estratégias práticas para atrair pacientes qualificados pelas redes sociais.'
    },
    {
      icon: '🦷',
      title: 'Gengivoplastia Aplicada às Lentes',
      desc: 'Entenda como a gengiva influencia diretamente no resultado estético final.'
    },
    {
      icon: '📋',
      title: 'Avaliação Estratégica de Pacientes',
      desc: 'Protocolo de avaliação eficiente que aumenta o fechamento de tratamentos.'
    }
  ],

  // PROVA SOCIAL
  SOCIAL_PROOF_HEADLINE: 'O Que Nossos Alunos Estão Dizendo',
  SOCIAL_PROOF_STATS: [
    { number: '200+', label: 'Dentistas formados pelo método' },
    { number: '50k+', label: 'Faturamento médio mensal dos alunos' },
    { number: '4.9', label: 'Nota de satisfação dos alunos' }
  ],
  // Placeholder para depoimentos reais — substitua com prints/textos reais
  TESTIMONIALS: [
    {
      name: 'Depoimento 1',
      text: '[Inserir print ou texto real de aluno aqui]',
      role: 'Dentista'
    },
    {
      name: 'Depoimento 2',
      text: '[Inserir print ou texto real de aluno aqui]',
      role: 'Dentista'
    },
    {
      name: 'Depoimento 3',
      text: '[Inserir print ou texto real de aluno aqui]',
      role: 'Dentista'
    }
  ],

  // GARANTIA
  GUARANTEE_HEADLINE: 'Garantia Incondicional de 7 Dias',
  GUARANTEE_TEXT: 'Entre na comunidade, assista às aulas, aplique o método. Se nos primeiros 7 dias você sentir que não é para você, basta solicitar o reembolso e devolvemos 100% do seu investimento. Sem perguntas, sem burocracia.',

  // OFERTA / STACK
  STACK_HEADLINE: 'Tudo o Que Você Recebe Ao Entrar Hoje',
  STACK_ITEMS: [
    { item: 'Comunidade Método Bulhões (acesso completo)', value: 'R$ 4.997' },
    { item: 'Mentoria semanal em grupo ao vivo', value: 'R$ 2.000' },
    { item: 'Suporte e análise de casos', value: 'R$ 1.500' },
    { item: 'Bônus: Fotografia Profissional', value: 'R$ 497' },
    { item: 'Bônus: Como Precificar e Fechar', value: 'R$ 397' },
    { item: 'Bônus: Posicionamento Digital', value: 'R$ 497' },
    { item: 'Bônus: Gengivoplastia Aplicada', value: 'R$ 397' },
    { item: 'Bônus: Avaliação Estratégica', value: 'R$ 297' }
  ],
  STACK_TOTAL_VALUE: 'R$ 10.582',
  STACK_PRICE_TEXT: 'Por apenas 12x de R$ 286',
  STACK_PRICE_CASH: 'ou R$ 2.997 à vista',
  STACK_CTA: 'Quero Entrar na Comunidade Agora',

  // FAQ
  FAQ_HEADLINE: 'Perguntas Frequentes',
  FAQ_ITEMS: [
    {
      q: 'Nunca fiz lentes em resina. Consigo acompanhar?',
      a: 'Sim. O método foi desenhado do básico ao avançado. Vários alunos que nunca tinham feito uma lente realizaram seus primeiros casos com confiança em poucas semanas.'
    },
    {
      q: 'Em quanto tempo consigo aplicar as técnicas?',
      a: 'Depende da sua dedicação, mas muitos alunos já realizam seus primeiros casos em 2 a 3 semanas. Com o suporte e mentoria, você terá segurança desde os primeiros atendimentos.'
    },
    {
      q: 'Quanto posso cobrar por procedimento?',
      a: 'Em média, entre R$ 100 e R$ 700 por dente, dependendo do seu público e posicionamento. À medida que suas habilidades crescem, você pode agregar ainda mais valor.'
    },
    {
      q: 'Realmente funciona com apenas 2 resinas?',
      a: 'Sim. Esse é o diferencial do Método Bulhões. A técnica de estratificação simplificada entrega naturalidade, translucidez e estética com apenas duas tonalidades. Os resultados dos alunos comprovam.'
    },
    {
      q: 'Como funciona a mentoria?',
      a: 'Toda semana temos uma live em grupo onde você pode tirar dúvidas, mostrar casos e receber direcionamento ao vivo. Além disso, o grupo no WhatsApp tem suporte diário.'
    },
    {
      q: 'E se eu não gostar?',
      a: 'Você tem 7 dias de garantia incondicional. Basta solicitar o reembolso e devolvemos 100% do valor — sem perguntas, sem burocracia.'
    },
    {
      q: 'Tenho acesso vitalício?',
      a: 'Sim. Uma vez dentro da comunidade, seu acesso é permanente, incluindo todas as atualizações e novos casos adicionados.'
    }
  ],

  // CTA FINAL
  FINAL_HEADLINE: 'Não Espere Mais para Transformar Seus Resultados',
  FINAL_SUBHEADLINE: 'Cada dia que passa é um dia a menos cobrando o que você realmente vale. Entre agora na comunidade e comece a dominar o método que já transformou a carreira de mais de 200 dentistas.',
  FINAL_CTA: 'Quero Entrar Agora no Método Bulhões'
};

// Exportar para uso em app.js
if (typeof module !== 'undefined' && module.exports) {
  module.exports = FLOW_CONFIG;
}

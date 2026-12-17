export interface Service {
  slug: string
  title: string
  shortTitle: string
  icon: string
  summary: string
  intro: string
  deliverables: string[]
  process: { title: string; text: string }[]
  image: { slot: string; src: string | null; alt: string }
}

export const services: Service[] = [
  {
    slug: 'fiscalizacao-de-obras',
    title: 'Fiscalização de Obras',
    shortTitle: 'Fiscalização',
    icon: 'ClipboardCheck',
    summary:
      'Acompanhamento técnico permanente de obras, garantindo qualidade, prazos e conformidade com o projeto.',
    intro:
      'Fiscalizamos obras de edifícios e infraestruturas em todas as fases, do arranque à receção. A nossa equipa verifica a execução face ao projeto, controla materiais e mão de obra, e reporta tudo com transparência para que a sua obra avance com confiança.',
    deliverables: [
      'Verificação da conformidade técnica e documental da obra',
      'Controlo de qualidade de materiais e execução',
      'Relatórios periódicos de progresso, com registo fotográfico',
      'Controlo de prazos, medições e autos de execução',
      'Apoio na receção provisória e definitiva da obra',
    ],
    process: [
      { title: 'Diagnóstico', text: 'Análise do projeto, caderno de encargos e estado atual da obra.' },
      { title: 'Plano de fiscalização', text: 'Definição de pontos críticos, visitas e formato de reporte.' },
      { title: 'Acompanhamento', text: 'Visitas regulares, ensaios e validações em obra.' },
      { title: 'Relatório final', text: 'Síntese, não conformidades e recomendações antes da receção.' },
    ],
    image: { slot: 'service-fiscalizacao', src: null, alt: 'Engenheiro a inspecionar uma obra em construção' },
  },
  {
    slug: 'construcao-de-obras',
    title: 'Construção de Obras',
    shortTitle: 'Construção',
    icon: 'Building2',
    summary:
      'Execução de obras de construção civil para habitação, comércio e instalações institucionais.',
    intro:
      'Construímos com rigor: habitação, edifícios comerciais e equipamentos públicos. Coordenamos equipas, materiais e prazos com um único foco, entregar uma obra sólida, bem acabada e dentro do orçamento combinado.',
    deliverables: [
      'Execução de estruturas, alvenarias e coberturas',
      'Gestão de mão de obra e segurança no estaleiro',
      'Coordenação com fiscalização e projetistas',
      'Controlo de custos, cronograma e qualidade',
      'Entrega com limpeza final e verificação de acabamentos',
    ],
    process: [
      { title: 'Orçamento', text: 'Levantamento de quantidades e proposta detalhada.' },
      { title: 'Preparação', text: 'Estaleiro, logística, segurança e cronograma.' },
      { title: 'Execução', text: 'Construção em fases, com controlo de qualidade contínuo.' },
      { title: 'Entrega', text: 'Vistoria conjunta, correções e receção da obra.' },
    ],
    image: { slot: 'service-construcao', src: '/images/service-construcao.webp', alt: 'Obra em construção com trabalhadores e estrutura de betão' },
  },
  {
    slug: 'estudos-e-projetos',
    title: 'Elaboração de Estudos e Projetos',
    shortTitle: 'Estudos e Projetos',
    icon: 'DraftingCompass',
    summary:
      'Estudos de viabilidade e projetos de arquitetura e engenharia, do conceito ao documento executável.',
    intro:
      'Um bom projeto resolve o futuro da obra antes de a começar. Elaboramos estudos e projetos alinhados com o uso, o terreno e o orçamento, incluindo peças desenhadas e memória técnica prontas para licenciamento e execução.',
    deliverables: [
      'Levantamento e análise do terreno e do programa do cliente',
      'Estudos de viabilidade técnica e económica',
      'Projeto de arquitetura e especialidades de engenharia',
      'Peças desenhadas, memória descritiva e medição',
      'Apoio no processo de licenciamento',
    ],
    process: [
      { title: 'Escuta', text: 'Programa, expectativas, terreno e orçamento.' },
      { title: 'Estudo prévio', text: 'Hipóteses e solução conceptual comparadas.' },
      { title: 'Projeto', text: 'Desenvolvimento das especialidades e peças técnicas.' },
      { title: 'Entrega', text: 'Documentação pronta a licenciar e a construir.' },
    ],
    image: { slot: 'service-estudos', src: '/images/service-estudos.webp', alt: 'Secretária de arquiteto com plantas e maquete' },
  },
  {
    slug: 'formacao-e-estagios',
    title: 'Formação Profissional e Estágios',
    shortTitle: 'Formação e Estágios',
    icon: 'GraduationCap',
    summary:
      'Formação prática em construção, arquitetura e serviços, com estágios integrados no dia a dia das obras.',
    intro:
      'Transferimos conhecimento como construímos: com prática real. Ministramos formação profissional e recebemos estagiários em obra, em parceria com instituições de ensino, formando técnicos para o mercado angolano.',
    deliverables: [
      'Formações práticas em construção civil e arquitetura',
      'Estágios acompanhados em obras e serviços',
      'Materiais de apoio e avaliação de competências',
      'Certificados e relatórios de desempenho',
      'Parcerias com escolas e centros de formação',
    ],
    process: [
      { title: 'Necessidade', text: 'Identificação de competências a desenvolver.' },
      { title: 'Programa', text: 'Desenho da formação e seleção de formadores.' },
      { title: 'Prática', text: 'Formação mista: sala e obra.' },
      { title: 'Avaliação', text: 'Certificação e acompanhamento dos formandos.' },
    ],
    image: { slot: 'service-formacao', src: '/images/service-formacao.webp', alt: 'Formação profissional em sala com instrutor e formandos' },
  },
  {
    slug: 'alimentacao-escolar',
    title: 'Fornecimento de Alimentação Escolar',
    shortTitle: 'Alimentação Escolar',
    icon: 'UtensilsCrossed',
    summary:
      'Fornecimento e preparação de refeições escolares equilibradas, com higiene rigorosa e logística fiável.',
    intro:
      'Uma boa refeição sustenta uma boa aprendizagem. Fornecemos e preparamos alimentação escolar equilibrada, com controlo de higiene, equipas treinadas e logística que cumpre horários e volumes em escolas e cantinas.',
    deliverables: [
      'Ementas equilibradas adaptadas ao contexto local',
      'Preparação e acondicionamento com controlo de higiene',
      'Gestão de stocks e fornecedores certificados',
      'Distribuição pontual às escolas',
      'Relatórios de consumo e qualidade',
    ],
    process: [
      { title: 'Levantamento', text: 'Número de alunos, escolas, cozinhas e condições.' },
      { title: 'Ementa', text: 'Plano alimentar e cadeia de fornecimento.' },
      { title: 'Operação', text: 'Preparação, distribuição e monitorização diária.' },
      { title: 'Melhoria', text: 'Ajustes com base nos relatórios e feedback das escolas.' },
    ],
    image: { slot: 'service-alimentacao', src: '/images/service-alimentacao.webp', alt: 'Refeições escolares servidas em cantina limpa' },
  },
  {
    slug: 'restauracao',
    title: 'Restauração e Serviços Similares',
    shortTitle: 'Restauração',
    icon: 'ChefHat',
    summary:
      'Serviços de restauração para eventos, empresas e instituições, com cozinha própria e equipa dedicada.',
    intro:
      'Cozinhamos para pessoas, não só para números. Prestamos serviços de restauração para eventos, empresas e instituições, combinando sabores locais com padrões de higiene e apresentação exigentes.',
    deliverables: [
      'Menus personalizados para eventos e refeições corporativas',
      'Cozinha, equipa e equipamento completos',
      'Serviço de sala e montagem de espaços',
      'Controlo de higiene e segurança alimentar',
      'Capacidade para pequenos e grandes volumes',
    ],
    process: [
      { title: 'Pedido', text: 'Evento, número de pessoas, preferências e local.' },
      { title: 'Proposta', text: 'Menu, logística e orçamento fechado.' },
      { title: 'Produção', text: 'Preparação, transporte e serviço no local.' },
      { title: 'Encerramento', text: 'Avaliação com o cliente e limpeza.' },
    ],
    image: { slot: 'service-restauracao', src: '/images/service-restauracao.webp', alt: 'Prato com apresentação cuidada em ambiente de restauração' },
  },
  {
    slug: 'manutencao-de-edificios',
    title: 'Manutenção de Edifícios',
    shortTitle: 'Manutenção',
    icon: 'Wrench',
    summary:
      'Manutenção preventiva e corretiva de edifícios, para prolongar a vida das suas instalações.',
    intro:
      'Edifícios bem mantidos valem mais e falham menos. Fazemos manutenção preventiva e corretiva de edifícios, com planos de rotina, intervenções pontuais e resposta rápida a avarias.',
    deliverables: [
      'Planos de manutenção preventiva',
      'Reparação de alvenarias, coberturas e impermeabilizações',
      'Manutenção de instalações elétricas e hidráulicas',
      'Reabilitação de fachadas e áreas comuns',
      'Relatórios de estado e intervenções realizadas',
    ],
    process: [
      { title: 'Inspeção', text: 'Levantamento do estado do edifício.' },
      { title: 'Plano', text: 'Prioridades, rotinas e orçamento anual.' },
      { title: 'Execução', text: 'Intervenções agendadas e urgências.' },
      { title: 'Histórico', text: 'Registo de cada intervenção para o cliente.' },
    ],
    image: { slot: 'service-manutencao', src: '/images/service-manutencao.webp', alt: 'Técnico de manutenção a inspecionar a fachada de um edifício' },
  },
  {
    slug: 'acabamentos-e-decoracao',
    title: 'Acabamentos e Decoração de Interiores e Exterior',
    shortTitle: 'Acabamentos e Decoração',
    icon: 'PaintRoller',
    summary:
      'Acabamentos finos e decoração de interiores e exteriores, do revestimento ao último detalhe.',
    intro:
      'O último detalhe é o que fica na memória. Executamos acabamentos e decoração de interiores e exteriores, com atenção ao material, à cor e à luz, transformando espaços em lugares com emoção.',
    deliverables: [
      'Pintura, estuque, cerâmica e pavimentos',
      'Revestimentos de madeira, pedra e metal',
      'Iluminação decorativa e mobiliário fixo',
      'Decoração de exteriores e jardins',
      'Consultoria de paleta de cores e materiais',
    ],
    process: [
      { title: 'Concept', text: 'Estilo, materiais e orçamento.' },
      { title: 'Amostras', text: 'Seleção de acabamentos e prova em obra.' },
      { title: 'Execução', text: 'Trabalhos por especialidade, com verificação contínua.' },
      { title: 'Revelação', text: 'Entrega final limpa, pronta a usar.' },
    ],
    image: { slot: 'service-acabamentos', src: '/images/service-acabamentos.webp', alt: 'Interior acabado com madeira, detalhes dourados e luz natural' },
  },
]

export function getService(slug: string): Service | undefined {
  return services.find(s => s.slug === slug)
}

// Projetos ilustrativos (placeholder) até existirem casos reais aprovados para publicação.

export interface ProjectImage {
  slot: string
  src: string | null
  alt: string
}

export interface Project {
  id: string
  title: string
  sector: string
  location: string
  year: number
  summary: string
  body: string[]
  scope: string[]
  image: ProjectImage
  detail1?: ProjectImage
  detail2?: ProjectImage
}

export const projectSectors = [
  'Construção',
  'Fiscalização',
  'Estudos e Projetos',
  'Manutenção',
  'Acabamentos',
  'Restauração',
] as const

export const projects: Project[] = [
  {
    id: 'centro-escolar',
    title: 'Centro Escolar Municipal',
    sector: 'Construção',
    location: 'Huambo',
    year: 2026,
    summary: 'Construção de salas de aula e espaço de convívio, com fiscalização técnica integrada.',
    body: [
      'Um equipamento escolar pensado de fora para dentro: primeiro o percurso dos alunos e a luz natural nas salas, depois a estrutura e os materiais que aguentam o dia a dia de centenas de crianças.',
      'A obra foi executada em fases, com a escola em funcionamento nas áreas não intervencionadas. A fiscalização técnica acompanhou cada betonagem e registou o progresso em relatórios semanais.',
    ],
    scope: ['Estrutura e alvenarias', 'Cobertura e impermeabilização', 'Acabamentos interiores', 'Fiscalização técnica'],
    image: { slot: 'project-1', src: '/images/project-1.webp', alt: 'Edifício escolar moderno em Huambo' },
  },
  {
    id: 'vila-esperanca',
    title: 'Residência Nova Esperança',
    sector: 'Estudos e Projetos',
    location: 'Huambo',
    year: 2025,
    summary: 'Projeto e execução de moradia contemporânea com pátio interior e pergolado.',
    body: [
      'Uma moradia para o clima do planalto: pátio interior para sombra e ventilação, pergolado a filtrar o sol poente e materiais locais sempre que possível.',
      'O projeto nasceu do programa da família e do terreno estreito. Cada decisão foi discutida com os donos antes de passar a peça desenhada — e cada alteração em obra voltou a ser validada.',
    ],
    scope: ['Estudo prévio', 'Projeto de arquitetura', 'Execução de obra', 'Coordenação de especialidades'],
    image: { slot: 'project-2', src: '/images/project-2.webp', alt: 'Moradia contemporânea com paredes claras e caixilharia escura' },
  },
  {
    id: 'sede-administrativa',
    title: 'Reabilitação de Sede Administrativa',
    sector: 'Manutenção',
    location: 'Huambo',
    year: 2025,
    summary: 'Manutenção profunda e renovação do átrio de um edifício corporativo.',
    body: [
      'Um edifício em uso não pode parar. Organizámos a obra por alas e horários, mantendo o atendimento ao público aberto durante toda a intervenção.',
      'O átrio foi repensado para receber: pedra escura no chão, madeira na receção e luz dourada linear a guiar o visitante até ao balcão.',
    ],
    scope: ['Levantamento do estado do edifício', 'Reabilitação de fachada', 'Renovação do átrio', 'Plano de manutenção preventiva'],
    image: { slot: 'project-3', src: '/images/project-3.webp', alt: 'Átrio corporativo renovado com pedra escura e luz dourada' },
  },
  {
    id: 'mercado-bairro',
    title: 'Mercado de Bairro',
    sector: 'Fiscalização',
    location: 'Huambo',
    year: 2024,
    summary: 'Fiscalização de pavilhão com estrutura metálica e cobertura de grande vão.',
    body: [
      'Um mercado é uma máquina de circulação: bancas, cargas, pessoas. A fiscalização centrou-se na segurança da estrutura metálica e na qualidade da cobertura de grande vão.',
      'Cada lote de aço foi conferido à chegada e cada união soldada foi inspecionada antes de avançar. No fim, o relatório final listou as correções e validou a receção.',
    ],
    scope: ['Plano de fiscalização', 'Controlo de materiais', 'Relatórios semanais', 'Receção da obra'],
    image: { slot: 'project-4', src: '/images/project-4.webp', alt: 'Pavilhão de mercado em construção com estrutura metálica' },
  },
  {
    id: 'sabores-huambo',
    title: 'Restaurante Sabores do Huambo',
    sector: 'Acabamentos',
    location: 'Huambo',
    year: 2024,
    summary: 'Acabamentos e decoração de interior para restaurante de cozinha local.',
    body: [
      'O objetivo era simples de dizer e difícil de fazer: um restaurante que cheire a Huambo e se sente como uma casa. Terracota quente, carvão e latão, com luz baixa sobre as mesas.',
      'Tratámos o espaço por camadas: pavimento, revestimentos, mobiliário fixo e iluminação. A cozinha foi executada primeiro para o restaurante abrir assim que as mesas estivessem postas.',
    ],
    scope: ['Consultoria de paleta e materiais', 'Pavimentos e revestimentos', 'Iluminação decorativa', 'Mobiliário fixo'],
    image: { slot: 'project-5', src: '/images/project-5.webp', alt: 'Interior de restaurante elegante com luz quente' },
  },
  {
    id: 'cozinha-central',
    title: 'Cozinha Central de Refeições Escolares',
    sector: 'Restauração',
    location: 'Huambo',
    year: 2023,
    summary: 'Operação de preparação e distribuição de refeições para escolas locais.',
    body: [
      'Uma cozinha central serve muitas escolas: o desafio é higiene, consistência e pontualidade. Definimos fluxos de trabalho que separam cargas, preparação e distribuição.',
      'As ementas são acompanhadas com as escolas e ajustadas ao contexto local. As equipas são formadas e avaliadas, e os registos diários permitem corrigir antes do problema chegar ao tabuleiro.',
    ],
    scope: ['Operação diária de preparação', 'Gestão de stocks e fornecedores', 'Distribuição às escolas', 'Relatórios de consumo'],
    image: { slot: 'project-6', src: '/images/project-6.webp', alt: 'Cozinha industrial com tabuleiros de refeições' },
  },
]

export function getProject(id: string): Project | undefined {
  return projects.find(p => p.id === id)
}

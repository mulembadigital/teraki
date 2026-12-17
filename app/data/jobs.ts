export interface Job {
  id: string
  title: string
  location: string
  type: 'Tempo inteiro' | 'Estágio' | 'Part-time'
  department: string
  summary: string
  requirements: string[]
}

export const jobs: Job[] = [
  {
    id: 'engenheiro-civil',
    title: 'Engenheiro(a) Civil',
    location: 'Huambo',
    type: 'Tempo inteiro',
    department: 'Obras',
    summary: 'Coordenação de obras de edifícios, do planeamento à entrega.',
    requirements: [
      'Licenciatura em Engenharia Civil',
      'Experiência em direção ou coordenação de obra',
      'Domínio de autocad e folhas de cálculo',
      'Boa comunicação com equipas e clientes',
    ],
  },
  {
    id: 'tecnico-fiscalizacao',
    title: 'Técnico(a) de Fiscalização',
    location: 'Huambo',
    type: 'Tempo inteiro',
    department: 'Fiscalização',
    summary: 'Acompanhamento técnico de obras e produção de relatórios de progresso.',
    requirements: [
      'Formação em construção civil ou engenharia',
      'Leitura de projetos e caderno de encargos',
      'Atenção ao detalhe e redação clara',
      'Disponibilidade para visitas de obra',
    ],
  },
  {
    id: 'estagio-restauracao',
    title: 'Estágio em Restauração e Alimentação Escolar',
    location: 'Huambo',
    type: 'Estágio',
    department: 'Serviços',
    summary: 'Apoio à preparação e distribuição de refeições em contexto escolar.',
    requirements: [
      'Interesse por cozinha e serviço de refeições',
      'Higiene, responsabilidade e trabalho em equipa',
      'Disponibilidade parcial (mínimo 3 meses)',
    ],
  },
]

export interface PartnerImage {
  slot: string
  src: string | null
  alt: string
}

export interface Partner {
  name: string
  role: string
  area: string
  image?: PartnerImage | null
}

export const partners: Partner[] = [
  {
    name: 'Álvaro Martins Catumbela Calunga',
    role: 'Gerência',
    area: 'Direção de operações e obras',
  },
  {
    name: 'Euclides Amaro Valério Chienco',
    role: 'Gerência',
    area: 'Direção técnica e desenvolvimento',
  },
]

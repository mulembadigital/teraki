// Dados institucionais e contactos.
// PLACEHOLDER: telefone, WhatsApp, e-mail e redes sociais são exemplos editáveis aqui.

export interface SocialLink {
  label: string
  href: string
}

export interface Site {
  name: string
  legalName: string
  tagline: string
  city: string
  province: string
  address: string
  phone: string
  whatsapp: string
  email: string
  hours: string
  domain: string
  socials: SocialLink[]
}

export const site: Site = {
  name: 'TERAKI',
  legalName: 'TERAKI – Comércio, Serviços e Arquitetura, Lda',
  tagline: 'Ter emoção em sua volta',
  city: 'Huambo',
  province: 'Huambo',
  address: 'Cidade Baixa, Rua Garcia da Horta, Casa s/ número, Huambo, Angola',
  phone: '+244 900 000 000', // PLACEHOLDER
  whatsapp: '+244 900 000 000', // PLACEHOLDER
  email: 'geral@teraki.co.ao', // PLACEHOLDER
  hours: 'Segunda a sexta, 08h00 – 17h00',
  domain: 'https://www.teraki.co.ao', // PLACEHOLDER
  socials: [
    { label: 'Facebook', href: '#' }, // PLACEHOLDER
    { label: 'Instagram', href: '#' }, // PLACEHOLDER
    { label: 'LinkedIn', href: '#' }, // PLACEHOLDER
  ],
}

export const nav = [
  { label: 'Início', to: '/' },
  { label: 'Quem Somos', to: '/quem-somos' },
  { label: 'Serviços', to: '/servicos' },
  { label: 'Portefólio', to: '/portefolio' },
  { label: 'Blog', to: '/blog' },
  { label: 'Carreiras', to: '/carreiras' },
  { label: 'Contactos', to: '/contactos' },
] as const

export const leadership = [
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
] as const

// Testemunhos ilustrativos (placeholder) até existirem depoimentos reais autorizados.

export interface TestimonialImage {
  slot: string
  src: string | null
  alt: string
}

export interface Testimonial {
  quote: string
  name: string
  role: string
  image?: TestimonialImage | null
}

export const testimonials: Testimonial[] = [
  {
    quote:
      'A equipa da TERAKI acompanhou-nos do primeiro estudo à entrega da obra. Comunicação clara, obra limpa e prazos cumpridos.',
    name: 'Direção de Projeto', // PLACEHOLDER
    role: 'Cliente institucional · Huambo',
  },
  {
    quote:
      'O que mais valorizo é o cuidado com os detalhes. O acabamento do nosso espaço ficou exactamente como imaginámos.',
    name: 'Proprietária', // PLACEHOLDER
    role: 'Remodelação de interiores · Huambo',
  },
  {
    quote:
      'A fiscalização foi decisiva para a qualidade final. Recebemos relatórios regulares e nunca ficámos sem resposta.',
    name: 'Gestão de Obra', // PLACEHOLDER
    role: 'Empreendimento privado · Huambo',
  },
]

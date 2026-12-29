export const WHATSAPP_MESSAGE = 'Olá! Vim pelo Google Business Profile.'

export function whatsappLink(number: string, message = WHATSAPP_MESSAGE): string {
  const digits = number.replace(/\D/g, '')
  const normalized = digits.startsWith('244') ? digits : `244${digits}`
  return `https://wa.me/${normalized}?text=${encodeURIComponent(message)}`
}

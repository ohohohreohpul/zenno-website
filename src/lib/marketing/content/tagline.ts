import type { Lang } from '@/lib/marketing/lang'

/**
 * The brand line: the three outcomes Zenno sells. Used by the tour's end
 * card, the closing CTA and the footer, and as the hero's static fallback.
 * Line breaks are set by hand: one outcome per line where the title
 * honours them (Thai has no word spaces to break on).
 */
export const TAGLINE: Record<Lang, string> = {
  en: 'More bookings.\nMore gift cards.\nMore regulars.',
  de: 'Mehr Buchungen.\nMehr Gutscheine.\nMehr Stammgäste.',
  th: 'คิวเต็มขึ้น ขายบัตรของขวัญได้มากขึ้น\nลูกค้าประจำกลับมาบ่อยขึ้น',
}

export interface HeroRotation {
  /** The fixed start of the line, shown before the cycling word. */
  prefix: string
  words: readonly string[]
  /** The whole line for screen readers, which skip the animation. */
  spoken: string
}

/** The hero headline: what Zenno is, with the last words cycling through the channels it answers on. */
export const HERO_ROTATION: Record<Lang, HeroRotation> = {
  en: {
    prefix: 'Your AI receptionist books guests',
    words: ['on WhatsApp.', 'by email.', 'in your web chat.'],
    spoken: 'Your AI receptionist books guests on WhatsApp, by email and in your web chat.',
  },
  de: {
    prefix: 'Ihre KI-Rezeption bucht Gäste',
    words: ['auf WhatsApp.', 'per E-Mail.', 'im Website-Chat.'],
    spoken: 'Ihre KI-Rezeption bucht Gäste auf WhatsApp, per E-Mail und im Website-Chat.',
  },
  th: {
    prefix: 'พนักงานต้อนรับ AI รับจองคิวให้ลูกค้า',
    words: ['ทาง WhatsApp', 'ทางอีเมล', 'ในแชทบนเว็บไซต์'],
    spoken: 'พนักงานต้อนรับ AI รับจองคิวให้ลูกค้า ทาง WhatsApp ทางอีเมล และในแชทบนเว็บไซต์',
  },
}

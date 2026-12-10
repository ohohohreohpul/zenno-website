import type { Lang } from './lang'
import type { FaqItem } from './content/faq'
import { PLANS } from './content/plans'
import { SITE_URL } from './config'
import { absoluteUrl } from './seo'

export function organizationSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'Organization',
    '@id': `${SITE_URL}/#organization`,
    name: 'Zenno',
    url: SITE_URL,
    logo: `${SITE_URL}/logo/wordmark-black.png`,
    description:
      'An AI receptionist and booking software for spas, salons and studios: it answers guests 24/7 on WhatsApp, email and website chat and books them into the calendar, with online booking, gift cards, no-show protection and DATEV export.',
    areaServed: { '@type': 'Country', name: 'Germany' },
    knowsLanguage: ['de', 'en', 'th'],
  }
}

const WEBSITE_NAME: Record<Lang, string> = {
  de: 'Zenno – KI-Rezeption und Buchungssoftware für Studios',
  en: 'Zenno – AI receptionist and booking software for studios',
  th: 'Zenno – พนักงานต้อนรับ AI และระบบจองคิวสำหรับสตูดิโอ',
}

/** One WebSite node per locale, tied to the organization. */
export function websiteSchema(lang: Lang) {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${absoluteUrl(lang)}#website`,
    name: WEBSITE_NAME[lang],
    url: absoluteUrl(lang),
    inLanguage: lang,
    publisher: { '@id': `${SITE_URL}/#organization` },
  }
}

export function faqPageSchema(items: FaqItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.q,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.a,
      },
    })),
  }
}

export function breadcrumbSchema(items: { name: string; path: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: item.name,
      item: `${SITE_URL}${item.path}`,
    })),
  }
}

export const BOOKING_APP_DESCRIPTION: Record<Lang, string> = {
  de: 'KI-Rezeption und Buchungssoftware: beantwortet Gäste rund um die Uhr auf WhatsApp, per E-Mail und im Website-Chat und bucht direkt in den Kalender. Dazu Kassenkalender, Online-Buchungsseite, Gutscheine, Zahlungen, No-Show-Gebühren, Kassenbuch und DATEV-Export. Vormals onbuuk.com.',
  en: 'AI receptionist and booking software: answers guests 24/7 on WhatsApp, email and website chat and books them straight into the calendar. Plus a POS calendar, online booking page, vouchers, payments, no-show fees, cash book and DATEV export. Previously onbuuk.com.',
  th: 'พนักงานต้อนรับ AI และระบบจองคิว ตอบลูกค้าตลอด 24 ชั่วโมงทาง WhatsApp อีเมล และแชทบนเว็บไซต์ แล้วจองลงปฏิทินให้ทันที พร้อมปฏิทินหน้าร้าน หน้าจองออนไลน์ บัตรของขวัญ การชำระเงิน ค่าปรับไม่มาตามนัด สมุดเงินสด และไฟล์ส่งออก DATEV เดิมคือ onbuuk.com',
}

/** The product: the homepage, feature pages and /booking describe this one. */
export function bookingApplicationSchema(lang: Lang, path: string = '/') {
  return {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Zenno',
    alternateName: 'onbuuk',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: absoluteUrl(lang, path),
    inLanguage: lang,
    description: BOOKING_APP_DESCRIPTION[lang],
    publisher: { '@id': `${SITE_URL}/#organization` },
    offers: planOffers(lang),
  }
}

/** The fixed-price plans as schema.org Offers. */
function planOffers(lang: Lang) {
  return PLANS[lang]
    .filter((plan) => plan.monthlyEur !== undefined)
    .map((plan) => ({
      '@type': 'Offer',
      name: plan.name,
      price: String(plan.monthlyEur),
      priceCurrency: 'EUR',
      description: plan.line,
    }))
}

interface CityServiceInput {
  lang: Lang
  /** Locale-free route path of the location page. */
  path: string
  name: string
  description: string
  city: string
}

/** A location page: the booking software offered to businesses in one city. */
export function cityServiceSchema({ lang, path, name, description, city }: CityServiceInput) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Service',
    name,
    description,
    url: absoluteUrl(lang, path),
    inLanguage: lang,
    serviceType: 'Booking software',
    provider: { '@id': `${SITE_URL}/#organization` },
    areaServed: { '@type': 'City', name: city, containedInPlace: { '@type': 'Country', name: 'Germany' } },
    offers: planOffers(lang),
  }
}

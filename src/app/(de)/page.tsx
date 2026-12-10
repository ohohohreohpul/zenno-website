import '@/styles/marketing.css'
import { HomePage } from '@/components/marketing/HomePage'
import { JsonLd } from '@/components/marketing/JsonLd'
import { bookingApplicationSchema, faqPageSchema } from '@/lib/marketing/jsonld'
import { HOMEPAGE_FAQ } from '@/lib/marketing/content/faq'
import { pageMetadata } from '@/lib/marketing/seo'

export const metadata = pageMetadata({
  lang: 'de',
  path: '/',
  title: 'KI-Rezeption und Buchungssoftware für Spas und Salons | Zenno',
  description:
    'Zenno ist eine KI-Rezeption, die Gästen rund um die Uhr auf WhatsApp, per E-Mail und im Website-Chat antwortet und direkt in Ihren Kalender bucht. Online-Buchung, Gutscheine, Anzahlungen und No-Show-Gebühren inklusive. Kostenlos starten; 49 € im Monat mit 1.000 KI-Antworten.',
})

export default function HomePageDe() {
  return (
    <>
      <JsonLd data={bookingApplicationSchema('de')} />
      <JsonLd data={faqPageSchema(HOMEPAGE_FAQ.de)} />
      <HomePage lang="de" />
    </>
  )
}

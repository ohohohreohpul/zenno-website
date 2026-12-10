import '@/styles/marketing.css'
import { HomePage } from '@/components/marketing/HomePage'
import { JsonLd } from '@/components/marketing/JsonLd'
import { bookingApplicationSchema, faqPageSchema } from '@/lib/marketing/jsonld'
import { HOMEPAGE_FAQ } from '@/lib/marketing/content/faq'
import { pageMetadata } from '@/lib/marketing/seo'

export const metadata = pageMetadata({
  lang: 'en',
  path: '/',
  title: 'AI receptionist and booking software for spas and salons | Zenno',
  description:
    'Zenno is an AI receptionist that answers guests 24/7 on WhatsApp, email and your website chat and books them into your calendar. Online booking, gift cards, deposits and no-show fees included. Start free; €49 a month with 1,000 AI replies.',
})

export default function HomePageEn() {
  return (
    <>
      <JsonLd data={bookingApplicationSchema('en')} />
      <JsonLd data={faqPageSchema(HOMEPAGE_FAQ.en)} />
      <HomePage lang="en" />
    </>
  )
}

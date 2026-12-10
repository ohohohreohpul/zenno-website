import '@/styles/marketing.css'
import { HomePage } from '@/components/marketing/HomePage'
import { JsonLd } from '@/components/marketing/JsonLd'
import { bookingApplicationSchema, faqPageSchema } from '@/lib/marketing/jsonld'
import { HOMEPAGE_FAQ } from '@/lib/marketing/content/faq'
import { pageMetadata } from '@/lib/marketing/seo'

export const metadata = pageMetadata({
  lang: 'th',
  path: '/',
  title: 'พนักงานต้อนรับ AI และระบบจองคิวสำหรับสปาและร้านเสริมสวย | Zenno',
  description:
    'Zenno คือพนักงานต้อนรับ AI ที่ตอบลูกค้าตลอด 24 ชั่วโมงทาง WhatsApp อีเมล และแชทบนเว็บไซต์ แล้วจองคิวลงปฏิทินให้ทันที มีหน้าจองออนไลน์ บัตรของขวัญ มัดจำ และค่าปรับไม่มาตามนัดในตัว เริ่มใช้ฟรี หรือ €49 ต่อเดือนพร้อม 1,000 คำตอบ AI',
})

export default function HomePageTh() {
  return (
    <>
      <JsonLd data={bookingApplicationSchema('th')} />
      <JsonLd data={faqPageSchema(HOMEPAGE_FAQ.th)} />
      <HomePage lang="th" />
    </>
  )
}

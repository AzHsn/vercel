import { Analytics } from '@vercel/analytics/next'
import type { Metadata, Viewport } from 'next'
import { Cairo, Lalezar } from 'next/font/google'
import './globals.css'

const cairo = Cairo({ subsets: ['arabic', 'latin'], weight: ['400', '600', '800'], variable: '--font-cairo' })
const lalezar = Lalezar({ subsets: ['arabic', 'latin'], weight: '400', variable: '--font-lalezar' })

export const metadata: Metadata = {
  title: 'عيد ميلاد سعيد 🎂',
  description: 'صفحة صغيرة مليئة بالحب والمفاجآت بمناسبة عيد الميلاد',
}
export const viewport: Viewport = { colorScheme: 'dark', themeColor: '#0F0C1B' }

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="ar" dir="rtl" className={`${cairo.variable} ${lalezar.variable}`}>
      <body>
        {children}
        {process.env.NODE_ENV === 'production' && <Analytics />}
      </body>
    </html>
  )
}

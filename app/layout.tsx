import './globals.css'
import { ThemeProvider } from '@/components/ThemeProvider'
import { Sidebar } from '@/components/Sidebar'
import { Tajawal } from 'next/font/google'

const tajawal = Tajawal({
  subsets: ['arabic'],
  weight: ['400', '500', '700'],
  variable: '--font-tajawal',
})

export const metadata = {
  title: 'نظملي | منصة الإنتاجية',
  description: 'منصة شخصية لإدارة المهام والإنتاجية',
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ar" dir="rtl" suppressHydrationWarning>
      <body className={`${tajawal.variable} font-sans flex min-h-screen`}>
        <ThemeProvider>
          <Sidebar />
          <main className="flex-1 p-6 md:p-8">{children}</main>
        </ThemeProvider>
      </body>
    </html>
  )
}

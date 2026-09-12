'use client'
import { useState } from 'react'
import { useTheme } from 'next-themes'
import Link from 'next/link'

const links = [
  { href: '/', label: 'الداشبورد' },
  { href: '/work', label: 'الشغل والمشاريع' },
  { href: '/university', label: 'الجامعة' },
  { href: '/courses', label: 'الكورسات الخارجية' },
  { href: '/quran', label: 'القرآن الكريم' },
  { href: '/reading', label: 'القراءة' },
  { href: '/podcasts', label: 'البودكاست' },
]

export function Sidebar() {
  const [open, setOpen] = useState(false)
  const { theme, setTheme } = useTheme()

  return (
    <>
      {/* زرار الموبايل */}
      <button
        onClick={() => setOpen(!open)}
        className="md:hidden fixed top-4 right-4 z-50 bg-accent text-bg px-3 py-2 rounded-lg"
        aria-label="فتح القائمة"
      >
        {open ? '✕' : '☰'}
      </button>

      <nav
        className={`fixed md:static top-0 right-0 h-full w-64 bg-surface border-l border-silver/20 p-6 z-40
        transform transition-transform duration-200
        ${open ? 'translate-x-0' : 'translate-x-full'} md:translate-x-0`}
      >
        <h2 className="text-2xl font-bold text-accent mb-8">نظملي</h2>
        <ul className="space-y-4">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} onClick={() => setOpen(false)} className="hover:opacity-70 transition-opacity">
                {l.label}
              </Link>
            </li>
          ))}
        </ul>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="mt-10 w-full border border-silver/30 rounded-lg py-2 hover:opacity-80"
        >
          {theme === 'dark' ? '☀️ الوضع الفاتح' : '🌙 الوضع الغامق'}
        </button>
      </nav>

      {open && (
        <div
          onClick={() => setOpen(false)}
          className="fixed inset-0 bg-black/50 z-30 md:hidden"
        />
      )}
    </>
  )
}

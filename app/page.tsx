'use client'
import { useState, useEffect, useRef } from 'react'

const initialTasks = [
  { id: 1, text: 'مراجعة الورد اليومي (سورة البقرة)', done: false, points: 10 },
  { id: 2, text: 'تسليم مهمة العميل الحالية', done: false, points: 50 },
]

export default function Dashboard() {
  const [tasks, setTasks] = useState(initialTasks)
  const [points, setPoints] = useState(1450)
  const [seconds, setSeconds] = useState(25 * 60)
  const [running, setRunning] = useState(false)
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null)

  useEffect(() => {
    if (running) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => (s > 0 ? s - 1 : 0))
      }, 1000)
    } else if (intervalRef.current) {
      clearInterval(intervalRef.current)
    }
    return () => { if (intervalRef.current) clearInterval(intervalRef.current) }
  }, [running])

  const toggleTask = (id: number) => {
    setTasks((prev) =>
      prev.map((t) => {
        if (t.id !== id) return t
        const done = !t.done
        setPoints((p) => p + (done ? t.points : -t.points))
        return { ...t, done }
      })
    )
  }

  const mins = String(Math.floor(seconds / 60)).padStart(2, '0')
  const secs = String(seconds % 60).padStart(2, '0')

  return (
    <div>
      <header className="flex flex-wrap justify-between items-center gap-4 mb-10">
        <h1 className="text-3xl font-bold text-accent">صباح الخير، عصام</h1>
        <div className="flex gap-4">
          <span className="bg-surface px-4 py-2 rounded-lg border border-silver/20">🔥 Streak: 12</span>
          <span className="bg-surface px-4 py-2 rounded-lg border border-silver/20">🏆 Points: {points}</span>
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <section className="col-span-1 md:col-span-2 bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4 text-accent">محرك التركيز (بومودورو)</h2>
          <div className="h-48 flex flex-col items-center justify-center border-2 border-dashed border-wisteria/50 rounded-lg">
            <h3 className="text-5xl font-bold mb-4">{mins}:{secs}</h3>
            <button
              onClick={() => setRunning(!running)}
              className="bg-wisteria text-black px-8 py-2 rounded-lg font-bold hover:opacity-90"
            >
              {running ? 'إيقاف الجلسة' : 'ابدأ الجلسة'}
            </button>
          </div>
        </section>

        <section className="bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4 text-accent">مهام سريعة لليوم</h2>
          <ul className="space-y-3">
            {tasks.map((t) => (
              <li key={t.id} className="flex items-center gap-3 p-3 bg-bg/40 rounded-lg">
                <input
                  type="checkbox"
                  checked={t.done}
                  onChange={() => toggleTask(t.id)}
                  className="w-5 h-5 accent-wisteria"
                />
                <span className={t.done ? 'line-through opacity-50' : ''}>{t.text}</span>
              </li>
            ))}
          </ul>
        </section>
      </div>
    </div>
  )
}

const courses = [
  { name: 'الإنجليزية (كورس حضوري)', progress: 40 },
  { name: 'الإنجليزية (دراسة ذاتية)', progress: 60 },
  { name: 'الإسبانية من الصفر', progress: 15 },
  { name: 'CS50x', progress: 25 },
]

export default function CoursesModule() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-accent mb-8">الكورسات الخارجية</h1>
      <section className="bg-surface p-6 rounded-xl border border-silver/20 space-y-4">
        {courses.map((c) => (
          <div key={c.name}>
            <div className="flex justify-between mb-1">
              <span>{c.name}</span>
              <span className="text-silver text-sm">{c.progress}%</span>
            </div>
            <div className="h-2 bg-bg/40 rounded-full overflow-hidden">
              <div className="h-full bg-wisteria" style={{ width: `${c.progress}%` }} />
            </div>
          </div>
        ))}
      </section>
    </div>
  )
}

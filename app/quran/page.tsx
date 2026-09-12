export default function QuranModule() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-accent mb-8">القرآن الكريم</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <section className="bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4">الورد اليومي</h2>
          <p className="text-silver">سورة البقرة — صفحة 15</p>
        </section>
        <section className="bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4">المراجعة</h2>
          <p className="text-silver">جزء عمّ — مراجعة أسبوعية</p>
        </section>
      </div>
    </div>
  )
}

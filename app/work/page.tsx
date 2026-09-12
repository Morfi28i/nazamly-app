export default function WorkModule() {
  return (
    <div>
      <h1 className="text-3xl font-bold text-accent mb-8">الشغل والمشاريع</h1>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <section className="bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4">المشاريع الجارية</h2>
          <ul className="space-y-4">
            <li className="p-4 bg-bg/40 rounded-lg border-l-4 border-wisteria">
              <h3 className="font-bold">اسم المشروع</h3>
              <p className="text-silver text-sm mt-1">وصف مختصر للمهمة أو ملاحظة عن معالجة الصوت/الفيديو.</p>
              <span className="inline-block mt-2 text-xs bg-wisteria text-black px-2 py-1 rounded">قيد التنفيذ</span>
            </li>
          </ul>
        </section>
        <section className="bg-surface p-6 rounded-xl border border-silver/20">
          <h2 className="text-xl mb-4">الفواتير المعلقة</h2>
          <ul className="space-y-4">
            <li className="flex justify-between items-center p-4 bg-bg/40 rounded-lg">
              <div>
                <h3 className="font-bold">اسم المشروع</h3>
                <p className="text-silver text-sm mt-1">تفاصيل الفاتورة</p>
              </div>
              <span className="border border-silver/30 px-3 py-1 rounded-lg">معلقة</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  )
}

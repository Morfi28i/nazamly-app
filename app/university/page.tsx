export default function UniversityModule() {
  return (
    <div>
      <div className="flex items-center gap-3 mb-8">
        <h1 className="text-3xl font-bold text-accent">الجامعة</h1>
        <span className="text-xs bg-wisteria/20 text-wisteria px-3 py-1 rounded-full border border-wisteria/40">
          بانتظار التفاصيل
        </span>
      </div>
      <section className="bg-surface p-6 rounded-xl border border-silver/20">
        <p className="text-silver">هيتم تفعيل الكورسات والامتحانات والجدول لما تتبعت التفاصيل.</p>
      </section>
    </div>
  )
}

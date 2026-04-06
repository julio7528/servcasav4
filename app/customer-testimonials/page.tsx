import testimonials from '../../content/testimonials.json'

export default function Page() {
  return (
    <section className="container py-10">
      <h1 className="text-2xl font-bold">Depoimentos</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {testimonials.map((t) => (
          <div key={t.author} className="rounded border p-4">
            <div className="font-semibold">{t.author}</div>
            <div className="text-sm text-gray-600">{t.text}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
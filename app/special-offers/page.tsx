import offers from '../../content/offers.json'

export default function Page() {
  return (
    <section className="container py-10">
      <h1 className="text-2xl font-bold">Ofertas Especiais</h1>
      <div className="mt-6 grid gap-4 sm:grid-cols-2">
        {offers.map((o) => (
          <div key={o.title} className="rounded border p-4">
            <div className="font-semibold">{o.title}</div>
            <div className="text-sm text-gray-600">{o.subtitle}</div>
            <div className="mt-2 text-xs text-gray-500">{o.details}</div>
          </div>
        ))}
      </div>
    </section>
  )
}
type PlaceholderPageProps = {
  title: string
  description: string
}

export function PlaceholderPage({ title, description }: PlaceholderPageProps) {
  return (
    <section className="panel">
      <p className="eyebrow">Planned Module</p>
      <h2>{title}</h2>
      <p className="panel-copy">{description}</p>
    </section>
  )
}

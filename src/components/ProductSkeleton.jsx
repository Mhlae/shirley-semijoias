import './ProductSkeleton.css'

export function ProductSkeleton({ quantidade = 6 }) {
  const itens = Array.from({ length: quantidade })
  return (
    <section className="products" id="produtos" aria-labelledby="products-title">
      <div className="section-heading products__header">
        <div>
          <p className="eyebrow">Seleção Shirley</p>
          <h2 id="products-title">Todos os produtos</h2>
        </div>
      </div>
      <div className="products__grid">
        {itens.map((_, i) => (
          <article key={i} className="skeleton-card">
            <div className="skeleton__image" />
            <div className="skeleton__texto">
              <div className="skeleton__linha skeleton__linha--longa" />
              <div className="skeleton__linha skeleton__linha--curta" />
            </div>
          </article>
        ))}
      </div>
    </section>
  )
}

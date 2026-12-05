import './ProductCard.css'

function ProductCard({
  produto,
  selecionado,
  onAlternarSelecao,
  onToggleFavorito,
  isFavorito,
}) {
  return (
    <article
      className={`product-card${selecionado ? ' product-card--selected' : ''}`}
      role="button"
      tabIndex={0}
      aria-pressed={selecionado}
      aria-label={isFavorito ? `Remover ${produto.nome} dos favoritos` : `Adicionar ${produto.nome} aos favoritos`}
      onClick={(e) => {
        if (e.target.closest('.product-card__favorito')) return
        onAlternarSelecao(produto.id)
      }}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          e.preventDefault()
          if (e.target.closest('.product-card__favorito')) return
          onAlternarSelecao(produto.id)
        }
      }}
    >
      <button
        type="button"
        className={`product-card__favorito${isFavorito ? ' product-card__favorito--ativo' : ''}`}
        aria-pressed={isFavorito}
        onClick={(e) => {
          e.stopPropagation()
          onToggleFavorito(produto.id)
        }}
      >
        <span aria-hidden="true">{isFavorito ? '♥' : '♡'}</span>
      </button>

      <div className="product-card__detalhe">
        <div className="product-card__image-wrap">
          <img src={produto.imagem} alt={produto.nome} loading="lazy" />
        </div>
        <h3 className="product-card__name">{produto.nome}</h3>
      </div>

      {selecionado && (
        <span className="product-card__check" aria-hidden="true">✓</span>
      )}
    </article>
  )
}

export default ProductCard

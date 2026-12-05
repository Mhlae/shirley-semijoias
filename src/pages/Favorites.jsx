import { useFavorites } from '../context/FavoritesContext'
import produtos from '../data/produtos.json'
import './Favorites.css'

function Favorites() {
  const { toggleFavorito, isFavorito } = useFavorites()
  const itensFavoritos = produtos.filter((p) => isFavorito(p.id))

  return (
    <section className="favorites-page">
      <div className="ds-container">
        <nav className="breadcrumb" aria-label="Navegação">
          <ol className="breadcrumb__list">
            <li className="breadcrumb__item">
              <a href="/" className="breadcrumb__link">Início</a>
            </li>
            <li className="breadcrumb__item">
              <span className="breadcrumb__link breadcrumb__link--ativo">Favoritos</span>
            </li>
          </ol>
        </nav>

        <h2 className="section-title">Meus favoritos</h2>

        {itensFavoritos.length === 0 ? (
          <div className="empty-state">
            <span aria-hidden="true">♡</span>
            <h3>Nenhum favorito ainda</h3>
            <p>Toque no coração nos produtos para salvar aqui.</p>
          </div>
        ) : (
          <div className="products__grid">
            {itensFavoritos.map((produto) => (
              <article key={produto.id} className="product-card" onClick={() => {}}>
                <button
                  type="button"
                  className="product-card__favorito product-card__favorito--ativo"
                  aria-pressed="true"
                  onClick={(e) => {
                    e.stopPropagation()
                    toggleFavorito(produto.id)
                  }}
                >
                  <span aria-hidden="true">♥</span>
                </button>
                <div className="product-card__image-wrap">
                  <img src={produto.imagem} alt={produto.nome} loading="lazy" />
                </div>
                <h3 className="product-card__name">{produto.nome}</h3>
              </article>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}

export default Favorites

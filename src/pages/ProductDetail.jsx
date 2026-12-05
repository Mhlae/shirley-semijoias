import { useParams, useNavigate, Link } from 'react-router-dom'
import { useFavorites } from '../context/FavoritesContext'
import produtos from '../data/produtos.json'
import './ProductDetail.css'

function ProductDetail() {
  const { id } = useParams()
  const navigate = useNavigate()
  const { toggleFavorito, isFavorito } = useFavorites()

  const produtoId = Number(id)
  const produto = produtos.find((p) => p.id === produtoId)

  if (!produto) {
    return (
      <section className="product-detail product-detail--notfound">
        <div className="ds-container">
          <nav className="breadcrumb" aria-label="Navegação">
            <ol className="breadcrumb__list">
              <li className="breadcrumb__item">
                <Link to="/" className="breadcrumb__link">Início</Link>
              </li>
              <li className="breadcrumb__item">
                <span className="breadcrumb__link breadcrumb__link--ativo">Produto não encontrado</span>
              </li>
            </ol>
          </nav>
          <h2>Produto não encontrado</h2>
          <p>Não localizamos a peça solicitada.</p>
          <button type="button" className="btn btn--primario" onClick={() => navigate('/')}>
            Voltar ao catálogo
          </button>
        </div>
      </section>
    )
  }

  const produtosRelacionados = produtos
    .filter((p) => p.categoria === produto.categoria && p.id !== produto.id)
    .slice(0, 6)

  return (
    <section className="product-detail">
      <div className="ds-container">
        <nav className="breadcrumb" aria-label="Navegação">
          <ol className="breadcrumb__list">
            <li className="breadcrumb__item">
              <Link to="/" className="breadcrumb__link">Início</Link>
            </li>
            <li className="breadcrumb__item">
              <Link to={`/categoria/${encodeURIComponent(produto.categoria)}`} className="breadcrumb__link">
                {produto.categoria}
              </Link>
            </li>
            <li className="breadcrumb__item">
              <span className="breadcrumb__link breadcrumb__link--ativo">{produto.nome}</span>
            </li>
          </ol>
        </nav>

        <div className="product-detail__grid">
          <div className="product-detail__imagem">
            <img src={produto.imagem} alt={produto.nome} loading="eager" />
          </div>

          <div className="product-detail__conteudo">
            <p className="product-detail__categoria">{produto.categoria}</p>
            <h1 className="product-detail__titulo">{produto.nome}</h1>

            <div className="product-detail__acoes">
              <button
                type="button"
                className={`btn btn--favorito${isFavorito(produto.id) ? ' btn--favorito--ativo' : ''}`}
                onClick={() => toggleFavorito(produto.id)}
                aria-pressed={isFavorito(produto.id)}
                aria-label={isFavorito(produto.id) ? 'Remover dos favoritos' : 'Adicionar aos favoritos'}
              >
                <span aria-hidden="true">{isFavorito(produto.id) ? '♥' : '♡'}</span>
              </button>

              <button type="button" className="btn btn--primario btn--selecionar" onClick={() => {}}>
                Selecionar para compra
              </button>
            </div>

            <div className="product-detail__selos">
              <div className="selo">
                <span aria-hidden="true">✓</span>
                <span>Seleção múltipla para WhatsApp</span>
              </div>
              <div className="selo">
                <span aria-hidden="true">✓</span>
                <span>Atendimento direto pelo WhatsApp</span>
              </div>
              <div className="selo">
                <span aria-hidden="true">✓</span>
                <span>Preço e condições combinados na venda</span>
              </div>
            </div>
          </div>
        </div>

        <section className="relacionados">
          <h2 className="section-title">Veja também</h2>
          <div className="relacionados__grid">
            {produtosRelacionados.length > 0 ? (
              produtosRelacionados.map((p) => (
                <article key={p.id} className="relacionado__card" onClick={() => navigate(`/produto/${p.id}`)} role="button" tabIndex={0}>
                  <div className="relacionado__imagem-wrap">
                    <img src={p.imagem} alt={p.nome} loading="lazy" />
                  </div>
                  <p className="relacionado__nome">{p.nome}</p>
                </article>
              ))
            ) : (
              <p className="relacionado__vazio">Sem outros produtos nesta categoria no momento.</p>
            )}
          </div>
        </section>
      </div>
    </section>
  )
}

export default ProductDetail

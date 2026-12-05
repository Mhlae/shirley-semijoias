import { useMemo, useCallback } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import ProductCard from './ProductCard'
import './ProductGrid.css'

function ProductGrid({ produtos, categoriaAtiva, produtosSelecionados, onAlternarSelecao }) {
  const { nome: categoriaDaUrl } = useParams()
  const navigate = useNavigate()

  const categoriaEfetiva = categoriaAtiva || categoriaDaUrl || null

  const produtosFiltrados = useMemo(() => {
    if (!categoriaEfetiva || categoriaEfetiva === 'TODOS') return produtos
    return produtos.filter((p) => p.categoria === categoriaEfetiva)
  }, [produtos, categoriaEfetiva])

  const produtosOrdenados = useMemo(() => {
    return [...produtosFiltrados].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'))
  }, [produtosFiltrados])

  const handleAlternar = useCallback((id) => {
    onAlternarSelecao(id)
  }, [onAlternarSelecao])

  const handleVoltar = useCallback(() => {
    navigate('/')
  }, [navigate])

  const titulo = categoriaEfetiva ? categoriaEfetiva : 'Todos os produtos'

  return (
    <section className="products" id="produtos" aria-labelledby="products-title">
      <div className="section-heading products__header">
        <div>
          {categoriaEfetiva && categoriaEfetiva !== 'TODOS' ? (
            <>
              <button
                type="button"
                className="products__back-btn"
                onClick={handleVoltar}
                aria-label="Voltar para categorias"
              >
                <span aria-hidden="true">‹</span>
              </button>
              <div className="products__title-group">
                <p className="eyebrow">Seleção Shirley</p>
                <h2 id="products-title">{titulo}</h2>
              </div>
            </>
          ) : (
            <div className="products__title-group">
              <p className="eyebrow">Seleção Shirley</p>
              <h2 id="products-title">{titulo}</h2>
            </div>
          )}
        </div>
        <div className="products__controls">
          <span className="product-count">{produtosOrdenados.length} peças</span>
        </div>
      </div>

      {produtosOrdenados.length > 0 ? (
        <div className="products__grid">
          {produtosOrdenados.map((produto) => (
            <ProductCard
              key={produto.id}
              produto={produto}
              selecionado={produtosSelecionados.has(produto.id)}
              onAlternarSelecao={handleAlternar}
              onToggleFavorito={() => {}}
              isFavorito={false}
            />
          ))}
        </div>
      ) : (
        <div className="empty-state">
          <span aria-hidden="true">⌕</span>
          <h3>Nenhuma peça encontrada</h3>
          <p>Experimente outra categoria ou ajuste a busca.</p>
        </div>
      )}
    </section>
  )
}

export default ProductGrid

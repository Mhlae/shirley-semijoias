import { useState, useCallback } from 'react'
import { useNavigate } from 'react-router-dom'
import './CategoryScroller.css'

function CategoryScroller({ categorias, onSelectCategoria }) {
  const [ativo, setAtivo] = useState(null)
  const navigate = useNavigate()

  const selecionar = useCallback((nome) => {
    setAtivo(nome)
    if (onSelectCategoria) onSelectCategoria(nome)
    navigate(`/categoria/${encodeURIComponent(nome)}`)
  }, [navigate, onSelectCategoria])

  return (
    <section className="categories" aria-labelledby="categories-title">
      <h2 className="section-title" id="categories-title">Categorias</h2>
      <div className="categories__scroll" role="list" aria-label="Categorias">
        {categorias.map((categoria) => {
          const estaAtivo = ativo === categoria.nome
          return (
            <button
              type="button"
              key={categoria.id}
              className={`category-card${estaAtivo ? ' category-card--ativo' : ''}`}
              onClick={() => selecionar(categoria.nome)}
            >
              <div className="category-card__image-wrap">
                <img src={categoria.imagem} alt={categoria.nome} loading="lazy" />
              </div>
              <span className="category-card__name">{categoria.nome}</span>
            </button>
          )
        })}
      </div>
    </section>
  )
}

export default CategoryScroller

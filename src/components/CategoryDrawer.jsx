import './CategoryDrawer.css'

function CategoryDrawer({ categorias, ativo, onSelect, onFechar }) {
  return (
    <>
      {ativo && (
        <>
          <div
            className="category-drawer__overlay"
            onClick={onFechar}
            onKeyDown={(e) => e.key === 'Escape' && onFechar()}
            tabIndex={-1}
            role="button"
            aria-label="Fechar menu de categorias"
          />
          <div className="category-drawer__panel" role="dialog" aria-modal="true" aria-labelledby="drawer-categorias-title">
            <button type="button" className="category-drawer__fechar" onClick={onFechar} aria-label="Fechar">×</button>
            <h2 id="drawer-categorias-title" className="category-drawer__titulo">Categorias</h2>
            <div className="category-drawer__lista">
              <button
                type="button"
                className={`category-drawer__item${ativo === 'TODOS' ? ' category-drawer__item--ativo' : ''}`}
                onClick={() => { onSelect('TODOS'); onFechar() }}
              >
                Todas as categorias
              </button>
              {categorias.map((categoria) => (
                <button
                  key={categoria.id}
                  type="button"
                  className={`category-drawer__item${ativo === categoria.nome ? ' category-drawer__item--ativo' : ''}`}
                  onClick={() => { onSelect(categoria.nome); onFechar() }}
                >
                  {categoria.nome}
                </button>
              ))}
            </div>
          </div>
        </>
      )}
    </>
  )
}

export default CategoryDrawer

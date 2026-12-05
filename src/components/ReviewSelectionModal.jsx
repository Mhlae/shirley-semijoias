import './ReviewSelectionModal.css'

function ReviewSelectionModal({
  visivel,
  itens,
  onRemover,
  onLimpar,
  onComprar,
  onFechar,
}) {
  if (!visivel) return null

  const total = itens.length

  return (
    <>
      <div
        className="review-modal__overlay"
        onClick={onFechar}
        role="button"
        aria-label="Fechar revisão de seleção"
      />
      <div className="review-modal__panel" role="dialog" aria-modal="true" aria-labelledby="review-modal-title">
        <button type="button" className="review-modal__fechar" onClick={onFechar} aria-label="Fechar">×</button>
        <h2 id="review-modal-title" className="review-modal__titulo">Revisar seleção ({total})</h2>

        <div className="review-modal__lista" role="list" aria-label="Itens selecionados">
          {itens.map((produto) => (
            <div key={produto.id} className="review-modal__item">
              <div className="review-modal__imagem-wrap">
                <img src={produto.imagem} alt={produto.nome} loading="lazy" />
              </div>
              <div className="review-modal__info">
                <div className="review-modal__nome">{produto.nome}</div>
                <div className="review-modal__categoria">{produto.categoria}</div>
              </div>
              <button
                type="button"
                className="review-modal__remover"
                onClick={() => onRemover(produto.id)}
                aria-label={`Remover ${produto.nome} da seleção`}
              >
                ×
              </button>
            </div>
          ))}
        </div>

        <div className="review-modal__acoes">
          <button type="button" className="review-modal__btn-limpar" onClick={onLimpar} disabled={total === 0}>
            Limpar seleção
          </button>
          <button
            type="button"
            className="review-modal__btn-comprar"
            onClick={onComprar}
            disabled={total === 0}
          >
            Comprar pelo WhatsApp ({total})
          </button>
        </div>
      </div>
    </>
  )
}

export default ReviewSelectionModal

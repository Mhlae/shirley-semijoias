import { useState } from 'react'
import ReviewSelectionModal from './ReviewSelectionModal'
import Toast from './Toast'
import './PurchaseBar.css'

function PurchaseBar({ quantidade, onComprar, itens, onRemover, onLimpar }) {
  const [revisaoAberta, setRevisaoAberta] = useState(false)
  const [toastVisivel, setToastVisivel] = useState(false)
  const [toastMensagem, setToastMensagem] = useState('')

  const descricaoQuantidade = `${quantidade} ${quantidade === 1 ? 'item selecionado' : 'itens selecionados'}`

  const handleComprar = () => {
    if (quantidade === 0) return
    onComprar()
    setToastMensagem('Seleção enviada para o WhatsApp.')
    setToastVisivel(true)
    setRevisaoAberta(false)
    setTimeout(() => setToastVisivel(false), 4000)
  }

  const handleLimpar = () => {
    onLimpar()
    setToastMensagem('Seleção limpa.')
    setToastVisivel(true)
    setRevisaoAberta(false)
    setTimeout(() => setToastVisivel(false), 3000)
  }

  return (
    <>
      <aside className="purchase-bar" aria-label="Produtos selecionados">
        <span className="purchase-bar__count" aria-live="polite">{descricaoQuantidade}</span>
        <button
          className="purchase-bar__button purchase-bar__button--revisar"
          type="button"
          onClick={() => setRevisaoAberta(true)}
          disabled={quantidade === 0}
          aria-label={quantidade === 0 ? 'Selecione produtos para revisar' : 'Revisar seleção'}
        >
          Revisar
        </button>
        <button
          className="purchase-bar__button purchase-bar__button--comprar"
          type="button"
          onClick={handleComprar}
          disabled={quantidade === 0}
        >
          Comprar pelo WhatsApp ({quantidade})
        </button>
      </aside>

      <ReviewSelectionModal
        visivel={revisaoAberta}
        itens={itens}
        onRemover={onRemover}
        onLimpar={handleLimpar}
        onComprar={handleComprar}
        onFechar={() => setRevisaoAberta(false)}
      />

      <Toast
        mensagem={toastMensagem}
        visivel={toastVisivel}
        onFechar={() => setToastVisivel(false)}
      />
    </>
  )
}

export default PurchaseBar

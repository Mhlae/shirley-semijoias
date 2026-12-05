import './Toast.css'

function Toast({ mensagem, visivel, onFechar }) {
  if (!visivel) return null

  return (
    <div className="toast" role="alert" aria-live="polite" aria-atomic="true">
      <span className="toast__mensagem">{mensagem}</span>
      <button type="button" className="toast__fechar" onClick={onFechar} aria-label="Fechar notificação">×</button>
    </div>
  )
}

export default Toast

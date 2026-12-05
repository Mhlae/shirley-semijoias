import { Component } from 'react'

class ErrorBoundary extends Component {
  state = { hasError: false, error: null, info: null }

  static getDerivedStateFromError(error) {
    return { hasError: true, error }
  }

  componentDidCatch(error, errorInfo) {
    this.setState({ info: errorInfo })
    // Log para o console do navegador
    console.error('[Shirley ErrorBoundary] Erro capturado:', error, errorInfo)
  }

  render() {
    if (this.state.hasError) {
      return (
        <div className="error-boundary" style={errorStyles.container}>
          <h2 style={errorStyles.title}>Ocorreu um erro ao carregar a loja</h2>
          <p style={errorStyles.message}>
            {this.state.error?.message || 'Erro desconhecido'}
          </p>
          <button
            type="button"
            onClick={() => {
              this.setState({ hasError: false, error: null, info: null })
              window.location.reload()
            }}
            style={errorStyles.button}
          >
            Recarregar página
          </button>
          {process.env.NODE_ENV === 'development' && this.state.info && (
            <details style={errorStyles.details}>
              <summary>Detalhes do erro</summary>
              <pre style={errorStyles.pre}>{this.state.info.componentStack}</pre>
            </details>
          )}
        </div>
      )
    }

    return this.props.children
  }
}

const errorStyles = {
  container: {
    padding: '40px 20px',
    textAlign: 'center',
    fontFamily: 'system-ui, sans-serif',
    background: '#fff3f3',
    border: '1px solid #ffe3e3',
    color: '#b3261e',
  },
  title: { margin: '0 0 12px', fontSize: '1.5rem', fontWeight: '700' },
  message: { margin: '0 0 20px', fontSize: '1rem', color: '#6b201a' },
  button: {
    padding: '10px 20px',
    fontSize: '0.95rem',
    background: '#b3261e',
    color: '#fff',
    border: '0',
    borderRadius: '6px',
    cursor: 'pointer',
  },
  details: { marginTop: '20px', textAlign: 'left', fontSize: '0.85rem' },
  pre: { margin: '10px 0 0', padding: '10px', background: '#fff', overflow: 'auto' },
}

export default ErrorBoundary

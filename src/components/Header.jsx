import { useState } from 'react'
import { Link } from 'react-router-dom'
import ThemeToggle from './ThemeToggle'
import SearchSuggestions from './SearchSuggestions'
import './Header.css'

function Header({ selecionados }) {
  const [menuAberto, setMenuAberto] = useState(false)
  const [termoBusca, setTermoBusca] = useState('')

  const irParaBusca = () => {
    const t = termoBusca.trim()
    if (!t) return
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <header className="header">
      <div className="header__inner">
        <Link to="/" className="header__brand" aria-label="Shirley Semijoias - início">
          <span className="header__brand-name">Shirley</span>
          <span className="header__brand-sub">Semijoias</span>
        </Link>

        <div className="header__busca">
          <SearchSuggestions
            valor=""
            onSelect={() => {}}
            onChange={setTermoBusca}
          />
          <button
            type="button"
            className="header__busca-botao"
            onClick={irParaBusca}
            aria-label="Pesquisar"
          >
            ⌕
          </button>
        </div>

        <nav className="header__acoes" aria-label="Ações da loja">
          <Link
            to="/favoritos"
            className="header__icon-btn header__icon-btn--favoritos"
            aria-label={`Favoritos (${selecionados})`}
            title="Meus favoritos"
          >
            <span aria-hidden="true">♡</span>
          </Link>
          <ThemeToggle />
          <button
            type="button"
            className="header__icon-btn header__icon-btn--menu"
            onClick={() => setMenuAberto((a) => !a)}
            aria-label={menuAberto ? 'Fechar menu' : 'Abrir menu'}
            aria-expanded={menuAberto}
          >
            <span aria-hidden="true">☰</span>
          </button>
        </nav>
      </div>

      {menuAberto && (
        <div
          className="header__menu-overlay"
          onClick={() => setMenuAberto(false)}
          aria-hidden="true"
        />
      )}
    </header>
  )
}

export default Header

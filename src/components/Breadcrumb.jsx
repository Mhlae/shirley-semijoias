import './Breadcrumb.css'
import { Link } from 'react-router-dom'

function Breadcrumb({ itens }) {
  if (!itens || itens.length === 0) return null

  return (
    <nav className="breadcrumb" aria-label="Navegação">
      <ol className="breadcrumb__list">
        {itens.map(({ rotulo, para, ativo }, index) => (
          <li key={index} className="breadcrumb__item" aria-current={ativo ? 'page' : undefined}>
            {index > 0 && <span className="breadcrumb__separator" aria-hidden="true">/</span>}
            {para ? (
              <Link to={para} className={`breadcrumb__link${ativo ? ' breadcrumb__link--ativo' : ''}`} aria-current={ativo ? 'page' : undefined}>
                {rotulo}
              </Link>
            ) : (
              <span className="breadcrumb__link breadcrumb__link--ativo">{rotulo}</span>
            )}
          </li>
        ))}
      </ol>
    </nav>
  )
}

export default Breadcrumb

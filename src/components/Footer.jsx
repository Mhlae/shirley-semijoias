import './Footer.css'
import { NUMERO_WHATSAPP } from '../constants'

function Footer() {
  return (
    <footer className="footer" id="atendimento">
      <div className="footer__inner">
        <div className="footer__col">
          <h2 className="footer__title">Shirley Semijoias</h2>
          <p className="footer__text">Semijoias com qualidade e estilo para você brilhar todos os dias.</p>
          <p className="footer__text" style={{ marginTop: 'var(--ds-space-2)' }}>
            Av. Pedro Lessa, 2847 A, Sala 11, Embaré — Santos/SP
          </p>
        </div>
        <div className="footer__col">
          <h2 className="footer__title">Institucional</h2>
          <a href="#" className="footer__link">Quem somos</a>
          <a href="#" className="footer__link">Política de troca</a>
          <a href="#" className="footer__link">Perguntas frequentes</a>
        </div>
        <div className="footer__col">
          <h2 className="footer__title">Contato</h2>
          <a href={`https://wa.me/${NUMERO_WHATSAPP}`} className="footer__link">WhatsApp: (13) 99733-5930</a>
          <a href="mailto:contato@shirleysemijoias.com.br" className="footer__link">E-mail</a>
          <a href="#" className="footer__link">Instagram</a>
        </div>
        <div className="footer__col">
          <h2 className="footer__title">Redes</h2>
          <a href="#" className="footer__link">Instagram @shirleysemijoias</a>
          <a href="#" className="footer__link">TikTok</a>
        </div>
      </div>
      <div className="footer__bottom">
        © {new Date().getFullYear()} Shirley Semijoias — Todos os direitos reservados.
      </div>
    </footer>
  )
}

export default Footer

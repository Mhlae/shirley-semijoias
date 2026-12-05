import { useState, useEffect, useCallback, useRef } from 'react'
import produtos from '../data/produtos.json'
import './Carousel.css'

const SLIDES = [
  {
    chave: 'elegancia',
    layout: 'full',
    imagem: produtos[0]?.imagem || '',
    titulo: 'A elegância que você merece',
    subtitulo:
      'Descubra peças exclusivas desenhadas para destacar a sua beleza natural.',
    cta: 'Explorar Coleção',
    ctaAcao: '/',
  },
  {
    chave: 'antialergico',
    layout: 'split',
    imagem: produtos[1]?.imagem || '',
    imagemLado: 'esquerda',
    titulo: 'Brilho que dura. Cuidado que fica.',
    subtitulo:
      'Nossa linha antialérgica é folheada a ouro, garantindo sofisticação e bem-estar para o seu dia a dia.',
    cta: 'Conhecer Linha Antialérgica',
    ctaAcao: '/categoria/ANTIALÉRGICOS',
    ctaSecundario: true,
  },
  {
    chave: 'presente',
    layout: 'split-invertido',
    imagem: produtos[2]?.imagem || '',
    imagemLado: 'direita',
    titulo: 'Surpreenda quem você ama',
    subtitulo:
      'Encontre a peça ideal para eternizar momentos especiais. Embalagens exclusivas para presente.',
    cta: 'Separar um Presente',
    ctaAcao: '/',
  },
  {
    chave: 'tendencias',
    layout: 'full',
    imagem: produtos[3]?.imagem || '',
    titulo: 'Os favoritos da estação',
    subtitulo:
      'Eleve o seu look com as peças mais desejadas do momento. Anéis e braceletes que roubam a cena.',
    cta: 'Ver Mais Vendidos',
    ctaAcao: '/',
  },
]

function Carousel() {
  const [indiceAtivo, setIndiceAtivo] = useState(0)
  const [pause, setPause] = useState(false)
  const touchStartX = useRef(0)
  const touchEndX = useRef(0)
  const timerRef = useRef(null)

  const totalSlides = SLIDES.length

  const proximoSlide = useCallback(() => {
    setIndiceAtivo((i) => (i + 1) % totalSlides)
  }, [totalSlides])

  const slideAnterior = useCallback(() => {
    setIndiceAtivo((i) => (i - 1 + totalSlides) % totalSlides)
  }, [totalSlides])

  const irParaSlide = useCallback((index) => {
    setIndiceAtivo(index)
  }, [])

  useEffect(() => {
    if (pause) return
    timerRef.current = setInterval(() => {
      proximoSlide()
    }, 5000)
    return () => {
      if (timerRef.current) clearInterval(timerRef.current)
    }
  }, [pause, proximoSlide])

  const handleTouchStart = (e) => {
    touchStartX.current = e.touches[0].clientX
  }

  const handleTouchEnd = (e) => {
    touchEndX.current = e.changedTouches[0].clientX
    const diferenca = touchStartX.current - touchEndX.current
    if (Math.abs(diferenca) > 50) {
      if (diferenca > 0) proximoSlide()
      else slideAnterior()
    }
  }

  return (
    <section className="hero-carousel" aria-label="Destaques da loja">
      <div
        className="hero-carousel__viewport"
        onMouseEnter={() => setPause(true)}
        onMouseLeave={() => setPause(false)}
        onTouchStart={handleTouchStart}
        onTouchEnd={handleTouchEnd}
        style={{ touchAction: 'pan-y' }}
      >
        <div className="hero-carousel__track">
          {SLIDES.map((slide, i) => (
            <div
              key={slide.chave}
              className={`hero-carousel__slide${i === indiceAtivo ? ' hero-carousel__slide--ativo' : ''}`}
            >
              {slide.layout === 'full' && (
                <div className="hero-slide__full">
                  <div className="hero-slide__imagem-wrap">
                    <img
                      src={slide.imagem}
                      alt=""
                      className="hero-slide__imagem"
                      loading="lazy"
                    />
                    <div className="hero-slide__overlay" />
                  </div>
                  <div className="hero-slide__conteudo hero-slide__conteudo--esquerda">
                    <h1 className="hero-slide__titulo">{slide.titulo}</h1>
                    <p className="hero-slide__subtitulo">{slide.subtitulo}</p>
                    <button
                      type="button"
                      className={`hero-slide__cta${slide.ctaSecundario ? ' hero-slide__cta--secundario' : ''}`}
                      onClick={() => {
                        window.location.href = slide.ctaAcao
                      }}
                    >
                      {slide.cta}
                    </button>
                  </div>
                </div>
              )}
              {slide.layout === 'split' && (
                <div className="hero-slide__split">
                  {slide.imagemLado === 'esquerda' ? (
                    <>
                      <div className="hero-slide__imagem-coluna">
                        <div className="hero-slide__imagem-wrap">
                          <img
                            src={slide.imagem}
                            alt=""
                            className="hero-slide__imagem"
                            loading="lazy"
                          />
                        </div>
                      </div>
                      <div className="hero-slide__conteudo-coluna hero-slide__conteudo--centro">
                        <h1 className="hero-slide__titulo">{slide.titulo}</h1>
                        <p className="hero-slide__subtitulo">{slide.subtitulo}</p>
                        <button
                          type="button"
                          className={`hero-slide__cta${slide.ctaSecundario ? ' hero-slide__cta--secundario' : ''}`}
                          onClick={() => {
                            window.location.href = slide.ctaAcao
                          }}
                        >
                          {slide.cta}
                        </button>
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="hero-slide__conteudo-coluna hero-slide__conteudo--centro">
                        <h1 className="hero-slide__titulo">{slide.titulo}</h1>
                        <p className="hero-slide__subtitulo">{slide.subtitulo}</p>
                        <button
                          type="button"
                          className={`hero-slide__cta${slide.ctaSecundario ? ' hero-slide__cta--secundario' : ''}`}
                          onClick={() => {
                            window.location.href = slide.ctaAcao
                          }}
                        >
                          {slide.cta}
                        </button>
                      </div>
                      <div className="hero-slide__imagem-coluna">
                        <div className="hero-slide__imagem-wrap">
                          <img
                            src={slide.imagem}
                            alt=""
                            className="hero-slide__imagem"
                            loading="lazy"
                          />
                        </div>
                      </div>
                    </>
                  )}
                </div>
              )}
              {slide.layout === 'split-invertido' && (
                <div className="hero-slide__split hero-slide__split--invertido">
                  <div className="hero-slide__conteudo-coluna hero-slide__conteudo--esquerda">
                    <h1 className="hero-slide__titulo">{slide.titulo}</h1>
                    <p className="hero-slide__subtitulo">{slide.subtitulo}</p>
                    <button
                      type="button"
                      className={`hero-slide__cta${slide.ctaSecundario ? ' hero-slide__cta--secundario' : ''}`}
                      onClick={() => {
                        window.location.href = slide.ctaAcao
                      }}
                    >
                      {slide.cta}
                    </button>
                  </div>
                  <div className="hero-slide__imagem-coluna">
                    <div className="hero-slide__imagem-wrap">
                      <img
                        src={slide.imagem}
                        alt=""
                        className="hero-slide__imagem"
                        loading="lazy"
                      />
                    </div>
                  </div>
                </div>
              )}
            </div>
          ))}
        </div>
        <div className="hero-carousel__dots" role="tablist" aria-label="Slides">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              type="button"
              className={`hero-carousel__dot${i === indiceAtivo ? ' hero-carousel__dot--ativo' : ''}`}
              onClick={() => irParaSlide(i)}
              aria-label={`Ir para o slide ${i + 1}`}
              aria-current={i === indiceAtivo ? 'true' : undefined}
            />
          ))}
        </div>
      </div>

      <button
        type="button"
        className="hero-carousel__seta hero-carousel__seta--esquerda"
        onClick={slideAnterior}
        aria-label="Slide anterior"
      >
        <span aria-hidden="true">‹</span>
      </button>
      <button
        type="button"
        className="hero-carousel__seta hero-carousel__seta--direita"
        onClick={proximoSlide}
        aria-label="Próximo slide"
      >
        <span aria-hidden="true">›</span>
      </button>
    </section>
  )
}

export default Carousel

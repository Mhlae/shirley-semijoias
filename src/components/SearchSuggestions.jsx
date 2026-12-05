import { useState, useEffect } from 'react'
import produtos from '../data/produtos.json'
import './SearchSuggestions.css'

const DEBOUNCE_MS = 300
const MIN_CARACTERES = 2

function SearchSuggestions({ valor, onSelect, onChange }) {
  const [termo, setTermo] = useState(valor)
  const [sugestoes, setSugestoes] = useState([])
  const [aberto, setAberto] = useState(false)

  useEffect(() => {
    setTermo(valor)
  }, [valor])

  useEffect(() => {
    const timer = setTimeout(() => {
      const t = termo.trim().toLocaleLowerCase()
      if (t.length < MIN_CARACTERES) {
        setSugestoes([])
        setAberto(false)
        return
      }
      const visto = new Set()
      const lista = []
      for (const p of produtos) {
        const nome = p.nome.toLocaleLowerCase()
        const cat = p.categoria.toLocaleLowerCase()
        if (nome.includes(t) || cat.includes(t)) {
          const chave = `${p.id}|${p.nome}`
          if (!visto.has(chave)) {
            visto.add(chave)
            lista.push(p)
          }
          if (lista.length >= 8) break
        }
      }
      setSugestoes(lista)
      setAberto(lista.length > 0)
    }, DEBOUNCE_MS)
    return () => clearTimeout(timer)
  }, [termo])

  const destacar = (texto, termoBusca) => {
    const t = termoBusca.trim().toLocaleLowerCase()
    if (!t) return texto
    const idx = texto.toLocaleLowerCase().indexOf(t)
    if (idx === -1) return texto
    return (
      <>
        {texto.slice(0, idx)}
        <mark className="sugestao__destaque">{texto.slice(idx, idx + t.length)}</mark>
        {texto.slice(idx + t.length)}
      </>
    )
  }

  const selecionar = (produto) => {
    setSugestoes([])
    setAberto(false)
    setTermo('')
    onSelect(produto)
  }

  return (
    <div className="search-suggestions" position="relative">
      {aberto && sugestoes.length > 0 && (
        <ul className="sugestoes-lista" role="listbox" aria-label="Sugestões de busca">
          {sugestoes.map((produto) => (
            <li
              key={produto.id}
              className="sugestao-item"
              role="option"
              onClick={() => selecionar(produto)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') {
                  e.preventDefault()
                  selecionar(produto)
                }
              }}
              tabIndex={-1}
            >
              <img
                className="sugestao__imagem"
                src={produto.imagem}
                alt=""
                loading="lazy"
                aria-hidden="true"
              />
              <div className="sugestao__texto">
                <div className="sugestao__nome">{destacar(produto.nome, termo)}</div>
                <div className="sugestao__categoria">{produto.categoria}</div>
              </div>
            </li>
          ))}
        </ul>
      )}
      <input
        className="sugestao__input"
        type="search"
        value={termo}
        onChange={(e) => {
          setTermo(e.target.value)
          onChange(e.target.value)
        }}
        placeholder="Buscar produtos"
        aria-label="Buscar produtos"
      />
    </div>
  )
}

export default SearchSuggestions

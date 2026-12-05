import { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import CategoryScroller from './components/CategoryScroller'
import ProductGrid from './components/ProductGrid'
import PurchaseBar from './components/PurchaseBar'
import Footer from './components/Footer'
import Carousel from './components/Carousel'
import ProductDetail from './pages/ProductDetail'
import Favorites from './pages/Favorites'
import categorias from './data/categorias.json'
import produtos from './data/produtos.json'
import { NUMERO_WHATSAPP } from './constants'
import './App.css'

function App() {
  const [produtosSelecionados, setProdutosSelecionados] = useState(() => new Set())

  const alternarSelecao = (produtoId) => {
    setProdutosSelecionados((selecionados) => {
      const atualizados = new Set(selecionados)
      if (atualizados.has(produtoId)) {
        atualizados.delete(produtoId)
      } else {
        atualizados.add(produtoId)
      }
      return atualizados
    })
  }

  const removerSelecao = (produtoId) => {
    setProdutosSelecionados((selecionados) => {
      const atualizados = new Set(selecionados)
      atualizados.delete(produtoId)
      return atualizados
    })
  }

  const limparSelecao = () => setProdutosSelecionados(new Set())

  const enviarParaWhatsApp = () => {
    const itens = produtos.filter((produto) => produtosSelecionados.has(produto.id))
    if (itens.length === 0) return

    const mensagem = [
      'Olá! Tenho interesse nos seguintes produtos:',
      '',
      ...itens.flatMap((produto) => [`• ${produto.nome}`, produto.categoria, produto.imagem, '']),
      'Aguardo o retorno. Obrigado!',
    ].join('\n')
    const link = `https://wa.me/${NUMERO_WHATSAPP}?text=${encodeURIComponent(mensagem)}`
    window.open(link, '_blank')
  }

  const produtosSelecionadosLista = produtos.filter((p) => produtosSelecionados.has(p.id))

  return (
    <div className="app" id="inicio">
      <Header selecionados={produtosSelecionados.size} />

      <main className="app__main">
        <Routes>
          <Route
            path="/"
            element={
              <div className="catalogo">
                <Carousel />
                <CategoryScroller categorias={categorias} />
                <ProductGrid
                  produtos={produtos}
                  categoriaAtiva={null}
                  produtosSelecionados={produtosSelecionados}
                  onAlternarSelecao={alternarSelecao}
                />
              </div>
            }
          />
          <Route
            path="/categoria/:nome"
            element={
              <ProductGrid
                produtos={produtos}
                categoriaAtiva={null}
                produtosSelecionados={produtosSelecionados}
                onAlternarSelecao={alternarSelecao}
              />
            }
          />
          <Route path="/produto/:id" element={<ProductDetail />} />
          <Route path="/favoritos" element={<Favorites />} />
        </Routes>
      </main>

      <PurchaseBar
        quantidade={produtosSelecionados.size}
        onComprar={enviarParaWhatsApp}
        itens={produtosSelecionadosLista}
        onRemover={removerSelecao}
        onLimpar={limparSelecao}
      />

      <Footer />
    </div>
  )
}

export default App

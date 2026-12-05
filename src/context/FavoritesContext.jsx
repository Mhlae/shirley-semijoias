import { createContext, useContext, useCallback, useState, useEffect } from 'react'

const STORAGE_KEY = 'shirley-favoritos'

const FavoritesContext = createContext(null)

export function FavoritesProvider({ children }) {
  const [favoritos, setFavoritos] = useState(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY)
      return raw ? new Set(JSON.parse(raw)) : new Set()
    } catch {
      return new Set()
    }
  })

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([...favoritos]))
    } catch {
      // silencioso: localStorage pode estar indisponível em modo privado
    }
  }, [favoritos])

  const toggleFavorito = useCallback((produtoId) => {
    setFavoritos((atual) => {
      const proximo = new Set(atual)
      if (proximo.has(produtoId)) proximo.delete(produtoId)
      else proximo.add(produtoId)
      return proximo
    })
  }, [])

  const isFavorito = useCallback((produtoId) => favoritos.has(produtoId), [favoritos])

  return (
    <FavoritesContext.Provider value={{ favoritos, toggleFavorito, isFavorito }}>
      {children}
    </FavoritesContext.Provider>
  )
}

export function useFavorites() {
  const context = useContext(FavoritesContext)
  if (!context) throw new Error('useFavorites deve ser usado dentro de FavoritesProvider')
  return context
}

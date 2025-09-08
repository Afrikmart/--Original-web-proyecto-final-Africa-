import { createContext, useContext, useEffect, useMemo, useState } from 'react'
import productsData from '../data/products.json'

const ProductsContext = createContext(null)
export const useProducts = ()=> useContext(ProductsContext)

export function ProductsProvider({children}){
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [wishlist, setWishlist] = useState(()=>{
    const saved = localStorage.getItem('africa:wishlist')
    return saved? JSON.parse(saved): []
  })
  const [products, setProducts] = useState(productsData)

  useEffect(()=>{
    localStorage.setItem('africa:wishlist', JSON.stringify(wishlist))
  },[wishlist])

  const filtered = useMemo(()=>{
    const q = query.toLowerCase()
    return products.filter(p=>{
      const okCat = category==='all' || p.category===category
      const okText = [p.title, p.description].join(' ').toLowerCase().includes(q)
      return okCat && okText
    })
  },[products, query, category])

  const toggleFav = (id)=>{
    setWishlist(prev=> prev.includes(id)? prev.filter(x=>x!==id): [...prev, id])
  }

  return <ProductsContext.Provider value={{products, filtered, query, setQuery, category, setCategory, wishlist, toggleFav}}>
    {children}
  </ProductsContext.Provider>
}

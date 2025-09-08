import { useProducts } from '../context/ProductsContext'
import { useMemo } from 'react'

export default function Dashboard(){
  const { products, wishlist } = useProducts()
  const stats = useMemo(()=>{
    const byCat = products.reduce((acc,p)=>{ acc[p.category]=(acc[p.category]||0)+1; return acc },{})
    const avgPrice = products.reduce((s,p)=> s+p.price,0) / products.length
    return { total: products.length, byCat, avgPrice: Number(avgPrice.toFixed(2)), favs: wishlist.length }
  },[products, wishlist])
  return (
    <section className="grid" style={{gridTemplateColumns:'repeat(auto-fit,minmax(240px,1fr))'}}>
      <div className="card"><h3>Total productos</h3><strong style={{fontSize:28}}>{stats.total}</strong></div>
      <div className="card"><h3>Favoritos ❤️</h3><strong style={{fontSize:28}}>{stats.favs}</strong></div>
      <div className="card"><h3>Precio promedio</h3><strong style={{fontSize:28}}>${stats.avgPrice}</strong></div>
      <div className="card">
        <h3>Por categoría</h3>
        <ul>
          {Object.entries(stats.byCat).map(([k,v])=> <li key={k}>{k}: {v}</li>)}
        </ul>
      </div>
    </section>
  )
}

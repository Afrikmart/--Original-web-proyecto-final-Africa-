import { useProducts } from '../context/ProductsContext'
import ProductCard from '../components/ProductCard'

export default function Home(){
  const { filtered, setQuery, query, category, setCategory } = useProducts()
  const categories = ['all','ropa','accesorios','hogar','gadgets']
  return (
    <section>
      <div className="row" style={{justifyContent:'space-between', alignItems:'center', marginBottom:16}}>
        <input className="input" placeholder="Buscar productos..." value={query} onChange={e=>setQuery(e.target.value)} />
        <select className="input" style={{maxWidth:220}} value={category} onChange={e=>setCategory(e.target.value)}>
          {categories.map(c=> <option key={c} value={c}>{c}</option>)}
        </select>
      </div>
      <div className="grid">
        {filtered.map(p=> <ProductCard key={p.id} p={p} />)}
      </div>
    </section>
  )
}

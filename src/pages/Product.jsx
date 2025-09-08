import { useParams } from 'react-router-dom'
import { useProducts } from '../context/ProductsContext'
import RatingStars from '../components/RatingStars'
import { useCart } from '../context/CartContext'
import { useMemo } from 'react'

export default function Product(){
  const { id } = useParams()
  const { products, toggleFav, wishlist } = useProducts()
  const { add } = useCart()
  const product = useMemo(()=> products.find(p=> String(p.id)===String(id)), [products,id])
  if(!product) return <p>Producto no encontrado.</p>
  const fav = wishlist.includes(product.id)
  return (
    <article className="row" style={{gap:24}}>
      <img src={product.image} alt={product.title} style={{width:360, maxWidth:'100%', borderRadius:16}}/>
      <div style={{flex:1, display:'flex', flexDirection:'column', gap:12}}>
        <h2 style={{margin:0}}>{product.title}</h2>
        <RatingStars value={product.rating} />
        <div className="price" style={{fontSize:24}}>${product.price.toFixed(2)}</div>
        <p style={{color:'#9ca3af'}}>{product.description}</p>
        <div className="row">
          <button className="btn primary" onClick={()=>add(product)}>Agregar al carrito</button>
          <button className="btn" onClick={()=>toggleFav(product.id)}>{fav? 'Quitar ❤️':'Agregar ❤️'}</button>
        </div>
        <section className="card">
          <h3>Reseñas</h3>
          {product.reviews?.length? product.reviews.map((r,i)=>(
            <div key={i} style={{borderTop:'1px solid #1f2937', paddingTop:8, marginTop:8}}>
              <div style={{display:'flex', justifyContent:'space-between'}}>
                <strong>{r.author}</strong>
                <RatingStars value={r.rating}/>
              </div>
              <p style={{color:'#9ca3af'}}>{r.comment}</p>
            </div>
          )): <p style={{color:'#94a3b8'}}>Aún no hay reseñas.</p>}
        </section>
      </div>
    </article>
  )
}

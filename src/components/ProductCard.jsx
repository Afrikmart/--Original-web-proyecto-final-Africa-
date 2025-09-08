import { Link } from 'react-router-dom'
import RatingStars from './RatingStars'
import { useCart } from '../context/CartContext'
import { useProducts } from '../context/ProductsContext'

export default function ProductCard({p}){
  const { add } = useCart()
  const { wishlist, toggleFav } = useProducts()
  const fav = wishlist.includes(p.id)
  return (
    <div className="card" style={{position:'relative'}}>
      <div className="wishlist" onClick={()=>toggleFav(p.id)} title={fav? 'Quitar de Favoritos':'Agregar a Favoritos'}>
        {fav? '❤️':'🤍'}
      </div>
      <Link to={`/product/${p.id}`} style={{display:'block'}}>
        <img src={p.image} alt={p.title} style={{width:'100%', height:160, objectFit:'cover', borderRadius:12}}/>
      </Link>
      <div style={{display:'flex', justifyContent:'space-between', alignItems:'baseline'}}>
        <strong>{p.title}</strong>
        <span className="price">${p.price.toFixed(2)}</span>
      </div>
      <RatingStars value={p.rating} />
      <p style={{color:'#9ca3af', fontSize:14, minHeight:40}}>{p.description}</p>
      <div className="row">
        <button className="btn primary" onClick={()=>add(p)}>Agregar</button>
        <Link className="btn ghost" to={`/product/${p.id}`}>Detalles</Link>
      </div>
    </div>
  )
}

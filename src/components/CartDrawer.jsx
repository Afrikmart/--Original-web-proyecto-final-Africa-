import { useCart } from '../context/CartContext'

export default function CartDrawer({open, onClose}){
  const { items, remove, inc, dec, totals } = useCart()
  return (
    <>
      <div className={open? 'cart-backdrop open':'cart-backdrop'} onClick={onClose}></div>
      <aside className={open? 'cart-drawer open':'cart-drawer'}>
        <div style={{display:'flex', justifyContent:'space-between', alignItems:'center'}}>
          <h3>🛒 Tu Carrito</h3>
          <button className="btn" onClick={onClose}>Cerrar</button>
        </div>
        <div style={{overflow:'auto', flex:1, display:'flex', flexDirection:'column', gap:10}}>
          {items.length===0 && <p style={{color:'#94a3b8'}}>Tu carrito está vacío.</p>}
          {items.map(p=>(
            <div key={p.id} className="card" style={{flexDirection:'row', alignItems:'center', gap:10}}>
              <img src={p.image} alt={p.title} style={{width:64, height:64, objectFit:'cover', borderRadius:8}}/>
              <div style={{flex:1}}>
                <div style={{fontWeight:600}}>{p.title}</div>
                <div className="row" style={{alignItems:'center', justifyContent:'space-between'}}>
                  <div className="row" style={{alignItems:'center', gap:8}}>
                    <button className="btn" onClick={()=>dec(p.id)}>-</button>
                    <span>{p.qty}</span>
                    <button className="btn" onClick={()=>inc(p.id)}>+</button>
                  </div>
                  <div className="price">${(p.price*p.qty).toFixed(2)}</div>
                </div>
              </div>
              <button className="btn danger" onClick={()=>remove(p.id)}>✕</button>
            </div>
          ))}
        </div>
        <div className="card">
          <div style={{display:'flex', justifyContent:'space-between'}}>
            <strong>Subtotal</strong>
            <strong className="price">${totals.subtotal.toFixed(2)}</strong>
          </div>
          <button className="btn primary">Pagar</button>
        </div>
      </aside>
    </>
  )
}

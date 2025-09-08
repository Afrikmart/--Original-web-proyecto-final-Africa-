import { createContext, useContext, useMemo, useState } from 'react'

const CartContext = createContext(null)
export const useCart = ()=> useContext(CartContext)

export function CartProvider({children}){
  const [items, setItems] = useState([])
  const [open, setOpen] = useState(false)

  const toggle = ()=> setOpen(o=>!o)

  const add = (product)=>{
    setItems(prev=>{
      const i = prev.findIndex(p=>p.id===product.id)
      if(i>=0){
        const copy = [...prev]
        copy[i] = {...copy[i], qty: copy[i].qty+1}
        return copy
      }
      return [...prev, {...product, qty: 1}]
    })
    setOpen(true)
  }
  const remove = (id)=> setItems(prev=> prev.filter(p=>p.id!==id))
  const inc = (id)=> setItems(prev=> prev.map(p=> p.id===id? {...p, qty:p.qty+1}:p))
  const dec = (id)=> setItems(prev=> prev.map(p=> p.id===id? {...p, qty: Math.max(1,p.qty-1)}:p))

  const totals = useMemo(()=>{
    const subtotal = items.reduce((s,p)=> s + p.price * p.qty, 0)
    const count = items.reduce((s,p)=> s + p.qty, 0)
    return { subtotal, count }
  },[items])

  return <CartContext.Provider value={{items, add, remove, inc, dec, totals, open, toggle}}>{children}</CartContext.Provider>
}

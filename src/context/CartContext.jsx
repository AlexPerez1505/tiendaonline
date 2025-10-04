import { createContext, useContext, useMemo, useState } from 'react'

const CartCtx = createContext(null)
export const useCart = () => useContext(CartCtx)

export function CartProvider({ children }){
  const [items, setItems] = useState([]) // {id, name, price, qty, image_url}

  const add = (p, qty=1) => {
    setItems(prev=>{
      const i = prev.findIndex(x=>x.id===p.id)
      if (i>=0){
        const clone = [...prev]
        clone[i] = { ...clone[i], qty: clone[i].qty + qty }
        return clone
      }
      return [...prev, { id:p.id, name:p.name, price:p.price, image_url:p.image_url, qty }]
    })
  }
  const remove = (id) => setItems(prev=>prev.filter(x=>x.id!==id))
  const setQty = (id, qty) => setItems(prev=>prev.map(x=>x.id===id?{...x, qty:Math.max(1, qty)}:x))
  const clear = ()=> setItems([])

  const subtotal = useMemo(()=> items.reduce((s,i)=> s + i.price*i.qty, 0), [items])

  return (
    <CartCtx.Provider value={{ items, add, remove, setQty, clear, subtotal }}>
      {children}
    </CartCtx.Provider>
  )
}

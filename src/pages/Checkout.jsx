import { useState } from 'react'
import { useCart } from '../context/CartContext.jsx'

const API = import.meta.env.VITE_API_URL

export default function Checkout(){
  const { items, clear, subtotal } = useCart()
  const [form, setForm] = useState({ name:'', email:'', phone:'', address:'' })
  const [loading, setLoading] = useState(false)
  const [done, setDone] = useState(null)
  const shipping = 0
  const tax = +(subtotal * 0.16).toFixed(2) // igual que BE demo
  const total = +(subtotal + shipping + tax).toFixed(2)

  const submit = async (e)=>{
    e.preventDefault()
    setLoading(true)
    try {
      const res = await fetch(`${API}/orders`,{
        method:'POST',
        headers:{'Content-Type':'application/json'},
        body: JSON.stringify({
          customer: {
            name: form.name, email: form.email, phone: form.phone, address: form.address
          },
          items: items.map(it=>({ id: it.id, qty: it.qty }))
        })
      })
      const json = await res.json()
      if (res.ok) {
        setDone(json.order)
        clear()
      } else {
        alert('No se pudo crear el pedido: ' + (json.message || 'Error'))
      }
    } catch (err){
      console.error(err)
      alert('Error de red')
    } finally {
      setLoading(false)
    }
  }

  if (!items.length && !done) {
    return <section className="page"><h2>Checkout</h2><p>Tu carrito está vacío.</p></section>
  }

  if (done) {
    return (
      <section className="page">
        <h2>¡Gracias por tu compra!</h2>
        <p>Pedido #{done.id} — Total: ${done.total.toFixed(2)}</p>
      </section>
    )
  }

  return (
    <section className="page">
      <h2>Checkout</h2>
      <div className="grid-2">
        <form onSubmit={submit} className="card">
          <label>Nombre<input required value={form.name} onChange={e=>setForm({...form, name:e.target.value})}/></label>
          <label>Email<input required type="email" value={form.email} onChange={e=>setForm({...form, email:e.target.value})}/></label>
          <label>Teléfono<input value={form.phone} onChange={e=>setForm({...form, phone:e.target.value})}/></label>
          <label>Dirección<textarea value={form.address} onChange={e=>setForm({...form, address:e.target.value})}/></label>
          <button className="btn" disabled={loading}>{loading?'Procesando...':'Confirmar pedido'}</button>
        </form>
        <div className="card">
          <h3>Resumen</h3>
          <p>Subtotal: ${subtotal.toFixed(2)}</p>
          <p>IVA (16%): ${tax.toFixed(2)}</p>
          <p>Envío: ${shipping.toFixed(2)}</p>
          <hr />
          <h3>Total: ${total.toFixed(2)}</h3>
        </div>
      </div>
    </section>
  )
}

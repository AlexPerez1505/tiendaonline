import { useCart } from '../context/CartContext.jsx'
import { Link } from 'react-router-dom'

export default function Cart(){
  const { items, setQty, remove, subtotal } = useCart()

  if (!items.length) {
    return <section className="page"><h2>Tu carrito</h2><p>Está vacío.</p></section>
  }

  return (
    <section className="page">
      <h2>Tu carrito</h2>
      <table className="table">
        <thead><tr><th>Producto</th><th>Precio</th><th>Cantidad</th><th>Total</th><th/></tr></thead>
        <tbody>
          {items.map(it=>(
            <tr key={it.id}>
              <td>{it.name}</td>
              <td>${it.price.toFixed(2)}</td>
              <td>
                <input type="number" min="1" value={it.qty}
                  onChange={e=>setQty(it.id, parseInt(e.target.value || 1))}
                  style={{width:70}} />
              </td>
              <td>${(it.price*it.qty).toFixed(2)}</td>
              <td><button onClick={()=>remove(it.id)}>Quitar</button></td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className="row end">
        <strong>Subtotal: ${subtotal.toFixed(2)}</strong>
      </div>
      <div className="row end">
        <Link className="btn" to="/checkout">Continuar al pago</Link>
      </div>
    </section>
  )
}

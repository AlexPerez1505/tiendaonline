import { useEffect, useState } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import s from './ProductDetail.module.css'

const API = import.meta.env.VITE_API_URL

export default function ProductDetail(){
  const { id } = useParams()
  const navigate = useNavigate()
  const [data, setData] = useState(null)
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)

  useEffect(()=>{
    const ctrl = new AbortController()
    setLoading(true); setError(null)
    fetch(`${API}/products/${id}`, { signal: ctrl.signal })
      .then(async r => { if(!r.ok) throw new Error(`HTTP ${r.status}`); return r.json() })
      .then(json => setData(json))
      .catch(err => { if(err.name!=='AbortError') setError(err.message) })
      .finally(()=> setLoading(false))
    return () => ctrl.abort()
  }, [id])

  if (loading) return <div className={s.wrap}><div className={s.skel} /></div>
  if (error)   return <div className={s.wrap}><div className={s.error}>Error: {error}</div></div>
  if (!data)   return <div className={s.wrap}><div className={s.error}>No encontrado</div></div>

  const price = Number(data.price ?? 0)
  const listPrice = data.list_price ? Number(data.list_price) : null

  return (
    <div className={s.wrap}>
      <div className={s.card}>
        <div className={s.left}>
          <img src={data.image_src || '/placeholder.png'} alt={data.name}
               onError={e=>{e.currentTarget.src='/placeholder.png'}} />
        </div>
        <div className={s.right}>
          <button className={s.back} onClick={()=>navigate(-1)}>← Regresar</button>
          <h1 className={s.title}>{data.name}</h1>
          <div className={s.brandCat}>
            {data.brand && <span className={s.badge}>{data.brand}</span>}
            {data.category && <span className={s.badgeLight}>{data.category}</span>}
          </div>
          <div className={s.priceRow}>
            <span className={s.price}>
              {price.toLocaleString('es-MX', { style:'currency', currency:'MXN' })}
            </span>
            {listPrice && listPrice > price && (
              <span className={s.listPrice}>
                {listPrice.toLocaleString('es-MX', { style:'currency', currency:'MXN' })}
              </span>
            )}
          </div>
          {data.description && <div className={s.desc} dangerouslySetInnerHTML={{__html: data.description}} />}
          <div className={s.actions}>
            <button className={s.primary}
              onClick={()=>window.dispatchEvent(new CustomEvent('add-to-cart', { detail: { product: data, qty: 1 } }))}>
              Agregar al carrito
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

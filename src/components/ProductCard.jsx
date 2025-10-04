import styles from './ProductCard.module.css'

export default function ProductCard({ p, onOpen }) {
  const name  = p?.name?.trim() || 'Producto'
  const brand = (p?.brand ?? '').toString().trim() || 'GENÉRICO'
  const img   = p?.image_src || '/placeholder.png'
  const price = Number(p?.price ?? 0)
  const list  = p?.list_price != null ? Number(p.list_price) : null
  const hasDiscount = list && list > price
  const discountPct = hasDiscount ? Math.round(100 - (price / list) * 100) : null

  const rating  = Number(p?.rating ?? 0)
  const reviews = Number(p?.reviews_count ?? 0)
  const freeShip = Boolean(p?.free_shipping)
  const hasPrice = price > 0

  const money = (n) =>
    n > 0 ? n.toLocaleString('es-MX', { style: 'currency', currency: 'MXN' }) : 'Consultar'

  const handleAdd = (e) => {
    e.stopPropagation()
    const qty = Number(e.currentTarget.closest(`.${styles.card}`)?.querySelector('select')?.value || 1)
    window.dispatchEvent(new CustomEvent('add-to-cart', { detail: { product: p, qty } }))
  }

  return (
    <article className={styles.card} onClick={onOpen} role="button" tabIndex={0}>
      <div className={styles.media}>
        <img
          src={img}
          alt={name}
          loading="lazy"
          onError={(e) => { e.currentTarget.src = '/placeholder.png' }}
        />
        {freeShip && <span className={`${styles.badge} ${styles.ship}`}>Envío gratis</span>}
        {hasDiscount && <span className={`${styles.badge} ${styles.discount}`}>-{discountPct}%</span>}
      </div>

      <div className={styles.info}>
        <span className={styles.brand}>{brand.toUpperCase()}</span>
        <h3 className={styles.title} title={name}>{name}</h3>

        {(rating > 0 || reviews > 0) && (
          <div className={styles.rating} onClick={(e)=>e.stopPropagation()}>
            {Array.from({ length: 5 }).map((_, i) => (
              <svg key={i} viewBox="0 0 20 20" className={i < Math.round(rating) ? styles.starOn : styles.starOff}>
                <path d="M10 1.5l2.8 5.7 6.2.9-4.5 4.3 1.1 6.1L10 15.8 4.4 18.5l1.1-6.1L1 8.1l6.2-.9L10 1.5z"/>
              </svg>
            ))}
            {reviews > 0 && <span className={styles.rev}>{reviews.toLocaleString('es-MX')}</span>}
          </div>
        )}

        <div className={styles.priceRow}>
          <strong className={`${styles.price} ${!hasPrice ? styles.consult : ''}`}>
            {money(price)}
          </strong>
          {hasDiscount && <span className={styles.listPrice}>{money(list)}</span>}
        </div>
      </div>

      <div className={styles.actions} onClick={(e)=>e.stopPropagation()}>
        {hasPrice ? (
          <>
            <label className={styles.qty}>
              <span>Cant.</span>
              <select defaultValue="1">
                {Array.from({ length: 10 }).map((_, i) => <option key={i+1} value={i+1}>{i+1}</option>)}
              </select>
            </label>
            <button className={styles.primary} type="button" onClick={handleAdd}>
              <svg viewBox="0 0 24 24" className={styles.cart}><path d="M7 4h-2l-1 2v2h2l3.6 7.6-1.35 2.4a1 1 0 0 0 .87 1.5H19v-2H11.42l.75-1.33H18a1 1 0 0 0 .92-.62l3-7A1 1 0 0 0 21 6H8.21L7.27 4.4A1 1 0 0 0 7 4zM7 20a2 2 0 1 0 0 4 2 2 0 0 0 0-4zm10 0a2 2 0 1 0 .001 4A2 2 0 0 0 17 20z"/></svg>
              Agregar
            </button>
            <button className={styles.ghost} type="button" onClick={onOpen}>Ver</button>
          </>
        ) : (
          <>
            <button className={`${styles.primary} ${styles.outline}`} type="button" onClick={onOpen}>
              Cotizar
            </button>
            <button className={styles.ghost} type="button" onClick={onOpen}>Ver</button>
          </>
        )}
      </div>
    </article>
  )
}

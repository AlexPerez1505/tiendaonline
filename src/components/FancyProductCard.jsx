import { useMemo, useState } from "react";
import styles from "./FancyProductCard.module.css";

/**
 * Tarjeta 3D con “flip” (frontal/dorso) y carrusel básico.
 * Props:
 *  - p: product (usa p.name, p.brand, p.price, p.image_src, p.images?, p.colors?, p.sizes?)
 *  - onOpen: fn -> abrir detalle
 *  - onAdd:  fn -> agregar al carrito (recibe {product, qty})
 */
export default function FancyProductCard({ p, onOpen, onAdd }) {
  const name = p?.name?.trim() || "Producto";
  const brand = (p?.brand ?? "").toString().trim();
  const money = (n) =>
    Number(n) > 0 ? Number(n).toLocaleString("es-MX", { style: "currency", currency: "MXN" }) : "Consultar";

  // Imágenes: usa p.images (array) o cae a image_src / placeholder
  const images = useMemo(() => {
    const arr = Array.isArray(p?.images) ? p.images.filter(Boolean) : [];
    if (arr.length === 0 && p?.image_src) arr.push(p.image_src);
    if (arr.length === 0) arr.push("/placeholder.png");
    return arr;
  }, [p]);

  const [hover, setHover] = useState(false);
  const [flipped, setFlipped] = useState(false);
  const [idx, setIdx] = useState(0);

  const price = Number(p?.price ?? 0);
  const list = p?.list_price != null ? Number(p.list_price) : null;
  const hasDiscount = list && list > price;
  const discountPct = hasDiscount ? Math.round(100 - (price / list) * 100) : null;

  const next = () => setIdx((i) => (i + 1 < images.length ? i + 1 : i));
  const prev = () => setIdx((i) => (i - 1 >= 0 ? i - 1 : i));

  const handleAdd = () => {
    if (typeof onAdd === "function") onAdd({ product: p, qty: 1 });
    else window.dispatchEvent(new CustomEvent("add-to-cart", { detail: { product: p, qty: 1 } }));
  };

  const colors = Array.isArray(p?.colors) ? p.colors : [];
  const sizes = Array.isArray(p?.sizes) ? p.sizes : [];

  return (
    <div className={styles.space}>
      <div
        className={[
          styles.card,
          hover ? styles.animate : "",
          flipped ? styles.flip180 : ""
        ].join(" ")}
        onMouseEnter={() => setHover(true)}
        onMouseLeave={() => setHover(false)}
      >
        {/* FRONT */}
        <div className={styles.front}>
          <div className={styles.shadow} aria-hidden="true" />
          <img
            src={images[0]}
            alt={name}
            className={styles.mainImg}
            loading="lazy"
            onError={(e) => (e.currentTarget.src = "/placeholder.png")}
          />
          <div className={styles.overlay} />
          {hasDiscount && <span className={styles.discount}>-{discountPct}%</span>}
          <button
            type="button"
            className={styles.viewDetails}
            onClick={() => setFlipped(true)}
          >
            Ver más
          </button>

          <div className={styles.stats}>
            <div className={styles.statsIn}>
              <span className={styles.price}>{money(price)}</span>
              <span className={styles.name}>{name}</span>
              {brand && <p className={styles.desc}>{brand}</p>}

              {(sizes.length > 0 || colors.length > 0) && (
                <div className={styles.options}>
                  {sizes.length > 0 && (
                    <>
                      <strong>Tallas</strong>
                      <span>{sizes.join(", ")}</span>
                    </>
                  )}
                  {colors.length > 0 && (
                    <>
                      <strong>Colores</strong>
                      <div className={styles.colors}>
                        {colors.slice(0, 6).map((c, i) => (
                          <div key={i} className={styles.colorDot} style={{ background: c }} />
                        ))}
                      </div>
                    </>
                  )}
                </div>
              )}
            </div>
          </div>
        </div>

        {/* BACK */}
        <div className={styles.back}>
          <div className={`${styles.shadow} ${styles.shadowBack}`} aria-hidden="true" />
          <div className={styles.carousel}>
            <ul style={{ left: `-${idx * 100}%`, width: `${images.length * 100}%` }}>
              {images.map((src, i) => (
                <li key={i} className={styles.slide}>
                  <img
                    src={src}
                    alt={`${name} ${i + 1}`}
                    onError={(e) => (e.currentTarget.src = "/placeholder.png")}
                    loading="lazy"
                  />
                </li>
              ))}
            </ul>

            {idx > 0 && (
              <button type="button" className={`${styles.arrow} ${styles.prev}`} onClick={prev} aria-label="Anterior">
                <span />
                <span />
              </button>
            )}
            {idx < images.length - 1 && (
              <button type="button" className={`${styles.arrow} ${styles.next}`} onClick={next} aria-label="Siguiente">
                <span />
                <span />
              </button>
            )}
          </div>

          <button
            type="button"
            className={styles.flipBack}
            onClick={() => setFlipped(false)}
            aria-label="Volver"
            title="Volver"
          >
            <span className={styles.cx} />
            <span className={styles.cy} />
          </button>

          <div className={styles.ctaRow}>
            {price > 0 ? (
              <button className={styles.primary} type="button" onClick={handleAdd}>
                Agregar
              </button>
            ) : (
              <button className={`${styles.primary} ${styles.outline}`} type="button" onClick={() => (onOpen ? onOpen(p) : null)}>
                Cotizar
              </button>
            )}
            <button className={styles.ghost} type="button" onClick={() => (onOpen ? onOpen(p) : null)}>
              Ver
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

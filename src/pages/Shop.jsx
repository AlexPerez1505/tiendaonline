// src/pages/Shop.jsx
import { useEffect, useMemo, useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import ProductCard from "../components/ProductCard.jsx"; // fallback
import styles from "./Shop.module.css";

const API = import.meta.env.VITE_API_URL;

/* ------------------------------ utils ------------------------------ */
const buildQuery = (obj) =>
  Object.entries(obj)
    .filter(([, v]) => v !== undefined && v !== null && v !== "")
    .map(([k, v]) => `${encodeURIComponent(k)}=${encodeURIComponent(v)}`)
    .join("&");

const useDebounce = (value, delay = 400) => {
  const [debounced, setDebounced] = useState(value);
  useEffect(() => {
    const id = setTimeout(() => setDebounced(value), delay);
    return () => clearTimeout(id);
  }, [value, delay]);
  return debounced;
};

/** Normaliza posibles llaves del backend */
const normalizeProduct = (r) => {
  const n = (x) =>
    typeof x === "number" ? x : x == null ? 0 : Number(String(x).replace(/[^\d.-]/g, "")) || 0;

  const firstImg = r?.image_src || r?.image_url || r?.image || r?.image_path || r?.imagen || null;

  return {
    id: r?.id ?? r?.uuid ?? r?.sku ?? String(Math.random()),
    slug: r?.slug ?? r?.url_key ?? (r?.id != null ? String(r.id) : undefined),
    name: r?.name ?? r?.titulo ?? r?.nombre ?? "Producto",
    short_description: r?.short_description ?? r?.descripcion_corta ?? "",
    brand: r?.brand ?? r?.marca ?? "",
    price: n(r?.price ?? r?.precio ?? r?.precio_final),
    list_price:
      r?.list_price != null ? n(r.list_price)
      : r?.precio_lista != null ? n(r.precio_lista)
      : r?.market_price != null ? n(r.market_price)
      : null,
    image_src: firstImg || "/placeholder.png",
    rating: Number(r?.rating ?? r?.valoracion ?? 0),
    reviews_count: Number(r?.reviews_count ?? r?.opiniones ?? 0),
    free_shipping: Boolean(r?.free_shipping ?? r?.envio_gratis ?? false),
    badge: r?.badge ?? r?.etiqueta ?? null,
    active: Boolean(r?.active ?? true),
  };
};

/* ================================ PAGE ================================ */
export default function Shop({ CardComponent = ProductCard }) {
  const navigate = useNavigate();

  // filtros/estado UI
  const [page, setPage] = useState(1);
  const [perPage, setPerPage] = useState(24);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("");
  const [sort, setSort] = useState("relevance");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");
  const [grid, setGrid] = useState("comfortable");

  // modos de carga
  const [useInfinite, setUseInfinite] = useState(false); // lo dejamos apagado
  const [showAll, setShowAll] = useState(true);          // 🔥 encendido: trae todas las páginas

  // datos
  const debouncedSearch = useDebounce(search, 400);
  const [raw, setRaw] = useState({ data: [], meta: {}, links: {} });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const params = useMemo(
    () => ({
      page,
      per_page: perPage,
      q: debouncedSearch,
      category,
      sort,
      min_price: minPrice || undefined,
      max_price: maxPrice || undefined,
    }),
    [page, perPage, debouncedSearch, category, sort, minPrice, maxPrice]
  );

  // reset cuando cambian filtros o modo
  useEffect(() => {
    setPage(1);
    setRaw({ data: [], meta: {}, links: {} });
  }, [debouncedSearch, category, sort, minPrice, maxPrice, perPage, useInfinite, showAll]);

  // fetch
  useEffect(() => {
    const controller = new AbortController();
    const headers = { Accept: "application/json" };
    let cancelled = false;

    const fetchPage = async (pageNum) => {
      const q = buildQuery({ ...params, page: pageNum });
      const res = await fetch(`${API}/products?${q}`, { signal: controller.signal, headers });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      return res.json();
    };

    const load = async () => {
      try {
        setLoading(true);
        setError(null);

        if (showAll) {
          // 🔁 Traer todas las páginas
          let cur = 1;
          let acc = [];
          let meta = {};
          let links = {};
          // límite de seguridad por si el backend no devuelve next correctamente
          const HARD_CAP = 200; // 200 páginas * perPage = 4800 ítems por defecto

          // primera
          let json = await fetchPage(cur);
          acc = acc.concat(json.data || []);
          meta = json.meta || {};
          links = json.links || {};

          // siguientes
          while (!cancelled && links?.next && cur < HARD_CAP) {
            cur += 1;
            json = await fetchPage(cur);
            acc = acc.concat(json.data || []);
            meta = json.meta || meta;
            links = json.links || {};
          }

          if (!cancelled) {
            setRaw({ data: acc, meta: { ...meta, total: acc.length }, links: { next: null, prev: null } });
          }
        } else {
          // página única (infinite o pager clásico)
          const json = await fetchPage(page);
          setRaw((prev) =>
            useInfinite && page > 1
              ? { ...json, data: [...(prev.data || []), ...(json.data || [])] }
              : json
          );
        }
      } catch (err) {
        if (err.name !== "AbortError") setError(err.message || "Error");
      } finally {
        if (!cancelled) setLoading(false);
      }
    };

    load();
    return () => {
      cancelled = true;
      controller.abort();
    };
  }, [API, params, page, useInfinite, showAll]);

  // datos UI
  const products = (raw?.data ?? []).map(normalizeProduct);
  const total = raw?.meta?.total ?? (loading ? 0 : products.length);
  const next = raw?.links?.next;
  const prev = raw?.links?.prev;

  // infinite scroll
  const loadMoreRef = useRef(null);
  useEffect(() => {
    if (!useInfinite || !next) return;
    const el = loadMoreRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      (ents) => ents.forEach((e) => e.isIntersecting && !loading && !error && setPage((p) => p + 1)),
      { rootMargin: "600px 0px 600px 0px" }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [useInfinite, next, loading, error]);

  // helpers
  const onOpen = (p) => navigate(`/producto/${p.slug || p.id}`);
  const clearFilters = () => {
    setSearch("");
    setCategory("");
    setMinPrice("");
    setMaxPrice("");
  };

  return (
    <div className={styles.shell}>
      {/* -------- Filtros -------- */}
      <div className={styles.filters}>
        <div className={styles.filtersRow}>
          <div className={styles.search}>
            <input
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Buscar productos, marcas o SKU…"
              aria-label="Buscar productos"
            />
          </div>

          <div className={styles.selects}>
            <select value={category} onChange={(e) => setCategory(e.target.value)} aria-label="Categoría">
              <option value="">Todas las categorías</option>
              <option value="monitores">Monitores</option>
              <option value="equipos-medicos">Equipos médicos</option>
              <option value="consumibles">Consumibles</option>
            </select>

            <select value={sort} onChange={(e) => setSort(e.target.value)} aria-label="Ordenar por">
              <option value="relevance">Relevancia</option>
              <option value="newest">Más recientes</option>
              <option value="price_asc">Precio: menor a mayor</option>
              <option value="price_desc">Precio: mayor a menor</option>
            </select>

            <div className={styles.price}>
              <input type="number" min="0" placeholder="Min" value={minPrice} onChange={(e) => setMinPrice(e.target.value)} />
              <span>—</span>
              <input type="number" min="0" placeholder="Max" value={maxPrice} onChange={(e) => setMaxPrice(e.target.value)} />
            </div>

            <select value={perPage} onChange={(e) => setPerPage(Number(e.target.value))} aria-label="Por página" disabled={showAll}>
              <option value={12}>12</option>
              <option value={24}>24</option>
              <option value={48}>48</option>
            </select>

            <div className={styles.toggles}>
              <label className={styles.switch}>
                <input type="checkbox" checked={showAll} onChange={() => setShowAll((v) => !v)} />
                <span>Mostrar todo</span>
              </label>

              <label className={styles.switch}>
                <input
                  type="checkbox"
                  checked={useInfinite}
                  onChange={() => setUseInfinite((v) => !v)}
                  disabled={showAll}
                />
                <span>Scroll infinito</span>
              </label>

              <button className={grid === "compact" ? styles.toggled : undefined} onClick={() => setGrid("compact")} type="button" title="Vista compacta">▦</button>
              <button className={grid === "comfortable" ? styles.toggled : undefined} onClick={() => setGrid("comfortable")} type="button" title="Vista cómoda">▭</button>
            </div>
          </div>
        </div>

        <div className={styles.meta}>
          {!loading ? `${total} resultados` : "Cargando…"}
          {(minPrice || maxPrice) && (
            <span className={styles.pill}>
              {(minPrice ? `$${Number(minPrice).toLocaleString()}` : "Min") +
                " – " +
                (maxPrice ? `$${Number(maxPrice).toLocaleString()}` : "Max")}
            </span>
          )}
          {category && <span className={styles.pill}>Categoría: {category}</span>}
          {search && <span className={styles.pill}>“{search}”</span>}
          {(minPrice || maxPrice || category || search) && (
            <button className={styles.clear} onClick={clearFilters}>Limpiar</button>
          )}
        </div>
      </div>

      {/* -------- Grid -------- */}
      <section className={`${styles.grid} ${styles[grid]}`}>
        {loading && products.length === 0 && <SkeletonGrid count={perPage} />}
        {!loading && products.length === 0 && !error && <EmptyState onClear={clearFilters} />}
        {error && <ErrorState message={error} onRetry={() => setPage(1)} />}

        {products.map((p) => (
          <CardComponent key={p.id} p={p} onOpen={() => onOpen(p)} />
        ))}
      </section>

      {/* -------- Paginación / Infinite -------- */}
      {!showAll && !useInfinite && (
        <div className={styles.pager}>
          <button disabled={!prev || loading} onClick={() => setPage((p) => Math.max(1, p - 1))}>← Anterior</button>
          <button disabled={!next || loading} onClick={() => setPage((p) => p + 1)}>Siguiente →</button>
        </div>
      )}

      {!showAll && useInfinite && Boolean(next) && (
        <div ref={loadMoreRef} className={styles.loadMoreSentinel} aria-hidden="true" />
      )}
    </div>
  );
}

/* ------------------------------ subcomponentes ------------------------------ */
function SkeletonGrid({ count = 12 }) {
  return Array.from({ length: count }).map((_, i) => (
    <div className={`${styles.card} ${styles.skeleton}`} key={i}>
      <div className={`${styles.sImg} ${styles.shimmer}`} />
      <div className={`${styles.sLine} ${styles.shimmer}`} />
      <div className={`${styles.sLine} ${styles.short} ${styles.shimmer}`} />
      <div className={`${styles.sPrice} ${styles.shimmer}`} />
      <div className={`${styles.sBtn} ${styles.shimmer}`} />
    </div>
  ));
}
function EmptyState({ onClear }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIco}>🧭</div>
      <h3>No encontramos resultados</h3>
      <p className={styles.muted}>Prueba otros términos o limpia los filtros.</p>
      <button className={styles.retry} onClick={onClear}>Limpiar filtros</button>
    </div>
  );
}
function ErrorState({ message, onRetry }) {
  return (
    <div className={styles.empty}>
      <div className={styles.emptyIco}>⚠️</div>
      <h3>Ocurrió un error</h3>
      <p className={styles.muted}>{message}</p>
      <button className={styles.retry} onClick={onRetry}>Reintentar</button>
    </div>
  );
}

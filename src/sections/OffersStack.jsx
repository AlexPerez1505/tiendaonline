import { useEffect, useMemo, useState } from "react";
import { Link } from "react-router-dom"; // <-- ÚNICO import de Link
import { ScrollStack, ScrollStackItem } from "../components/ScrollStack";
import s from "./OffersStack.module.css";

const now = () => new Date().getTime();

const RAW_OFFERS = [
  {
    id: "deal-flash",
    badge: "FLASH 48H",
    color: "#ef4444",
    title: "Mega Flash Sale",
    subtitle: "Hasta 40% OFF en tech & accesorios",
    bg: "/img/ofertas/flash.jpg",
    chips: ["Entrega 24h", "Devolución 30d", "Garantía extendida"],
    cta: { href: "/ofertas?camp=flash", label: "Ver ofertas" },
    secondary: { href: "/tienda", label: "Explorar tienda" },
    progress: 72,
    priceFrom: "$2,499",
    priceNow: "$1,499",
    expiresAt: now() + 23 * 60 * 60 * 1000 + 30 * 60 * 1000
  },
  {
    id: "deal-envio",
    badge: "ENVÍO GRATIS",
    color: "#0ea5e9",
    title: "Envío sin costo",
    subtitle: "En pedidos mayores a $1,500 MXN",
    bg: "/img/ofertas/envio.jpg",
    chips: ["Rastreo en vivo", "Cobertura nacional"],
    cta: { href: "/envio-gratis", label: "Activar envío" },
    secondary: { href: "/faq-envio", label: "Ver términos" },
    progress: 38,
    priceFrom: "—",
    priceNow: "—",
    expiresAt: now() + 3 * 24 * 60 * 60 * 1000 + 2 * 60 * 60 * 1000
  },
  {
    id: "deal-2x1",
    badge: "2×1 WEEKEND",
    color: "#16a34a",
    title: "2×1 en accesorios",
    subtitle: "Solo este fin de semana • Stock limitado",
    bg: "/img/ofertas/2x1.jpg",
    chips: ["Incluye básicos", "Combina modelos"],
    cta: { href: "/ofertas?camp=2x1", label: "Aprovechar" },
    secondary: { href: "/terminos-2x1", label: "Términos" },
    progress: 83,
    priceFrom: "$899",
    priceNow: "$899 (2 pzs)",
    expiresAt: now() + 12 * 60 * 60 * 1000 + 5 * 60 * 1000
  },
  {
    id: "deal-msi",
    badge: "MSI",
    color: "#f59e0b",
    title: "Meses sin intereses",
    subtitle: "Con tarjetas participantes • 3, 6 y 12 MSI",
    bg: "/img/ofertas/msi.jpg",
    chips: ["Aplican bancos", "Sin comisión extra"],
    cta: { href: "/financiamiento", label: "Ver opciones" },
    secondary: { href: "/bancos", label: "Bancos" },
    progress: 54,
    priceFrom: "$9,999",
    priceNow: "$833/mes",
    expiresAt: now() + 7 * 24 * 60 * 60 * 1000 + 1 * 60 * 60 * 1000
  }
];

function fmtCountdown(ms) {
  if (ms <= 0) return "00:00:00";
  const s = Math.floor(ms / 1000);
  const d = Math.floor(s / 86400);
  const h = Math.floor((s % 86400) / 3600);
  const m = Math.floor((s % 3600) / 60);
  const sec = s % 60;
  if (d > 0) return `${d}d ${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
  return `${String(h).padStart(2, "0")}:${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export default function OffersStack() {
  const offers = useMemo(() => RAW_OFFERS, []);
  const [nowMs, setNowMs] = useState(now());

  useEffect(() => {
    const id = setInterval(() => setNowMs(now()), 1000);
    return () => clearInterval(id);
  }, []);

  return (
    <section className={s.wrap} aria-label="Ofertas y promociones">
      <div className={s.head}>
        <h2 className={s.h2}>Ofertas de temporada</h2>
        <p className={s.muted}>Promos activas con envío, MSI y descuentos flash. Datos ficticios para demo.</p>
      </div>

      <ScrollStack
        className={s.stack}
        itemDistance={92}
        itemScale={0.04}
        itemStackDistance={40}
        stackPosition="22%"
        scaleEndPosition="10%"
        baseScale={0.86}
        rotationAmount={0}
        blurAmount={2}
        useWindowScroll
      >
        {offers.map((d, idx) => {
          const remaining = Math.max(0, d.expiresAt - nowMs);
          const urgent = remaining < 6 * 60 * 60 * 1000; // <6h
          return (
            <ScrollStackItem key={d.id}>
              <article className={s.cardGrid}>
                {/* MEDIA */}
                <div className={s.media}>
                  <img src={d.bg} alt={d.title} loading={idx > 0 ? "lazy" : "eager"} />
                  <div className={s.overlay} />
                  <div className={s.badges}>
                    <span className={s.badge} style={{ background: d.color }}>{d.badge}</span>
                    <span className={s.badgeSoft}>Tiempo limitado</span>
                  </div>

                  {/* Contador */}
                  <div className={[s.timer, urgent ? s.timerUrgent : ""].join(" ")}>
                    <span className={s.timerDot} style={{ background: urgent ? "#ef4444" : "#22c55e" }} />
                    <strong>{fmtCountdown(remaining)}</strong>
                    <span className={s.timerLabel}>restante</span>
                  </div>

                  {/* decor */}
                  <i className={`${s.shape} ${s.s1}`} />
                  <i className={`${s.shape} ${s.s2}`} />
                  <i className={`${s.shape} ${s.s3}`} />
                </div>

                {/* INFO */}
                <div className={s.info}>
                  <header className={s.titrow}>
                    <h3 className={s.title}>{d.title}</h3>
                    <p className={s.sub}>{d.subtitle}</p>
                  </header>

                  <div className={s.pricing}>
                    <div className={s.priceCol}>
                      <span className={s.label}>Antes</span>
                      <span className={s.priceFrom}>{d.priceFrom}</span>
                    </div>
                    <div className={s.sep} />
                    <div className={s.priceCol}>
                      <span className={s.label}>Ahora</span>
                      <span className={s.priceNow}>{d.priceNow}</span>
                    </div>
                  </div>

                  <div className={s.progressBox}>
                    <div className={s.progressTrack}>
                      <div className={s.progressFill} style={{ width: `${d.progress}%` }} />
                    </div>
                    <span className={s.progressText}>{d.progress}% vendido</span>
                  </div>

                  <div className={s.chips}>
                    {d.chips.map((c) => (
                      <span key={c} className={s.chip}>
                        <span className={s.dot} style={{ background: d.color }} />
                        {c}
                      </span>
                    ))}
                  </div>

                  <div className={s.ctas}>
                    <Link to={d.cta.href} className={`${s.btn} ${s.btnPrimary}`}>{d.cta.label}</Link>
                    <Link to={d.secondary.href} className={`${s.btn} ${s.btnGhost}`}>{d.secondary.label}</Link>
                  </div>

                  <footer className={s.terms}>
                    <span>Datos simulados. Imagen referencial.</span>
                    <Link to="/legales" className={s.link}>Legales</Link>
                  </footer>
                </div>
              </article>
            </ScrollStackItem>
          );
        })}
      </ScrollStack>
    </section>
  );
}

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import s from "./Home.module.css";

// NUEVO
import OffersStack from "../sections/OffersStack";
import Threads from "../components/Threads";

export default function Home() {
  const heroRef = useRef(null);
  const prefersReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });

  const yHero = prefersReducedMotion ? 0 : useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yBlob = prefersReducedMotion ? 0 : useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className={s.hmHome} role="main">
      {/* ===== HERO full-bleed ===== */}
      <section className={`${s.hmHero} ${s.hmBreakout}`} ref={heroRef} aria-label="Portada">
        {/* Fondo Threads (OGL) */}
        <div className={s.hmThreadsWrap} aria-hidden>
          <Threads
            className={s.hmThreads}
            amplitude={1}
            distance={0.12}
            enableMouseInteraction={!prefersReducedMotion}
            color={[0.40, 0.44, 0.98]}
          />
        </div>

        {!prefersReducedMotion && (
          <>
            <motion.div className={`${s.hmBlob} ${s.hmB1}`} style={{ y: yBlob }} aria-hidden />
            <motion.div className={`${s.hmBlob} ${s.hmB2}`} style={{ y: yBlob }} aria-hidden />
          </>
        )}

        <div className={s.hmHeroContainer}>
          <motion.div
            className={s.hmHeroInner}
            style={!prefersReducedMotion ? { y: yHero } : undefined}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            transition={{ duration: 0.7 }}
          >
            <motion.span
              className={s.hmTag}
              initial={prefersReducedMotion ? false : { opacity: 0, y: -8 }}
              animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Nueva experiencia de compras
            </motion.span>

            <motion.h1
              className={s.hmDisplay}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Compra rápido, <span className={s.hmGrad}>sin fricción</span> y desde cualquier dispositivo
            </motion.h1>

            <motion.p
              className={s.hmLead}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Un catálogo veloz, pagos simples y seguimiento claro. Minimalista, potente y muy
              <span className={s.hmEm}> fluido</span>.
            </motion.p>

            <motion.div
              className={s.hmCtaRow}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              animate={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
            >
              <Link className={`${s.hmBtn} ${s.hmBtnBrand}`} to="/tienda">Explorar tienda</Link>
              <Link className={`${s.hmBtn} ${s.hmBtnGhost}`} to="/sobre-nosotros">Conócenos</Link>
            </motion.div>

            <motion.div
              className={s.hmKpis}
              initial="hidden"
              whileInView="show"
              viewport={{ once: true, amount: 0.4 }}
            >
              {[
                { n: "5k+", t: "Pedidos al mes" },
                { n: "2.5m", t: "Usuarios felices" },
                { n: "99.98%", t: "Uptime" },
              ].map((k, idx) => (
                <motion.div
                  key={k.t}
                  className={s.hmKpi}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                  whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.6 }}
                >
                  <div className={s.hmKpiN}>{k.n}</div>
                  <div className={s.hmKpiT}>{k.t}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== MARCAS (marquee) ===== */}
      <section className={`${s.hmSection} ${s.hmBrands}`} aria-label="Marcas">
        <div className={s.hmMarquee} aria-hidden>
          <div className={s.hmTrack}>
            {["Nova", "Pixel", "Orion", "Volt", "Neon", "Aster"].map((m) => (
              <span key={m} className={s.hmBrandPill}>{m}</span>
            ))}
            {["Nova", "Pixel", "Orion", "Volt", "Neon", "Aster"].map((m) => (
              <span key={`${m}-2`} className={s.hmBrandPill}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== NUEVO: OFERTAS (ScrollStack) ===== */}
      <OffersStack />

      {/* ===== FEATURES ===== */}
      <section className={s.hmSection} aria-label="Características">
        <motion.h2
          className={`${s.hmH2} ${s.hmCenter}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ¿Por qué elegirnos?
        </motion.h2>

        <div className={`${s.hmGrid} ${s.hmFeatures}`}>
          {[
            {
              title: "Velocidad real",
              text: "Catálogo y carrito instantáneos. Sin esperas, sin fricción.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.hmSvg}>
                  <path d="M3 12h18M3 6h12M3 18h12"/>
                </svg>
              )
            },
            {
              title: "Pagos simples",
              text: "Experiencia de checkout pensada para convertir.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.hmSvg}>
                  <rect x="2" y="5" width="20" height="14" rx="2"/><path d="M2 10h20"/>
                </svg>
              )
            },
            {
              title: "Mobile-first",
              text: "UI responsiva, pulida y lista para dedos veloces.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.hmSvg}>
                  <rect x="7" y="2" width="10" height="20" rx="2"/><path d="M11 18h2"/>
                </svg>
              )
            },
            {
              title: "Seguimiento claro",
              text: "Notificaciones y estados de pedido al instante.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.hmSvg}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4-8h16a2 2 0 0 1 2 2z"/><circle cx="10" cy="19" r="2"/><circle cx="18" cy="19" r="2"/>
                </svg>
              )
            },
          ].map((f, idx) => (
            <motion.div
              key={f.title}
              className={`${s.hmCard} ${s.hmGlass}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
              whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
            >
              <div className={s.hmCardHead}>
                <div className={s.hmIcon}>{f.icon}</div>
                <h3>{f.title}</h3>
              </div>
              <p className={s.hmMuted}>{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== PASOS ===== */}
      <section className={`${s.hmSection} ${s.hmAlt}`} aria-label="Cómo funciona">
        <div className={`${s.hmGrid2} ${s.hmSteps}`}>
          <motion.div
            className={s.hmStickyCard}
            initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
            whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={s.hmH2}>De la idea al pedido en 3 pasos</h2>
            <p className={s.hmMuted}>Explora, agrega al carrito y confirma. Así de simple.</p>
            <Link className={`${s.hmBtn} ${s.hmBtnBrand}`} to="/tienda">Ir a la tienda</Link>
          </motion.div>

          <div className={s.hmVlist}>
            {[
              { t: "Explora el catálogo", d: "Búsqueda instantánea, categorías y recomendaciones personalizadas." },
              { t: "Arma tu carrito", d: "Añade, ajusta cantidades y ve el total en tiempo real." },
              { t: "Checkout sin fricción", d: "Completa tus datos y confirma. Pedido en marcha." },
            ].map((x, i) => (
              <motion.div
                key={x.t}
                className={s.hmStep}
                initial={prefersReducedMotion ? false : { opacity: 0, x: 12 }}
                whileInView={prefersReducedMotion ? false : { opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <div className={s.hmBadge}>{i + 1}</div>
                <div>
                  <h4>{x.t}</h4>
                  <p className={s.hmMuted}>{x.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIOS + CTA ===== */}
      <section className={s.hmSection} aria-label="Testimonios y llamada a la acción">
        <motion.h2
          className={`${s.hmH2} ${s.hmCenter}`}
          initial={prefersReducedMotion ? false : { opacity: 0, y: 8 }}
          whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          Lo que dicen nuestros clientes
        </motion.h2>

        <div className={s.hmTesti}>
          {[
            { n: "María G.", t: "“Súper rápido y muy claro. El mejor checkout que he probado.”" },
            { n: "Luis A.", t: "“UI pulida y ágil, compro desde el móvil sin problema.”" },
            { n: "Karla P.", t: "“Todo se siente muy ligero, cero fricción. Recomendado.”" },
          ].map((x, i) => (
            <motion.div
              key={x.n}
              className={`${s.hmCard} ${s.hmTcard}`}
              initial={prefersReducedMotion ? false : { opacity: 0, y: 12 }}
              whileInView={prefersReducedMotion ? false : { opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <p>{x.t}</p>
              <span className={s.hmMuted}>{x.n}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={s.hmCtaFinal}
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.98 }}
          whileInView={prefersReducedMotion ? false : { opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3>¿Listo para convertir más?</h3>
          <p className={s.hmMuted}>Empieza hoy, sin complicaciones.</p>
          <div className={s.hmCtaRow}>
            <Link className={`${s.hmBtn} ${s.hmBtnBrand}`} to="/tienda">Comenzar ahora</Link>
            <Link className={`${s.hmBtn} ${s.hmBtnGhost}`} to="/contacto">Hablar con ventas</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

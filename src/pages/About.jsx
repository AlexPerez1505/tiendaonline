import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { Link } from "react-router-dom";
import s from "./Home.module.css";

export default function Home() {
  const heroRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yHero = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const yBlob = useTransform(scrollYProgress, [0, 1], [0, -120]);

  return (
    <div className={s.home}>
      {/* ===== HERO full-bleed ===== */}
      <section className={s.hero} ref={heroRef}>
        <motion.div className={`${s.blob} ${s.b1}`} style={{ y: yBlob }} />
        <motion.div className={`${s.blob} ${s.b2}`} style={{ y: yBlob }} />

        <div className={s.heroContainer}>
          <motion.div className={s.heroInner} style={{ y: yHero }}>
            <motion.span
              className={s.tag}
              initial={{ opacity: 0, y: -8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.7 }}
            >
              Nueva experiencia de compras
            </motion.span>

            <motion.h1
              className={s.display}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.1 }}
            >
              Compra rápido, <span className={s.grad}>sin fricción</span> y desde cualquier dispositivo
            </motion.h1>

            <motion.p
              className={s.lead}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              Un catálogo veloz, pagos simples y seguimiento claro. Minimalista, potente y muy
              <span className={s.em}> fluido</span>.
            </motion.p>

            <motion.div
              className={s.ctaRow}
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.28 }}
            >
              <Link className={`${s.btn} ${s.btnBrand}`} to="/tienda">Explorar tienda</Link>
              <Link className={`${s.btn} ${s.btnGhost}`} to="/sobre-nosotros">Conócenos</Link>
            </motion.div>

            <motion.div
              className={s.kpis}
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
                  className={s.kpi}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: idx * 0.08, duration: 0.6 }}
                >
                  <div className={s.kpiN}>{k.n}</div>
                  <div className={s.kpiT}>{k.t}</div>
                </motion.div>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </section>

      {/* ===== MARCAS (marquee) ===== */}
      <section className={`${s.section} ${s.brands}`}>
        <div className={s.marquee}>
          <div className={s.track}>
            {["Nova", "Pixel", "Orion", "Volt", "Neon", "Aster"].map((m) => (
              <span key={m} className={s.brandPill}>{m}</span>
            ))}
            {["Nova", "Pixel", "Orion", "Volt", "Neon", "Aster"].map((m) => (
              <span key={m + "-2"} className={s.brandPill}>{m}</span>
            ))}
          </div>
        </div>
      </section>

      {/* ===== FEATURES ===== */}
      <section className={s.section}>
        <motion.h2
          className={`${s.h2} ${s.center}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          ¿Por qué elegirnos?
        </motion.h2>

        <div className={`${s.grid} ${s.features}`}>
          {[
            { title: "Velocidad real", text: "Catálogo y carrito instantáneos. Sin esperas, sin fricción.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.svg}>
                  <path d="M3 12h18M3 6h12M3 18h12" />
                </svg>
              )
            },
            { title: "Pagos simples", text: "Experiencia de checkout pensada para convertir.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.svg}>
                  <rect x="2" y="5" width="20" height="14" rx="2" /><path d="M2 10h20" />
                </svg>
              )
            },
            { title: "Mobile-first", text: "UI responsiva, pulida y lista para dedos veloces.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.svg}>
                  <rect x="7" y="2" width="10" height="20" rx="2" /><path d="M11 18h2" />
                </svg>
              )
            },
            { title: "Seguimiento claro", text: "Notificaciones y estados de pedido al instante.",
              icon: (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" className={s.svg}>
                  <path d="M21 15a2 2 0 0 1-2 2H7l-4-8h16a2 2 0 0 1 2 2z" />
                  <circle cx="10" cy="19" r="2" /><circle cx="18" cy="19" r="2" />
                </svg>
              )
            },
          ].map((f, idx) => (
            <motion.div
              key={f.title}
              className={`${s.card} ${s.glass}`}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
            >
              <div className={s.cardHead}>
                <div className={s.icon}>{f.icon}</div>
                <h3>{f.title}</h3>
              </div>
              <p className={s.muted}>{f.text}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* ===== PASOS ===== */}
      <section className={`${s.section} ${s.alt}`}>
        <div className={`${s.grid2} ${s.steps}`}>
          <motion.div
            className={s.stickyCard}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
          >
            <h2 className={s.h2}>De la idea al pedido en 3 pasos</h2>
            <p className={s.muted}>Explora, agrega al carrito y confirma. Así de simple.</p>
            <Link className={`${s.btn} ${s.btnBrand}`} to="/tienda">Ir a la tienda</Link>
          </motion.div>

          <div className={s.vlist}>
            {[
              { t: "Explora el catálogo", d: "Búsqueda instantánea, categorías y recomendaciones personalizadas." },
              { t: "Arma tu carrito", d: "Añade, ajusta cantidades y ve el total en tiempo real." },
              { t: "Checkout sin fricción", d: "Completa tus datos y confirma. Pedido en marcha." },
            ].map((x, i) => (
              <motion.div
                key={x.t}
                className={s.step}
                initial={{ opacity: 0, x: 12 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true, amount: 0.5 }}
                transition={{ duration: 0.5, delay: i * 0.05 }}
              >
                <div className={s.badge}>{i + 1}</div>
                <div>
                  <h4>{x.t}</h4>
                  <p className={s.muted}>{x.d}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== TESTIMONIOS + CTA ===== */}
      <section className={s.section}>
        <motion.h2
          className={`${s.h2} ${s.center}`}
          initial={{ opacity: 0, y: 8 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          Lo que dicen nuestros clientes
        </motion.h2>

        <div className={s.testi}>
          {[
            { n: "María G.", t: "“Súper rápido y muy claro. El mejor checkout que he probado.”" },
            { n: "Luis A.", t: "“UI pulida y ágil, compro desde el móvil sin problema.”" },
            { n: "Karla P.", t: "“Todo se siente muy ligero, cero fricción. Recomendado.”" },
          ].map((x, i) => (
            <motion.div
              key={x.n}
              className={`${s.card} ${s.tcard}`}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.05 }}
            >
              <p>{x.t}</p>
              <span className={s.muted}>{x.n}</span>
            </motion.div>
          ))}
        </div>

        <motion.div
          className={s.ctaFinal}
          initial={{ opacity: 0, scale: 0.98 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
        >
          <h3>¿Listo para convertir más?</h3>
          <p className={s.muted}>Empieza hoy, sin complicaciones.</p>
          <div className={s.ctaRow}>
            <Link className={`${s.btn} ${s.btnBrand}`} to="/tienda">Comenzar ahora</Link>
            <Link className={`${s.btn} ${s.btnGhost}`} to="/contacto">Hablar con ventas</Link>
          </div>
        </motion.div>
      </section>
    </div>
  );
}

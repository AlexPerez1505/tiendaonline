import { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import s from "./Header.module.css";

/* Hook: detectar móvil (≤ 992px) */
function useIsMobile(query = "(max-width: 991.98px)") {
  const getMatch = () =>
    typeof window !== "undefined" && window.matchMedia
      ? window.matchMedia(query).matches
      : false;
  const [isMobile, setIsMobile] = useState(getMatch);
  useEffect(() => {
    const mql = window.matchMedia(query);
    const onChange = () => setIsMobile(mql.matches);
    mql.addEventListener?.("change", onChange);
    mql.addListener?.(onChange);
    onChange();
    return () => {
      mql.removeEventListener?.("change", onChange);
      mql.removeListener?.(onChange);
    };
  }, [query]);
  return isMobile;
}

/**
 * Props:
 *  - isAuth?: boolean
 *  - userName?: string
 *  - onLogout?: () => void
 *  - logoSrc?: string
 */
export default function Header({
  isAuth = false,
  userName = "Usuario",
  onLogout = () => {},
  logoSrc = "/img/ofertas/logo.png",
}) {
  const [scrolled, setScrolled] = useState(false);
  const [sheetOpen, setSheetOpen] = useState(false);
  const isMobile = useIsMobile();

  // efecto frost al hacer scroll (sin cambiar altura)
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // bloquear desplazamiento cuando el sheet está abierto (solo móvil)
  useEffect(() => {
    if (!isMobile) return;
    document.documentElement.style.overflow = sheetOpen ? "hidden" : "";
    return () => { document.documentElement.style.overflow = ""; };
  }, [sheetOpen, isMobile]);

  // cerrar sheet si pasa a desktop
  useEffect(() => {
    if (!isMobile && sheetOpen) setSheetOpen(false);
  }, [isMobile, sheetOpen]);

  // cerrar con Esc
  useEffect(() => {
    const onKey = (e) => { if (e.key === "Escape") setSheetOpen(false); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const navClass = ({ isActive }) => [s.link, isActive ? s.active : ""].join(" ");

  return (
    <header className={`${s.hdr} ${scrolled ? s.scrolled : ""}`}>
      <div className={s.container}>
        {/* IZQ: Marca */}
        <Link to="/" className={s.brand} aria-label="Inicio">
          <img className={s.logo} src={logoSrc} alt="Logo" />
          <span className={s.brandText}></span>
        </Link>

        {/* Spacer para empujar nav+acciones a la derecha */}
        <div className={s.spacer} />

        {/* NAV (derecha, una sola fila) */}
        <nav className={s.nav} aria-label="Principal">
          <NavLink to="/" end className={navClass}>Inicio</NavLink>
          <NavLink to="/sobre-nosotros" className={navClass}>Nosotros</NavLink>
          <NavLink to="/contacto" className={navClass}>Contacto</NavLink>
          <NavLink to="/tienda" className={navClass}>Lista de productos</NavLink>
        </nav>

        {/* Acciones (solo “Iniciar sesión” en desktop) */}
        <div className={s.actions}>
          {isAuth ? (
            <>
              <span className={s.hello}>Hola, {userName}</span>
              <button className={s.btnGhost} onClick={onLogout}>Cerrar sesión</button>
            </>
          ) : (
            <Link to="/login" className={s.btnGhost}>Iniciar sesión</Link>
          )}
        </div>

        {/* Botón Menú — SOLO móvil */}
        {isMobile && (
          <button
            className={s.menuBtn}
            onClick={() => setSheetOpen(true)}
            aria-haspopup="dialog"
            aria-expanded={sheetOpen}
            aria-controls="mobile-sheet"
          >
            Menú
          </button>
        )}
      </div>

      {/* Bottom Sheet — SOLO se renderiza si isMobile && sheetOpen */}
      {isMobile && sheetOpen && (
        <>
          <div
            className={`${s.backdrop} ${s.show}`}
            onClick={() => setSheetOpen(false)}
            aria-hidden="true"
          />
          <div
            id="mobile-sheet"
            className={`${s.sheet} ${s.open}`}
            role="dialog"
            aria-modal="true"
            aria-label="Menú"
          >
            <div className={s.grabber} onClick={() => setSheetOpen(false)} />
            <div className={s.sheetHeader}>
              <Link to="/" className={s.brandMini} onClick={() => setSheetOpen(false)}>
                <img className={s.logoMini} src={logoSrc} alt="Logo" />
                <span>MiTienda</span>
              </Link>
            </div>

            <nav className={s.sheetNav}>
              <NavLink to="/" end className={navClass} onClick={() => setSheetOpen(false)}>Inicio</NavLink>
              <NavLink to="/sobre-nosotros" className={navClass} onClick={() => setSheetOpen(false)}>Nosotros</NavLink>
              <NavLink to="/contacto" className={navClass} onClick={() => setSheetOpen(false)}>Contacto</NavLink>
              <NavLink to="/tienda" className={navClass} onClick={() => setSheetOpen(false)}>Lista de productos</NavLink>
            </nav>

            <div className={s.sheetActions}>
              {isAuth ? (
                <button
                  className={s.btnBrandFull}
                  onClick={() => { setSheetOpen(false); onLogout(); }}
                >
                  Cerrar sesión
                </button>
              ) : (
                <Link to="/login" className={s.btnGhostFull} onClick={() => setSheetOpen(false)}>
                  Iniciar sesión
                </Link>
              )}
            </div>
            <button className={s.closeArea} onClick={() => setSheetOpen(false)} aria-label="Cerrar menú" />
          </div>
        </>
      )}
    </header>
  );
}

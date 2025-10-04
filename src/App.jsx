import { Routes, Route, useLocation } from "react-router-dom";
import { useEffect } from "react";
import Header from "./components/Header.jsx";
import Home from "./pages/Home.jsx";
import Shop from "./pages/Shop.jsx";
import ProductDetail from "./pages/ProductDetail.jsx";
import s from "./App.module.css";

function About()   { return <div className={s.page}><h2>Sobre nosotros</h2></div>; }
function Contact() { return <div className={s.page}><h2>Contacto</h2></div>; }
function NotFound(){ return <div className={s.page}><h2>404</h2></div>; }

function ScrollToTop(){
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo({ top: 0, behavior: "auto" }); }, [pathname]);
  return null;
}

export default function App(){
  return (
    <div className={s.app}>
      <ScrollToTop />
      <Header />
      <main className={s.main} role="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/sobre-nosotros" element={<About />} />
          <Route path="/contacto" element={<Contact />} />
          <Route path="/tienda" element={<Shop />} />
          <Route path="/producto/:id" element={<ProductDetail />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </main>
      <footer className={s.footer}>
        <p>© {new Date().getFullYear()} MiTienda</p>
      </footer>
    </div>
  );
}

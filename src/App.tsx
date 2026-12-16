import { useEffect } from "react";
import { BrowserRouter, HashRouter, Routes, Route, Navigate, useLocation } from "react-router-dom";
import TriunfoHome from "@/pages/triunfo/home";
import TriunfoFormato from "@/pages/triunfo/formato";
import TriunfoPonto from "@/pages/triunfo/ponto";
import TriunfoSobre from "@/pages/triunfo/sobre";
import TriunfoFormatos from "@/pages/triunfo/formatos";
import TriunfoPontos from "@/pages/triunfo/pontos";
import TriunfoComoFunciona, { TriunfoMedidas, TriunfoPerguntas } from "@/pages/triunfo/anunciar";
import TriunfoCases from "@/pages/triunfo/cases";
import TriunfoContato from "@/pages/triunfo/contato";
import { BASE } from "@/rota";

/** Sobe ao topo a cada troca de pagina; se o link traz ancora, desce ate ela. */
function TopoAoNavegar() {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) {
      window.scrollTo(0, 0);
      return;
    }
    const t = window.setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView(), 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
}

/* Por padrao o site usa caminho real (/pontos/platao). Com VITE_HASH_ROUTER=1 usa hash (#/pontos/platao),
   para hospedagem que nao aceita rota. */
const Router = import.meta.env.VITE_HASH_ROUTER === "1" ? HashRouter : BrowserRouter;

export function App() {
  return (
    <Router basename={import.meta.env.VITE_HASH_ROUTER === "1" ? undefined : BASE || "/"}>
      <TopoAoNavegar />
      <Routes>
        <Route path="/" element={<TriunfoHome />} />
        <Route path="/formatos" element={<TriunfoFormatos />} />
        <Route path="/formatos/:slug" element={<TriunfoFormato />} />
        <Route path="/pontos" element={<TriunfoPontos />} />
        <Route path="/anunciantes" element={<TriunfoComoFunciona />} />
        <Route path="/anunciantes/medidas" element={<TriunfoMedidas />} />
        <Route path="/anunciantes/perguntas" element={<TriunfoPerguntas />} />
        <Route path="/anunciar" element={<Navigate to="/anunciantes" replace />} />
        <Route path="/cases" element={<TriunfoCases />} />
        <Route path="/contato" element={<TriunfoContato />} />
        <Route path="/pontos/:slug" element={<TriunfoPonto />} />
        <Route path="/sobre" element={<TriunfoSobre />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </Router>
  );
}

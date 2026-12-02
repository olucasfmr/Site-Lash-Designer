"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Rolagem suave da Lenis (o toque no celular continua nativo); cuida dos links "#secao"
// e para sozinha quando um menu ou modal trava o <html> com overflow hidden.
export default function SmoothScroll() {
  useEffect(() => {
    const lenis = new Lenis({ autoRaf: true, anchors: true, autoToggle: true });
    const root = document.documentElement;

    // Parallax da Hero: guarda quanto já rolou dentro da primeira tela.
    const marcarRolagem = ({ scroll }) => {
      root.style.setProperty("--hero-y", `${Math.min(scroll, window.innerHeight)}px`);
    };
    marcarRolagem(lenis);
    lenis.on("scroll", marcarRolagem);

    return () => {
      lenis.destroy();
      root.style.removeProperty("--hero-y");
    };
  }, []);

  return null;
}

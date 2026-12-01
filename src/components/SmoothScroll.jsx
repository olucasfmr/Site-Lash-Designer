"use client";

import { useEffect } from "react";
import Lenis from "lenis";

// Rolagem suave no estilo lenis.dev (padrão da Lenis). No toque do celular a
// rolagem continua a nativa. Também cuida dos cliques em links "#secao" e
// para sozinha quando um menu/modal trava o <html> com overflow hidden.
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

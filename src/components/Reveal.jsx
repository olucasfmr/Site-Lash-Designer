"use client";

import { useEffect, useRef, useState } from "react";

// Prefixo "js:" — o estado escondido só vale com o JavaScript ativo,
// então sem JS o conteúdo já aparece direto.
const HIDDEN = {
  up: "js:translate-y-8 js:opacity-0",
  fade: "js:opacity-0",
  zoom: "js:scale-[0.96] js:opacity-0",
  blur: "js:scale-[1.04] js:blur-[8px] js:opacity-0",
};

const SHOWN = {
  up: "translate-y-0 opacity-100",
  fade: "opacity-100",
  zoom: "scale-100 opacity-100",
  blur: "scale-100 blur-[0px] opacity-100",
};

export default function Reveal({ children, delay = 0, className = "", variant = "up" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    // Avisa a rede de segurança do layout que o JS carregou.
    document.documentElement.dataset.hydrated = "1";
    const el = ref.current;
    if (!el) return;
    if (typeof IntersectionObserver === "undefined") {
      setVisible(true);
      return;
    }
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setVisible(true);
            io.disconnect();
          }
        });
      },
      { threshold: 0.12 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const hidden = HIDDEN[variant] || HIDDEN.up;
  const shown = SHOWN[variant] || SHOWN.up;

  return (
    <div
      ref={ref}
      data-reveal=""
      style={{ transitionDelay: `${delay}ms` }}
      className={`transition-all duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        visible ? shown : hidden
      } ${className}`}
    >
      {children}
    </div>
  );
}

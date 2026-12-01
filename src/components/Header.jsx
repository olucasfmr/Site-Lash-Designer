"use client";

import { useEffect, useRef, useState } from "react";
import { nav, site, whatsappLink } from "@/config";
import { ChevronDownIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

export default function Header() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(null);
  const menuRef = useRef(null);
  const headerRef = useRef(null);
  const toggleRef = useRef(null);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (menuOpen === null) return;
    const onDocClick = (event) => {
      if (menuRef.current && !menuRef.current.contains(event.target)) {
        setMenuOpen(null);
      }
    };
    const onKey = (event) => {
      if (event.key === "Escape") setMenuOpen(null);
    };
    document.addEventListener("click", onDocClick);
    document.addEventListener("keydown", onKey);
    return () => {
      document.removeEventListener("click", onDocClick);
      document.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  // Menu do celular: fecha com Esc ou toque fora e trava a rolagem por trás.
  useEffect(() => {
    if (!open) return;
    const onKey = (event) => {
      if (event.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    const onDocClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) {
        setOpen(false);
      }
    };
    const previousOverflow = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      document.documentElement.style.overflow = previousOverflow;
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
    };
  }, [open]);

  const flatNav = nav.flatMap((item) => (item.children ? item.children : [item]));

  // No topo o cabeçalho fica transparente sobre a foto café da Hero: logo e textos claros.
  const onHero = !scrolled;
  const linkColor = onHero
    ? "text-offwhite/90 hover:text-offwhite"
    : "text-cafe/75 hover:text-cafe";

  return (
    <header
      ref={headerRef}
      className={`header-in fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "border-b border-greige/60 bg-offwhite/90 shadow-sm backdrop-blur"
          : "bg-transparent"
      }`}
    >
      <div className="mx-auto flex h-16 w-full max-w-6xl items-center justify-between px-5 md:h-20 md:px-10">
        <a href="#inicio" className="flex min-h-11 shrink-0 items-center" aria-label={site.name}>
          <img
            src={
              onHero
                ? "logos/logo-claro-variacao-transparente.png"
                : "logos/logo-escuro-variacao-transparente.png"
            }
            alt={site.name}
            className="h-10 w-52 object-cover md:h-12 md:w-60"
          />
        </a>

        <nav className="hidden items-center gap-7 lg:flex" aria-label="Menu principal">
          {nav.map((item) =>
            item.children ? (
              <div key={item.label} ref={menuRef} className="relative">
                <button
                  type="button"
                  onClick={() =>
                    setMenuOpen(menuOpen === item.label ? null : item.label)
                  }
                  className={`inline-flex items-center gap-1 text-sm tracking-wide transition-colors ${linkColor}`}
                  aria-haspopup="true"
                  aria-expanded={menuOpen === item.label}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-200 ${
                      menuOpen === item.label ? "rotate-180" : ""
                    }`}
                  />
                </button>
                {menuOpen === item.label && (
                  <div className="anim-pop absolute left-1/2 top-full z-10 mt-3 w-48 -translate-x-1/2 rounded-2xl border border-greige/60 bg-offwhite p-2 shadow-lg">
                    {item.children.map((child) => (
                      <a
                        key={child.href}
                        href={child.href}
                        onClick={() => setMenuOpen(null)}
                        className="block rounded-xl px-4 py-2.5 text-sm tracking-wide text-cafe/75 transition-colors hover:bg-greige/40 hover:text-cafe"
                      >
                        {child.label}
                      </a>
                    ))}
                  </div>
                )}
              </div>
            ) : (
              <a
                key={item.href}
                href={item.href}
                className={`text-sm tracking-wide transition-colors ${linkColor}`}
              >
                {item.label}
              </a>
            )
          )}
          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className={`${onHero ? "btn-glass-light" : "btn-glass"} ml-2 inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide`}
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar
          </a>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          onClick={() => setOpen(!open)}
          className={`-mr-2 flex h-11 w-11 items-center justify-center lg:hidden ${
            onHero ? "text-offwhite" : "text-cafe"
          }`}
          aria-expanded={open}
          aria-label={open ? "Fechar menu" : "Abrir menu"}
        >
          {open ? <CloseIcon className="h-7 w-7" /> : <MenuIcon className="h-7 w-7" />}
        </button>
      </div>

      {open && (
        <div className="anim-fade border-b border-greige/60 bg-offwhite px-5 pb-6 pt-2 lg:hidden">
          <nav className="flex flex-col gap-1" aria-label="Menu principal">
            {flatNav.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="rounded-lg px-3 py-3 font-display text-2xl text-cafe transition-colors hover:bg-greige/40"
              >
                {item.label}
              </a>
            ))}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-glass mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium tracking-wide"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}

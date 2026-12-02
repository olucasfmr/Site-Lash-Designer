"use client";

import { useEffect, useId, useRef, useState } from "react";
import { nav, navMenus, site, whatsappLink } from "@/config";
import { fotoLeve, usarOriginalSeFalhar } from "@/lib/foto";
import { ChevronDownIcon, CloseIcon, MenuIcon, WhatsAppIcon } from "./Icons";

// Abre e fecha animando a altura com grid (0fr -> 1fr), como o acordeão do FAQ.
function Collapse({ open, id, className = "", children }) {
  return (
    <div
      className={`grid transition-[grid-template-rows] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
        open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
      } ${className}`}
    >
      <div id={id} className="overflow-hidden" inert={!open}>
        {children}
      </div>
    </div>
  );
}

// Foto que troca sozinha (sorteio a cada ~3 s) enquanto o painel está aberto.
// A próxima é carregada antes da troca e entra em fade por cima da anterior.
function RotatingPhoto({ slides, active, first }) {
  const [current, setCurrent] = useState(first);
  const [previous, setPrevious] = useState(null);
  const currentRef = useRef(first);

  useEffect(() => {
    if (!active || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let cancelled = false;
    const timer = setInterval(() => {
      const options = slides.filter((slide) => slide.src !== currentRef.current.src);
      const next = options[Math.floor(Math.random() * options.length)];
      const preload = new Image();
      preload.onload = preload.onerror = () => {
        if (cancelled) return;
        setPrevious(currentRef.current);
        currentRef.current = next;
        setCurrent(next);
      };
      preload.src = fotoLeve(next.src);
    }, 3000);
    return () => {
      cancelled = true;
      clearInterval(timer);
    };
  }, [active, slides]);

  return (
    <>
      {previous && (
        <img
          key={`anterior-${previous.src}`}
          src={fotoLeve(previous.src)}
          onError={usarOriginalSeFalhar(previous.src)}
          alt=""
          aria-hidden="true"
          className="absolute inset-0 h-full w-full object-cover"
        />
      )}
      <img
        key={current.src}
        src={fotoLeve(current.src)}
        onError={usarOriginalSeFalhar(current.src)}
        alt={current.alt}
        decoding="async"
        className={`absolute inset-0 h-full w-full object-cover ${previous ? "photo-fade" : ""}`}
      />
    </>
  );
}

// Painel grande do desktop: colunas de links, links de rodapé e uma foto.
function MegaPanel({ menu, active, onNavigate }) {
  const last = menu.columns.length - 1;
  return (
    <div
      className="grid gap-10 border-t border-greige/60 px-8 pb-8 pt-6"
      style={{ gridTemplateColumns: `repeat(${menu.columns.length}, minmax(0, 1fr)) auto` }}
    >
      {menu.columns.map((column, index) => (
        <div key={column.label} className="flex flex-col gap-5">
          <span className="w-fit rounded-full border border-greige px-3.5 py-1 text-xs font-medium tracking-wide text-cafe/80">
            {column.label}
          </span>
          <ul className="flex flex-col gap-2.5">
            {column.links.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  onClick={onNavigate}
                  className="font-display text-2xl font-medium text-cafe transition-colors hover:text-cafe/70"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          {index === last && (
            <div className="mt-auto flex flex-col gap-1.5 pt-6">
              {menu.footerLinks.map((link) => (
                <a
                  key={link.label}
                  href={link.href}
                  onClick={onNavigate}
                  className="w-fit text-sm text-cafe/80 underline decoration-taupe underline-offset-4 transition-colors hover:text-cafe"
                >
                  {link.label}
                </a>
              ))}
            </div>
          )}
        </div>
      ))}

      <div className="relative flex h-64 w-72 flex-col justify-end overflow-hidden rounded-2xl">
        {menu.slides ? (
          <RotatingPhoto slides={menu.slides} active={active} first={menu.image} />
        ) : (
          <img
            src={fotoLeve(menu.image.src)}
            onError={usarOriginalSeFalhar(menu.image.src)}
            alt={menu.image.alt}
            loading="lazy"
            decoding="async"
            className="absolute inset-0 h-full w-full object-cover"
          />
        )}
        <p className="relative bg-gradient-to-t from-cafe/90 via-cafe/80 via-60% to-transparent px-4 pb-4 pt-12 text-sm text-offwhite">
          {menu.caption}
        </p>
      </div>
    </div>
  );
}

export default function Header() {
  const [openMenu, setOpenMenu] = useState(null); // painel aberto no desktop
  const [shownMenu, setShownMenu] = useState(null); // continua visível enquanto fecha
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileSub, setMobileSub] = useState(null); // acordeão aberto no celular
  const headerRef = useRef(null);
  const toggleRef = useRef(null);
  const triggerRefs = useRef({});
  const baseId = useId();

  const closeAll = () => {
    setOpenMenu(null);
    setMobileOpen(false);
    setMobileSub(null);
  };

  const togglePanel = (key) => {
    setShownMenu(key);
    setOpenMenu((current) => (current === key ? null : key));
  };

  // Esc fecha e devolve o foco a quem abriu; clique fora fecha.
  useEffect(() => {
    if (!openMenu && !mobileOpen) return;
    const onKey = (event) => {
      if (event.key !== "Escape") return;
      if (openMenu) triggerRefs.current[openMenu]?.focus();
      else toggleRef.current?.focus();
      closeAll();
    };
    const onDocClick = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) closeAll();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("click", onDocClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("click", onDocClick);
    };
  }, [openMenu, mobileOpen]);

  // Painel do desktop aberto e a página rola: fecha (40 px de folga para um toque leve na rodinha).
  useEffect(() => {
    if (!openMenu) return;
    const start = window.scrollY;
    const onScroll = () => {
      if (Math.abs(window.scrollY - start) > 40) setOpenMenu(null);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [openMenu]);

  // Menu do celular aberto: trava a rolagem por trás (a Lenis para sozinha).
  useEffect(() => {
    if (!mobileOpen) return;
    const previous = document.documentElement.style.overflow;
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.documentElement.style.overflow = previous;
    };
  }, [mobileOpen]);

  const panelId = `${baseId}-painel`;

  return (
    <header ref={headerRef} className="header-in fixed inset-x-3 top-3 z-50 md:inset-x-6 md:top-4">
      <div className="mx-auto max-w-6xl overflow-hidden rounded-3xl border border-greige/70 bg-offwhite shadow-[0_1px_2px_rgba(71,52,44,0.05),0_14px_36px_-16px_rgba(71,52,44,0.3)]">
        <div className="flex h-16 items-center justify-between gap-4 px-4 md:h-[4.5rem] md:px-6">
          <a
            href="#inicio"
            onClick={closeAll}
            className="flex min-h-11 shrink-0 items-center"
            aria-label={site.name}
          >
            <img
              src="logos/logo-escuro-variacao-recortado.png"
              alt={site.name}
              className="h-10 w-52 object-contain md:h-12 md:w-60"
            />
          </a>

          <nav className="hidden items-center gap-1 lg:flex" aria-label="Menu principal">
            {nav.map((item) => {
              if (!item.menu) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="inline-flex min-h-11 items-center rounded-full px-2.5 text-sm tracking-wide text-cafe/80 transition-colors hover:bg-greige/40 hover:text-cafe xl:px-3.5"
                  >
                    {item.label}
                  </a>
                );
              }
              const isOpen = openMenu === item.menu;
              return (
                <button
                  key={item.menu}
                  ref={(el) => (triggerRefs.current[item.menu] = el)}
                  type="button"
                  onClick={() => togglePanel(item.menu)}
                  aria-expanded={isOpen}
                  aria-controls={panelId}
                  className={`inline-flex min-h-11 items-center gap-1 rounded-full px-2.5 text-sm tracking-wide transition-colors xl:px-3.5 ${
                    isOpen ? "bg-greige/50 text-cafe" : "text-cafe/80 hover:bg-greige/40 hover:text-cafe"
                  }`}
                >
                  {item.label}
                  <ChevronDownIcon
                    className={`h-3.5 w-3.5 transition-transform duration-300 ${isOpen ? "rotate-180" : ""}`}
                  />
                </button>
              );
            })}
          </nav>

          <a
            href={whatsappLink()}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-glass hidden items-center gap-2 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide lg:inline-flex"
          >
            <WhatsAppIcon className="h-4 w-4" />
            Agendar
          </a>

          <button
            ref={toggleRef}
            type="button"
            onClick={() => {
              setMobileOpen(!mobileOpen);
              setMobileSub(null);
            }}
            className="-mr-1 flex h-11 w-11 items-center justify-center rounded-full text-cafe transition-colors hover:bg-greige/40 lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls={`${baseId}-celular`}
            aria-label={mobileOpen ? "Fechar menu" : "Abrir menu"}
          >
            {mobileOpen ? <CloseIcon className="h-6 w-6" /> : <MenuIcon className="h-6 w-6" />}
          </button>
        </div>

        {/* Painel do desktop, dentro do próprio cartão */}
        <Collapse open={openMenu !== null} id={panelId} className="hidden lg:grid">
          {shownMenu && (
            <MegaPanel
              menu={navMenus[shownMenu]}
              active={openMenu === shownMenu}
              onNavigate={closeAll}
            />
          )}
        </Collapse>

        {/* Menu do celular: o cartão cresce para baixo */}
        <Collapse open={mobileOpen} id={`${baseId}-celular`} className="lg:hidden">
          <nav
            aria-label="Menu principal"
            data-lenis-prevent
            className="flex max-h-[calc(100dvh-6rem)] flex-col gap-1 overflow-y-auto border-t border-greige/60 px-3 pb-5 pt-3"
          >
            {nav.map((item) => {
              if (!item.menu) {
                return (
                  <a
                    key={item.href}
                    href={item.href}
                    onClick={closeAll}
                    className="flex min-h-12 items-center rounded-xl px-3 font-display text-2xl text-cafe transition-colors hover:bg-greige/40"
                  >
                    {item.label}
                  </a>
                );
              }
              const menu = navMenus[item.menu];
              const subOpen = mobileSub === item.menu;
              const subId = `${baseId}-sub-${item.menu}`;
              return (
                <div key={item.menu}>
                  <button
                    type="button"
                    onClick={() => setMobileSub(subOpen ? null : item.menu)}
                    aria-expanded={subOpen}
                    aria-controls={subId}
                    className="flex min-h-12 w-full items-center justify-between rounded-xl px-3 text-left font-display text-2xl text-cafe transition-colors hover:bg-greige/40"
                  >
                    {item.label}
                    <ChevronDownIcon
                      className={`h-5 w-5 transition-transform duration-300 ${subOpen ? "rotate-180" : ""}`}
                    />
                  </button>
                  <Collapse open={subOpen} id={subId}>
                    <div className="mb-2 ml-4 flex flex-col border-l border-greige/80 pl-4">
                      {menu.columns.map((column) => (
                        <div key={column.label} className="pt-2">
                          <p className="px-1 pb-1 text-xs font-medium uppercase tracking-[0.2em] text-cafe/80">
                            {column.label}
                          </p>
                          {column.links.map((link) => (
                            <a
                              key={link.label}
                              href={link.href}
                              onClick={closeAll}
                              className="flex min-h-11 items-center px-1 text-base text-cafe"
                            >
                              {link.label}
                            </a>
                          ))}
                        </div>
                      ))}
                      {menu.footerLinks.map((link) => (
                        <a
                          key={link.label}
                          href={link.href}
                          onClick={closeAll}
                          className="flex min-h-11 items-center px-1 text-sm text-cafe/80 underline decoration-taupe underline-offset-4"
                        >
                          {link.label}
                        </a>
                      ))}
                    </div>
                  </Collapse>
                </div>
              );
            })}
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              onClick={closeAll}
              className="btn-glass mt-3 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium tracking-wide"
            >
              <WhatsAppIcon className="h-4 w-4" />
              Agendar pelo WhatsApp
            </a>
          </nav>
        </Collapse>
      </div>
    </header>
  );
}

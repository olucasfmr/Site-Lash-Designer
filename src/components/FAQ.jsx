"use client";

import { useId, useRef, useState } from "react";
import { faq, whatsappLink } from "@/config";
import Reveal from "./Reveal";
import Section, { SectionHeading } from "./Section";
import { PlusIcon, WhatsAppIcon } from "./Icons";

function Question({ item }) {
  const [open, setOpen] = useState(false);
  const id = useId();

  return (
    <div
      className={`rounded-2xl border transition-colors duration-300 ${
        open ? "border-taupe/70 bg-cream" : "border-greige/60 bg-cream/70"
      }`}
    >
      <h3>
        <button
          type="button"
          onClick={() => setOpen(!open)}
          aria-expanded={open}
          aria-controls={`${id}-resposta`}
          id={`${id}-pergunta`}
          className="flex min-h-14 w-full items-center justify-between gap-4 px-5 py-4 text-left font-display text-lg font-medium leading-snug text-cafe md:px-6 md:text-xl"
        >
          {item.q}
          <PlusIcon
            className={`h-5 w-5 shrink-0 text-cafe/70 transition-transform duration-300 ${
              open ? "rotate-45" : ""
            }`}
          />
        </button>
      </h3>
      {/* Abre e fecha animando a altura com grid (0fr -> 1fr), sem biblioteca */}
      <div
        id={`${id}-resposta`}
        role="region"
        aria-labelledby={`${id}-pergunta`}
        className={`grid transition-[grid-template-rows] duration-300 ease-out ${
          open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
        }`}
      >
        <div className="overflow-hidden" inert={!open}>
          <p className="px-5 pb-5 text-base leading-relaxed text-cafe/80 md:px-6 md:text-[15px]">
            {item.a}
          </p>
        </div>
      </div>
    </div>
  );
}

export default function FAQ() {
  const [active, setActive] = useState(faq.categories[0].id);
  const tabsRef = useRef([]);
  const baseId = useId();
  const current = faq.categories.find((c) => c.id === active);

  // Setas do teclado trocam de aba (padrão de abas acessíveis)
  const onKeyDown = (event, index) => {
    const total = faq.categories.length;
    let next = null;
    if (event.key === "ArrowRight") next = (index + 1) % total;
    if (event.key === "ArrowLeft") next = (index - 1 + total) % total;
    if (event.key === "Home") next = 0;
    if (event.key === "End") next = total - 1;
    if (next === null) return;
    event.preventDefault();
    setActive(faq.categories[next].id);
    tabsRef.current[next]?.focus();
  };

  return (
    <Section id="duvidas" className="bg-greige/40">
      <SectionHeading overline={faq.overline} title={faq.title} />

      <Reveal>
        <div
          role="tablist"
          aria-label={faq.title}
          className="flex flex-wrap justify-center gap-2 md:gap-3"
        >
          {faq.categories.map((category, index) => {
            const selected = category.id === active;
            return (
              <button
                key={category.id}
                ref={(el) => (tabsRef.current[index] = el)}
                type="button"
                role="tab"
                id={`${baseId}-aba-${category.id}`}
                aria-selected={selected}
                aria-controls={`${baseId}-painel`}
                tabIndex={selected ? 0 : -1}
                onClick={() => setActive(category.id)}
                onKeyDown={(event) => onKeyDown(event, index)}
                className={`${
                  selected ? "btn-glass" : "btn-glass-clear"
                } min-h-11 rounded-full px-5 py-2.5 text-sm font-medium tracking-wide`}
              >
                {category.label}
              </button>
            );
          })}
        </div>
      </Reveal>

      <div
        key={active}
        id={`${baseId}-painel`}
        role="tabpanel"
        aria-labelledby={`${baseId}-aba-${active}`}
        className="anim-fade mx-auto mt-10 flex max-w-3xl flex-col gap-3 md:mt-12"
      >
        {current.items.map((item) => (
          <Question key={item.q} item={item} />
        ))}
      </div>

      <p className="mt-10 text-center text-sm text-cafe/80">
        {faq.more}{" "}
        <a
          href={whatsappLink("Olá! Tenho uma dúvida que não encontrei no site.")}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center gap-1.5 font-medium text-cafe underline decoration-taupe underline-offset-4 transition-colors hover:text-cafe/70"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {faq.moreCta}
        </a>
      </p>
    </Section>
  );
}

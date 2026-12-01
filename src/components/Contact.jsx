"use client";

import { contact, cta, locations, whatsappLink } from "@/config";
import Reveal from "./Reveal";
import Section, { SectionHeading } from "./Section";
import { ClockIcon, InstagramIcon, PinIcon, WhatsAppIcon } from "./Icons";
import { useLocationsModal } from "./LocationsPopover";

export default function Contact() {
  // Modal de endereços reaproveitado do rodapé
  const { triggerRef, abrirModalEnderecos, modal } = useLocationsModal();

  // Teclado no card Endereço: Enter e Space abrem o modal
  const onAddressKeyDown = (e) => {
    if (e.key === "Enter" || e.key === " ") {
      e.preventDefault();
      abrirModalEnderecos();
    }
  };

  const cards = [
    {
      icon: WhatsAppIcon,
      label: "WhatsApp",
      content: (
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass mt-4 inline-flex items-center gap-2 rounded-full px-5 py-3.5 text-xs font-medium tracking-wide"
        >
          <WhatsAppIcon className="h-3.5 w-3.5" />
          {contact.phone}
        </a>
      ),
    },
    {
      icon: InstagramIcon,
      label: "Instagram",
      content: (
        <a
          href={contact.instagramUrl}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Instagram da Izabel Karine"
          className="mt-2 inline-flex min-h-11 items-center text-sm font-medium text-cafe underline decoration-taupe underline-offset-4 transition-colors hover:text-cafe/70"
        >
          {contact.instagram}
        </a>
      ),
    },
    {
      icon: PinIcon,
      label: "Endereço",
      // Card inteiro clicável: abre o modal com os links do mapa
      wrapperClass:
        "cursor-pointer transition-colors hover:border-taupe/60 focus-visible:outline focus-visible:outline-2 focus-visible:outline-cafe/50 focus-visible:outline-offset-2",
      interactiveProps: {
        role: "button",
        tabIndex: 0,
        "aria-haspopup": "dialog",
        ref: triggerRef,
        onClick: abrirModalEnderecos,
        onKeyDown: onAddressKeyDown,
      },
      content: (
        <div className="mt-4 flex flex-col gap-3 text-sm leading-relaxed">
          {locations.places.map((place) => (
            <p key={place.name}>
              <span className="block font-medium text-cafe">{place.name}</span>
              <span className="block text-cafe/75">{place.address}</span>
            </p>
          ))}
          <span className="text-xs font-medium text-cafe underline decoration-taupe underline-offset-4">
            Ver no mapa
          </span>
        </div>
      ),
    },
    {
      icon: ClockIcon,
      label: "Horários",
      content: (
        <ul className="mt-4 space-y-1.5 text-sm text-cafe/75">
          {contact.hours.map((hour) => (
            <li key={hour}>{hour}</li>
          ))}
        </ul>
      ),
    },
  ];

  return (
    <Section id="contato">
      <SectionHeading overline={contact.overline} title={contact.title} />

      <div className="grid gap-4 sm:grid-cols-2 md:gap-6 lg:grid-cols-4">
        {cards.map((card, index) => (
          <Reveal key={card.label} delay={index * 80} className="h-full">
            <div className="h-full rounded-[2rem] bg-cafe/[0.04] p-1.5 ring-1 ring-cafe/10">
            <div
              className={`group h-full rounded-[calc(2rem-0.375rem)] border border-greige/60 bg-cream p-6 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] transition-colors duration-500 ${card.wrapperClass || ""}`}
              {...(card.interactiveProps || {})}
            >
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-full bg-taupe/25 text-cafe transition-colors duration-300 group-hover:bg-taupe/40">
                <card.icon className="h-5 w-5" />
              </span>
              <p className="mt-4 text-xs font-semibold uppercase tracking-[0.25em] text-cafe/80">
                {card.label}
              </p>
              {card.content}
            </div>
            </div>
          </Reveal>
        ))}
      </div>

      <Reveal delay={150}>
        <div className="relative mt-14 overflow-hidden rounded-[2.5rem] bg-cafe px-8 py-14 text-center md:mt-16 md:px-16 md:py-20">
          <div className="relative">
            <Reveal delay={100}>
              <h3 className="mx-auto max-w-xl font-display text-3xl font-medium leading-tight text-offwhite md:text-4xl">
                {cta.title}
              </h3>
            </Reveal>
            <Reveal delay={200}>
              <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-offwhite/70">
                {cta.text}
              </p>
            </Reveal>
            <Reveal delay={300}>
              <a
                href={whatsappLink()}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-glass-light mt-8 inline-flex items-center gap-2.5 rounded-full px-8 py-4 text-sm font-semibold tracking-wide"
              >
                <WhatsAppIcon className="h-5 w-5" />
                {cta.button}
              </a>
            </Reveal>
          </div>
        </div>
      </Reveal>

      {/* Modal de endereços — o mesmo do rodapé */}
      {modal}
    </Section>
  );
}

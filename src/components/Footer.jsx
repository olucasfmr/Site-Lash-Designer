import { contact, footer, locations, nav, site, whatsappLink } from "@/config";
import { InstagramIcon, PinIcon, TikTokIcon, WhatsAppIcon } from "./Icons";

const linkClass =
  "inline-flex min-h-11 min-w-11 items-center gap-2 text-sm text-offwhite/80 transition-colors hover:text-offwhite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-offwhite/60 md:min-h-9";

function Column({ title, children }) {
  return (
    <nav aria-label={title}>
      <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-offwhite/75">
        {title}
      </h3>
      <ul className="mt-3 flex flex-col">{children}</ul>
    </nav>
  );
}

export default function Footer() {
  const year = new Date().getFullYear();
  const sections = nav.flatMap((item) => (item.children ? item.children : [item]));
  const social = [
    { label: "WhatsApp", href: whatsappLink(), Icon: WhatsAppIcon },
    { label: "Instagram", href: contact.instagramUrl, Icon: InstagramIcon },
    { label: "TikTok", href: contact.tiktokUrl, Icon: TikTokIcon },
  ];

  return (
    <footer className="overflow-hidden bg-cafe text-offwhite">
      <div className="mx-auto w-full max-w-6xl px-5 pt-16 md:px-10 md:pt-20">
        <div className="grid gap-10 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.3fr)] lg:gap-12">
          <div>
            <img
              src={footer.logo}
              alt={site.name}
              className="-ml-5 h-12 w-60 object-cover"
            />
            <p className="mt-6 max-w-xs font-display text-2xl leading-snug text-offwhite md:text-3xl">
              {footer.tagline}
            </p>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-offwhite/65">
              {footer.note}
            </p>
          </div>

          {/* Painel de vidro leve: só CSS (translúcido + brilho na borda de cima) */}
          <div className="grid grid-cols-2 gap-x-6 gap-y-8 rounded-3xl border border-offwhite/10 bg-offwhite/[0.04] p-6 shadow-[inset_0_1px_0_rgba(240,227,212,0.14)] backdrop-blur-sm md:grid-cols-4 md:p-8">
            <Column title="Navegação">
              {sections.map((item) => (
                <li key={item.href}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title="Serviços">
              {footer.services.map((item) => (
                <li key={item.label}>
                  <a href={item.href} className={linkClass}>
                    {item.label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title="Contato">
              {social.map(({ label, href, Icon }) => (
                <li key={label}>
                  <a
                    href={href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={linkClass}
                  >
                    <Icon className="h-4 w-4 shrink-0" />
                    {label}
                  </a>
                </li>
              ))}
            </Column>

            <Column title={locations.title}>
              {locations.places.map((place) => (
                <li key={place.name}>
                  <a
                    href={place.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`${place.name}, ${place.address}: ver no mapa`}
                    className="group flex min-h-11 items-start gap-2 py-1.5 text-sm text-offwhite/80 transition-colors hover:text-offwhite focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-offwhite/60"
                  >
                    <PinIcon className="mt-0.5 h-4 w-4 shrink-0" />
                    <span>
                      <span className="block">{place.name}</span>
                      <span className="block text-xs text-offwhite/75 underline decoration-offwhite/25 underline-offset-4 group-hover:decoration-offwhite/60">
                        {place.address}
                      </span>
                    </span>
                  </a>
                </li>
              ))}
            </Column>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-offwhite/10 pt-6 text-xs text-offwhite/65 sm:flex-row">
          <p>
            © {year} {site.name} · {site.role}
          </p>
          <p>{footer.credit}</p>
        </div>
      </div>

      {/* Nome grande no fim, decorativo (o logo acima já tem o nome para leitores de tela) */}
      <p
        aria-hidden="true"
        className="mt-8 select-none whitespace-nowrap text-center font-display text-[clamp(3.5rem,15vw,13.5rem)] font-medium leading-[0.78] tracking-[-0.02em] text-offwhite/[0.14]"
      >
        {footer.wordmark}
      </p>
    </footer>
  );
}

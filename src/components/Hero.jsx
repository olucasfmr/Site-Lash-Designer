import { hero, whatsappLink } from "@/config";
import { fotoLeve } from "@/lib/foto";
import { WhatsAppIcon } from "./Icons";

// Foto numa coluna 9:16: ocupa a tela no celular e não estica a selfie no computador.
// Camadas: foto com véu < letreiro e linha < recorte < textos.
const coluna =
  "pointer-events-none absolute inset-y-0 left-1/2 w-full -translate-x-1/2 md:w-auto md:aspect-[9/16]";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-cafe text-offwhite"
    >
      {/* Parallax: foto e recorte descem devagar juntos (continuam alinhados);
          o letreiro, que está "mais longe", desce ainda mais devagar */}
      <div className={`${coluna} hero-fade-sides hero-parallax-foto`}>
        <img
          src={hero.photo}
          alt=""
          fetchPriority="high"
          className="hero-fade-in absolute inset-0 h-full w-full object-cover object-left-top"
        />
        <div className="absolute inset-0 bg-cafe/70" />
      </div>

      <div
        className="hero-fade-up hero-parallax-letreiro absolute inset-x-0 top-[16vh] z-10 overflow-hidden sm:top-[14vh]"
        style={{ "--d": "500ms" }}
        aria-hidden="true"
      >
        <div className="hero-marquee flex w-max whitespace-nowrap font-display text-[16vh] leading-none sm:text-[26vh]">
          <span className="pr-[6vw]">{hero.marquee}&nbsp;</span>
          <span className="pr-[6vw]">{hero.marquee}&nbsp;</span>
        </div>
      </div>

      <div className={`${coluna} hero-parallax-foto z-20`}>
        <img
          src={fotoLeve(hero.cutout)}
          alt="Izabel Karine"
          className="hero-rise-in hero-fade-bottom absolute inset-0 h-full w-full object-cover object-left-top"
        />
      </div>

      {/* Sombra no pé da tela para título e textos lerem por cima da foto no celular */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-[62%] bg-gradient-to-t from-cafe via-cafe/75 to-transparent lg:hidden" />

      <div className="hero-line absolute inset-x-6 bottom-[10.25rem] z-10 h-px bg-offwhite/70 sm:inset-x-10 sm:bottom-28" />

      {/* Título e ação principal da primeira tela, logo acima da linha.
          No desktop a largura para antes da coluna da foto (9:16 da altura da tela). */}
      <div
        className="hero-fade-up isolate absolute bottom-[12rem] left-6 right-6 z-30 sm:bottom-[8.75rem] sm:left-10 sm:right-auto sm:max-w-md lg:max-w-[max(18rem,calc(50vw-28.125dvh-4rem))]"
        style={{ "--d": "1250ms" }}
      >
        {/* Abaixo de lg o título fica sobre a foto: véu café desfocado só atrás do texto */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute -inset-x-6 -top-12 bottom-12 -z-10 rounded-[50%] bg-cafe/75 blur-2xl lg:hidden"
        />
        <h1 className="font-display text-[2rem] font-medium leading-[1.1] text-balance sm:text-4xl">
          {hero.title}
        </h1>
        <div className="mt-5 flex flex-wrap items-center gap-x-6 gap-y-2">
        <a
          href={whatsappLink()}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass-light inline-flex min-h-11 items-center gap-2.5 rounded-full px-6 py-3.5 text-sm font-medium tracking-wide"
        >
          <WhatsAppIcon className="h-4 w-4" />
          Agendar pelo WhatsApp
        </a>
        <a
          href={hero.pricesLink.href}
          className="inline-flex min-h-11 items-center text-sm font-medium tracking-wide text-offwhite underline decoration-offwhite/40 underline-offset-4 transition-colors hover:decoration-offwhite"
        >
          {hero.pricesLink.label}
        </a>
        </div>
      </div>

      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-3 px-6 pb-5 text-sm leading-relaxed text-offwhite/85 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-8 sm:text-[15px]">
        <ul className="hero-fade-up" style={{ "--d": "1400ms" }}>
          {hero.left.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
        {/* No celular fica embaixo do primeiro bloco, à esquerda; do tablet em diante vai
            para a direita, com margem para não ficar sob o botão flutuante do WhatsApp */}
        <ul className="hero-fade-up sm:mr-20 sm:text-right" style={{ "--d": "1550ms" }}>
          {hero.right.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      </div>
    </section>
  );
}

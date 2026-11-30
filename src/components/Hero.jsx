import { hero, whatsappLink } from "@/config";
import AnimatedWords from "./AnimatedWords";
import { WhatsAppIcon } from "./Icons";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative overflow-hidden px-5 pb-20 pt-32 md:pb-28 md:pt-44"
    >
      <div className="relative mx-auto flex max-w-4xl flex-col items-center text-center">
        <div className="enter-blur">
          <img
            src={hero.logo}
            alt="Izabel Karine · Lash Design"
            fetchPriority="high"
            className="h-40 w-72 object-cover md:h-52 md:w-96"
          />
        </div>

        <h1 className="mt-10 font-display text-4xl font-medium leading-tight md:text-6xl">
          <AnimatedWords text={hero.headline} accentWord={hero.accentWord} />
        </h1>

        <div className="enter-up" style={{ "--d": "550ms" }}>
          <p className="mt-6 max-w-xl text-base font-normal leading-relaxed text-cafe/75 md:text-lg">
            {hero.subline}
          </p>
        </div>

        <div className="enter-up" style={{ "--d": "650ms" }}>
          <div className="mt-10 flex flex-col items-center gap-3 sm:flex-row">
            <a
              href={whatsappLink()}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-sheen inline-flex items-center gap-2.5 rounded-full bg-cafe px-8 py-4 text-sm font-medium tracking-wide text-offwhite shadow-lg shadow-cafe/20 transition-transform hover:scale-105 active:scale-95"
            >
              <WhatsAppIcon className="h-5 w-5" />
              {hero.cta}
            </a>
            <a
              href={hero.secondaryCta.href}
              className="inline-flex items-center rounded-full border border-cafe/30 px-8 py-4 text-sm font-medium tracking-wide text-cafe transition-all hover:border-cafe hover:bg-cafe/5 active:scale-95"
            >
              {hero.secondaryCta.label}
            </a>
          </div>
          <p className="mt-5 text-xs tracking-wide text-cafe/60">{hero.note}</p>
        </div>
      </div>
    </section>
  );
}

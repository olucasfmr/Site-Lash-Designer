import { hero } from "@/config";
import { fotoLeve } from "@/lib/foto";

// A foto fica numa coluna em pé (9:16) centralizada: no celular ocupa a tela,
// no computador não estica a selfie e as laterais se fundem no café.
// Ordem das camadas: foto com véu < nome rolando e linha < recorte < textos.
const coluna =
  "pointer-events-none absolute inset-y-0 left-1/2 w-full -translate-x-1/2 md:w-auto md:aspect-[9/16]";

export default function Hero() {
  return (
    <section
      id="inicio"
      className="relative h-[100dvh] min-h-[560px] w-full overflow-hidden bg-cafe text-offwhite"
    >
      <h1 className="sr-only">{hero.title}</h1>

      {/* Parallax: foto e recorte descem devagar juntos (continuam alinhados);
          o letreiro, que está "mais longe", desce ainda mais devagar */}
      <div className={`${coluna} hero-fade-sides hero-parallax-foto`}>
        <img
          src={hero.photo}
          alt=""
          fetchPriority="high"
          className="hero-fade-in absolute inset-0 h-full w-full object-cover object-top"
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
          className="hero-rise-in hero-fade-bottom absolute inset-0 h-full w-full object-cover object-top"
        />
      </div>

      {/* Sombra no pé da tela para os textos lerem por cima da foto no celular */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-20 h-48 bg-gradient-to-t from-cafe/90 to-transparent md:hidden" />

      <div className="hero-line absolute inset-x-6 bottom-[8.5rem] z-10 h-px bg-offwhite/70 sm:inset-x-10 sm:bottom-28" />

      <div className="absolute inset-x-0 bottom-0 z-30 flex flex-col gap-3 px-6 pb-5 text-xs leading-relaxed text-offwhite/85 sm:flex-row sm:items-end sm:justify-between sm:px-10 sm:pb-8 sm:text-sm">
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

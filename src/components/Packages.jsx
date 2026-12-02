import { packages, whatsappLink } from "@/config";
import Reveal from "./Reveal";
import Section, { SectionHeading } from "./Section";
import { WhatsAppIcon } from "./Icons";

function PackageCard({ item, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      {/* Casca externa da borda em duas camadas */}
      <div className="h-full rounded-[2rem] bg-cafe/[0.04] p-1.5 ring-1 ring-cafe/10">
      <div
        className={`relative flex h-full flex-col rounded-[calc(2rem-0.375rem)] border p-7 transition-[transform,box-shadow] duration-500 ease-[cubic-bezier(0.32,0.72,0,1)] hover:-translate-y-1 shadow-[inset_0_1px_0_rgba(255,255,255,0.6)] ${
          item.featured
            ? "border-taupe bg-greige/25 shadow-lg shadow-taupe/20"
            : "border-greige/60 bg-cream hover:shadow-lg hover:shadow-cafe/10"
        }`}
      >
        {item.featured && (
          <span className="absolute -top-3 left-1/2 -translate-x-1/2 rounded-full bg-taupe px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cafe">
            Mais pedido
          </span>
        )}
        <h4 className="font-display text-2xl font-medium">{item.name}</h4>
        <p className="mt-3 text-base leading-relaxed text-cafe/80 md:text-sm">
          {item.description}
        </p>
        <div className="mt-auto pt-6">
          {item.pricePrefix && (
            <p className="text-sm text-cafe/80">{item.pricePrefix}</p>
          )}
          <p className="font-display text-3xl font-medium">{item.price}</p>
          {item.maintenance && (
            <p className="mt-1 text-sm text-cafe/80">
              Manutenção: {item.maintenance}
            </p>
          )}
          {item.maintenance === false && (
            <p className="mt-1 text-sm text-cafe/80">Sem manutenção</p>
          )}
        </div>
        <a
          href={whatsappLink(`Olá! Gostaria de agendar o serviço de ${item.name}.`)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass mt-6 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-medium tracking-wide"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {packages.cta}
          <span className="sr-only"> {item.name} pelo WhatsApp</span>
        </a>
      </div>
      </div>
    </Reveal>
  );
}

// Pacotes em duas faixas (cílios e sobrancelhas), para a cliente escolher
// primeiro o tipo de serviço e só depois comparar as técnicas dentro dele.
export default function Packages() {
  return (
    <Section id="pacotes">
      <SectionHeading
        overline={packages.overline}
        title={packages.title}
        subtitle={packages.deposit}
      />

      <div className="flex flex-col gap-14 md:gap-20">
        {packages.groups.map((group) => {
          const items = packages.items.filter((item) => item.category === group.id);
          return (
            <div key={group.id} id={`pacotes-${group.id}`} className="scroll-mt-24 md:scroll-mt-28">
              <Reveal>
                <h3 className="mb-6 font-display text-3xl font-medium md:mb-8 md:text-4xl">
                  {group.label}
                </h3>
              </Reveal>
              <div className="grid gap-4 sm:grid-cols-2 sm:[&>*:last-child:nth-child(odd)]:col-span-2 md:gap-6 lg:grid-cols-3 lg:[&>*:last-child:nth-child(odd)]:col-span-1">
                {items.map((item, index) => (
                  <PackageCard key={item.name} item={item} delay={(index % 3) * 60} />
                ))}
              </div>
            </div>
          );
        })}
      </div>

      <p className="mx-auto mt-10 max-w-xl text-center text-sm leading-relaxed text-cafe/75">
        {packages.note}
      </p>
    </Section>
  );
}

import Reveal from "./Reveal";

export default function Section({ id, className = "", children }) {
  return (
    <section
      id={id}
      className={`scroll-mt-20 px-5 py-20 md:scroll-mt-24 md:px-10 md:py-28 ${className}`}
    >
      <div className="mx-auto w-full max-w-6xl">{children}</div>
    </section>
  );
}

export function SectionHeading({ overline, title, subtitle, center = true }) {
  return (
    <div
      className={`mb-12 md:mb-16 ${
        center ? "mx-auto max-w-2xl text-center" : "max-w-2xl"
      }`}
    >
      <Reveal>
        <p className="text-xs font-medium uppercase tracking-[0.3em] text-cafe/80">
          {overline}
        </p>
        <h2 className="mt-3 font-display text-4xl font-medium leading-tight md:text-5xl">
          {title}
        </h2>
      </Reveal>
      <Reveal delay={140}>
        <span
          className={`mt-6 block h-px w-16 bg-taupe ${center ? "mx-auto" : ""}`}
          aria-hidden="true"
        />
      </Reveal>
      {subtitle && (
        <Reveal delay={220}>
          <p className="mt-5 text-base leading-relaxed text-cafe/75 md:text-lg">
            {subtitle}
          </p>
        </Reveal>
      )}
    </div>
  );
}

"use client";

import { courses, whatsappLink } from "@/config";
import Reveal from "./Reveal";
import Section, { SectionHeading } from "./Section";
import ExpandingGallery from "./ExpandingGallery";
import { CheckIcon, WhatsAppIcon } from "./Icons";

function CourseCard({ card, delay }) {
  return (
    <Reveal delay={delay} className="h-full">
      <div className="flex h-full flex-col rounded-3xl border border-greige/60 bg-offwhite p-7 transition-[transform,box-shadow] duration-300 hover:-translate-y-1.5 hover:shadow-xl hover:shadow-cafe/10 md:p-8">
        <span className="inline-flex w-fit rounded-full bg-greige/60 px-3 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-cafe">
          {card.tag}
        </span>
        <h3 className="mt-4 font-display text-3xl font-medium">{card.name}</h3>
        <p className="mt-1 font-display text-lg italic text-cafe/75">
          {card.subtitle}
        </p>
        <p className="mt-3 text-base leading-relaxed text-cafe/80 md:text-sm">
          {card.description}
        </p>

        <ul className="mt-5 flex flex-col gap-2.5">
          {card.topics.map((topic) => (
            <li
              key={topic}
              className="flex items-start gap-2.5 text-sm text-cafe/80"
            >
              <CheckIcon className="mt-0.5 h-4 w-4 shrink-0 text-taupe" />
              {topic}
            </li>
          ))}
        </ul>

        <div className="mt-6 border-t border-greige/70 pt-5">
          <p className="text-xs font-semibold uppercase tracking-[0.25em] text-cafe/80">
            Bônus
          </p>
          <ul className="mt-2 flex flex-col gap-1.5">
            {card.bonus.map((bonus) => (
              <li
                key={bonus}
                className="flex items-start gap-2 text-sm text-cafe/80"
              >
                <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-taupe" aria-hidden="true" />
                {bonus}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-auto pt-6">
          <p className="font-display text-3xl font-medium">{card.price}</p>
          <p className="mt-1 text-sm text-cafe/75">{card.payment}</p>
        </div>
        <a
          href={whatsappLink(card.message)}
          target="_blank"
          rel="noopener noreferrer"
          className="btn-glass mt-5 inline-flex items-center justify-center gap-2 rounded-full px-5 py-3.5 text-sm font-medium tracking-wide"
        >
          <WhatsAppIcon className="h-4 w-4" />
          {card.cta}
        </a>
      </div>
    </Reveal>
  );
}

export default function Courses() {
  const students = courses.students;

  return (
    <Section id="cursos" className="bg-cream">
      <SectionHeading
        overline={courses.overline}
        title={courses.title}
        subtitle={courses.subtitle}
      />

      <div className="mx-auto grid w-full max-w-5xl gap-6 lg:grid-cols-2">
        {courses.cards.map((card, index) => (
          <CourseCard key={card.tag} card={card} delay={index * 120} />
        ))}
      </div>

      <p className="mt-14 text-center font-display text-xl italic text-cafe/80 md:text-2xl">
        {students.title}
      </p>
      {/* No celular: mesmo formato do "Sobre mim" (4:5, moldura taupe);
          do tablet em diante vira uma faixa larga */}
      <Reveal>
        <div className="relative mx-auto mt-8 max-w-sm md:mt-6 md:max-w-5xl">
          <div
            className="absolute -inset-3 rounded-[2.5rem] border border-taupe md:hidden"
            aria-hidden="true"
          />
          <ExpandingGallery
            photos={students.photos}
            alt="Alunas em ação"
            caption="Alunas em ação"
              className="relative aspect-[4/5] w-full md:aspect-auto md:h-[480px]"
          />
        </div>
      </Reveal>

    </Section>
  );
}

"use client";

import { useState } from "react";
import { fotoLeve, usarOriginalSeFalhar } from "@/lib/foto";

// Faixa de fotos em que a foto ativa se expande e as outras encolhem.
// A primeira começa aberta. Mouse (ou foco do teclado) troca a ativa; no toque,
// o primeiro toque expande. Com onOpen, clicar na foto já aberta chama onOpen(índice).
export default function ExpandingGallery({ photos, alt, caption, onOpen, className = "" }) {
  const [active, setActive] = useState(0);

  return (
    <div className={`flex gap-2 md:gap-3 ${className}`}>
      {photos.map((photo, index) => {
        const isActive = index === active;
        return (
          <button
            key={photo}
            type="button"
            onPointerEnter={(event) => {
              if (event.pointerType !== "touch") setActive(index);
            }}
            onFocus={() => setActive(index)}
            onClick={() => (isActive ? onOpen?.(index) : setActive(index))}
            aria-label={
              isActive && onOpen
                ? `Ampliar ${alt} — foto ${index + 1}`
                : `Mostrar ${alt} — foto ${index + 1}`
            }
            aria-pressed={onOpen ? undefined : isActive}
            className={`group relative min-w-0 basis-0 overflow-hidden rounded-2xl border border-greige/60 bg-cream transition-[flex-grow] duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] ${
              isActive ? "grow-[5]" : "grow"
            } ${isActive && onOpen ? "cursor-zoom-in" : ""}`}
          >
            <img
              src={fotoLeve(photo)}
              onError={usarOriginalSeFalhar(photo)}
              alt={`${alt} — foto ${index + 1}`}
              loading="lazy"
              decoding="async"
              draggable={false}
              className="absolute inset-0 h-full w-full object-cover object-center"
            />
            {/* Fotos fechadas ficam levemente veladas de café */}
            <span
              aria-hidden="true"
              className={`absolute inset-0 bg-cafe/25 transition-opacity duration-500 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}
            />
            {caption && (
              <span
                aria-hidden="true"
                className={`absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-cafe/85 via-cafe/40 to-transparent px-4 pb-3 pt-10 text-left transition-opacity duration-300 ${
                  isActive ? "opacity-100 delay-200" : "opacity-0"
                }`}
              >
                <span className="whitespace-nowrap font-display text-sm italic text-offwhite md:text-base">
                  {caption}
                </span>
                {onOpen && (
                  <span className="mb-0.5 hidden text-[10px] tracking-[0.25em] text-offwhite/70 md:block">
                    VER
                  </span>
                )}
              </span>
            )}
          </button>
        );
      })}
    </div>
  );
}

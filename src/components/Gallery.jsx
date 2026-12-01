"use client";

import { useRef, useState } from "react";
import { gallery } from "@/config";
import Reveal from "./Reveal";
import Section, { SectionHeading } from "./Section";
import Lightbox from "./Lightbox";
import { fotoLeve, usarOriginalSeFalhar } from "@/lib/foto";

// Grade com as primeiras fotos de cada modelo, embaralhadas como cartas:
// sobrancelhas espalhadas entre os cílios (sem formar faixas em 2, 3 ou 4
// colunas) e nunca duas fotos do mesmo modelo lado a lado. A semente é fixa,
// então a ordem é sempre a mesma: o HTML estático e o navegador concordam,
// sem fotos pulando de lugar ao carregar.
function sorteio(seed) {
  let s = seed;
  return () => {
    s = (s + 0x6d2b79f5) | 0;
    let t = Math.imul(s ^ (s >>> 15), 1 | s);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function embaralhar(list, random) {
  const out = [...list];
  for (let i = out.length - 1; i > 0; i--) {
    const j = Math.floor(random() * (i + 1));
    [out[i], out[j]] = [out[j], out[i]];
  }
  return out;
}

const ordenadas = gallery.models.flatMap((model, modelIndex) =>
  model.photos.slice(0, gallery.perModel).map((src, photoIndex) => ({
    key: src,
    src,
    model,
    modelIndex,
    photoIndex,
  }))
);

// Posições da categoria menor: espaçadas por igual, com um leve desvio sorteado.
// Aceita só se não ficarem coladas e se dividirem bem entre as colunas.
function sortearVagas(quantas, total, random) {
  const vagas = Array.from({ length: quantas }, (_, k) => {
    const base = Math.floor(((k + 0.5) * total) / quantas);
    return Math.min(total - 1, Math.max(0, base + Math.floor(random() * 3) - 1));
  });
  const separadas = vagas.every((v, k) => k === 0 || v - vagas[k - 1] >= 2);
  const espalhadas = [2, 3, 4].every((colunas) => {
    const porColuna = new Array(colunas).fill(0);
    vagas.forEach((v) => porColuna[v % colunas]++);
    return Math.max(...porColuna) <= Math.ceil(quantas / colunas);
  });
  return separadas && espalhadas ? new Set(vagas) : null;
}

function intercalar(seed) {
  const random = sorteio(seed);
  const [maior, menor] = gallery.filters
    .filter((f) => f.id !== "todos")
    .map((f) => embaralhar(ordenadas.filter((t) => t.model.category === f.id), random))
    .sort((a, b) => b.length - a.length);
  const total = maior.length + menor.length;
  const vagas = sortearVagas(menor.length, total, random);
  if (!vagas) return null;
  const lista = Array.from({ length: total }, (_, i) => (vagas.has(i) ? menor : maior).shift());
  const vizinhosIguais = lista.some((t, i) => i > 0 && t.model.id === lista[i - 1].model.id);
  return vizinhosIguais ? null : lista;
}

let tiles = null;
for (let semente = 1; !tiles && semente < 5000; semente++) tiles = intercalar(semente);
tiles ??= ordenadas;

const countOf = (filter) =>
  filter === "todos" ? tiles.length : tiles.filter((t) => t.model.category === filter).length;

export default function Gallery() {
  const [filter, setFilter] = useState("todos");
  const [hovered, setHovered] = useState(null); // { key, x, y }
  const [open, setOpen] = useState(null); // { modelIndex, photoIndex }
  const chipRefs = useRef([]);

  // Setas trocam de filtro (padrão de grupo de opções acessível)
  const onChipKey = (event) => {
    if (event.key !== "ArrowRight" && event.key !== "ArrowLeft") return;
    event.preventDefault();
    const total = gallery.filters.length;
    const at = gallery.filters.findIndex((f) => f.id === filter);
    const next = (at + (event.key === "ArrowRight" ? 1 : -1) + total) % total;
    setFilter(gallery.filters[next].id);
    chipRefs.current[next]?.focus();
  };

  const current = gallery.filters.find((f) => f.id === filter);
  const shown = countOf(filter);
  const status =
    filter === "todos"
      ? `${shown} fotos`
      : `${shown} fotos de ${current.label.toLowerCase()}`;

  let rank = 0;

  return (
    <Section id="galeria" className="bg-greige/40">
      <SectionHeading overline={gallery.overline} title={gallery.title} />

      <Reveal>
        <div className="mb-8 flex flex-col items-center gap-3 md:mb-10">
          <div
            role="radiogroup"
            aria-label="Filtrar trabalhos"
            onKeyDown={onChipKey}
            className="flex flex-wrap justify-center gap-2 md:gap-3"
          >
            {gallery.filters.map((option, index) => {
              const selected = option.id === filter;
              return (
                <button
                  key={option.id}
                  ref={(el) => (chipRefs.current[index] = el)}
                  type="button"
                  role="radio"
                  aria-checked={selected}
                  tabIndex={selected ? 0 : -1}
                  onClick={() => setFilter(option.id)}
                  className={`${
                    selected ? "btn-glass" : "btn-glass-clear"
                  } inline-flex min-h-11 items-center gap-1.5 rounded-full px-4 py-2.5 md:gap-2 md:px-5 text-sm font-medium tracking-wide`}
                >
                  {option.label}
                  <span className="tabular-nums opacity-60">{countOf(option.id)}</span>
                </button>
              );
            })}
          </div>
          <p aria-live="polite" className="text-xs tracking-wide text-cafe/80">
            {status}
          </p>
        </div>
      </Reveal>

      <div className="grid grid-cols-2 gap-3 md:grid-cols-3 md:gap-5 lg:grid-cols-4">
        {tiles.map((tile, index) => {
          const matches = filter === "todos" || tile.model.category === filter;
          const isHovered = hovered?.key === tile.key;
          const colored = matches || isHovered;
          // Fotos que acendem juntas entram em cascata, como na referência
          const delay = matches && !isHovered ? Math.min(rank++ * 70, 420) : 0;
          const x = isHovered ? hovered.x : 50;
          const y = isHovered ? hovered.y : 50;

          return (
            <Reveal key={tile.key} delay={(index % 4) * 80}>
              <button
                type="button"
                onClick={() =>
                  setOpen({ modelIndex: tile.modelIndex, photoIndex: tile.photoIndex })
                }
                onPointerEnter={(event) => {
                  if (event.pointerType === "touch") return;
                  const rect = event.currentTarget.getBoundingClientRect();
                  setHovered({
                    key: tile.key,
                    x: ((event.clientX - rect.left) / rect.width) * 100,
                    y: ((event.clientY - rect.top) / rect.height) * 100,
                  });
                }}
                onPointerLeave={() =>
                  setHovered((h) => (h?.key === tile.key ? null : h))
                }
                onFocus={(event) => {
                  // Só o foco pelo teclado destaca a foto. Toque e volta do foco
                  // depois de fechar a ampliada não deixam a foto colorida.
                  if (event.currentTarget.matches(":focus-visible")) {
                    setHovered({ key: tile.key, x: 50, y: 50 });
                  }
                }}
                onBlur={() => setHovered((h) => (h?.key === tile.key ? null : h))}
                aria-label={`Ampliar ${tile.model.name}, foto ${tile.photoIndex + 1}`}
                className="group relative block aspect-[4/5] w-full overflow-hidden rounded-2xl border border-greige/60 bg-cream transition-[opacity,scale] duration-500 ease-out active:scale-[0.98]"
                style={{
                  opacity: colored ? 1 : 0.42,
                  scale: colored ? "1" : "0.97",
                }}
              >
                {/* Base em preto e branco; por cima, a mesma foto colorida
                    "floresce" num círculo a partir do ponteiro */}
                <img
                  src={fotoLeve(tile.src)}
                  onError={usarOriginalSeFalhar(tile.src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover grayscale"
                />
                <img
                  src={fotoLeve(tile.src)}
                  onError={usarOriginalSeFalhar(tile.src)}
                  alt=""
                  loading="lazy"
                  decoding="async"
                  draggable={false}
                  className="absolute inset-0 h-full w-full object-cover"
                  style={{
                    clipPath: `circle(${colored ? 150 : 0}% at ${x}% ${y}%)`,
                    transition: colored
                      ? `clip-path 750ms cubic-bezier(0.22, 0.8, 0.2, 1) ${delay}ms`
                      : "clip-path 410ms cubic-bezier(0.4, 0, 1, 1)",
                  }}
                />
                <span
                  className="absolute inset-x-0 bottom-0 flex items-end justify-between bg-gradient-to-t from-cafe/85 via-cafe/40 to-transparent px-3 pb-3 pt-10 text-left transition-opacity duration-300 md:px-4"
                  style={{ opacity: colored ? 1 : 0 }}
                >
                  <span className="font-display text-sm italic text-offwhite md:text-base">
                    {tile.model.name}
                  </span>
                  <span className="mb-0.5 hidden text-[10px] tracking-[0.25em] text-offwhite/70 transition-all duration-300 md:block md:translate-x-1.5 md:opacity-0 md:group-hover:translate-x-0 md:group-hover:opacity-100">
                    VER
                  </span>
                </span>
              </button>
            </Reveal>
          );
        })}
      </div>

      {open !== null && (
        <Lightbox
          photos={gallery.models[open.modelIndex].photos}
          name={gallery.models[open.modelIndex].name}
          start={open.photoIndex}
          onClose={() => setOpen(null)}
        />
      )}
    </Section>
  );
}

import { Fragment } from "react";

// Título do topo: cada palavra entra em sequência só com CSS (classe enter-word),
// então aparece mesmo antes do JavaScript carregar.
export default function AnimatedWords({ text, accentWord, startDelay = 100 }) {
  const words = text.split(" ");

  return (
    <>
      {words.map((word, i) => {
        const isAccent =
          !!accentWord && word.replace(/[^\p{L}\p{M}]/gu, "") === accentWord;
        return (
          <Fragment key={`${word}-${i}`}>
            <span
              className="enter-word"
              style={{ "--d": `${startDelay + i * 65}ms` }}
            >
              {isAccent ? (
                <em className="relative inline-block font-medium">
                  {word}
                  <svg
                    viewBox="0 0 120 10"
                    preserveAspectRatio="none"
                    aria-hidden="true"
                    className="absolute -bottom-[0.14em] left-0 h-[0.14em] w-full"
                  >
                    <path
                      d="M2 7 Q 30 2 60 6 T 118 5"
                      fill="none"
                      strokeLinecap="round"
                      strokeWidth="2.5"
                      vectorEffect="non-scaling-stroke"
                      pathLength="1"
                      className="draw-line stroke-taupe"
                    />
                  </svg>
                </em>
              ) : (
                word
              )}
            </span>
            {i < words.length - 1 ? " " : null}
          </Fragment>
        );
      })}
    </>
  );
}

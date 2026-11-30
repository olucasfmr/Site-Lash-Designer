// Gera versões leves (WebP, até 800 px de largura) de todas as fotos de
// public/fotos em public/fotos/_otimizadas, mantendo a mesma estrutura de pastas.
// Roda sozinho antes de "npm run dev" e "npm run build" (predev / prebuild).
// As fotos originais não são alteradas: o visualizador ampliado continua usando elas.
import { readdir, stat, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const ORIGEM = path.resolve("public/fotos");
const DESTINO = path.join(ORIGEM, "_otimizadas");
const LARGURA = 800;
const QUALIDADE = 74;

async function* listar(pasta) {
  for (const item of await readdir(pasta, { withFileTypes: true })) {
    const caminho = path.join(pasta, item.name);
    if (item.isDirectory()) {
      if (caminho !== DESTINO) yield* listar(caminho);
    } else if (/\.(jpe?g|png)$/i.test(item.name)) {
      yield caminho;
    }
  }
}

let geradas = 0;
let antes = 0;
let depois = 0;

for await (const original of listar(ORIGEM)) {
  const relativo = path.relative(ORIGEM, original).replace(/\.(jpe?g|png)$/i, ".webp");
  const saida = path.join(DESTINO, relativo);
  const infoOriginal = await stat(original);
  const infoSaida = await stat(saida).catch(() => null);
  if (infoSaida && infoSaida.mtimeMs >= infoOriginal.mtimeMs) continue;

  await mkdir(path.dirname(saida), { recursive: true });
  await sharp(original)
    .rotate()
    .resize({ width: LARGURA, withoutEnlargement: true })
    .webp({ quality: QUALIDADE })
    .toFile(saida);

  geradas += 1;
  antes += infoOriginal.size;
  depois += (await stat(saida)).size;
}

if (geradas) {
  const kb = (n) => `${Math.round(n / 1024)} KB`;
  console.log(`Fotos otimizadas: ${geradas} (${kb(antes)} -> ${kb(depois)})`);
} else {
  console.log("Fotos otimizadas: nada novo para gerar.");
}

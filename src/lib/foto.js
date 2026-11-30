// Caminho da versão leve gerada por scripts/otimizar-fotos.mjs.
// "/fotos/trabalhos/fox-eyes/1.jpeg" -> "/fotos/_otimizadas/trabalhos/fox-eyes/1.webp"
export function fotoLeve(src) {
  return src
    .replace(/^\/fotos\//, "/fotos/_otimizadas/")
    .replace(/\.(jpe?g|png)$/i, ".webp");
}

// Se a versão leve ainda não existir (foto recém-adicionada com o servidor
// já rodando), cai para a foto original em vez de mostrar imagem quebrada.
export function usarOriginalSeFalhar(original) {
  return (event) => {
    const img = event.currentTarget;
    if (img.dataset.original) return;
    img.dataset.original = "1";
    img.src = original;
  };
}

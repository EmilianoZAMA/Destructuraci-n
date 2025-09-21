const deck = [5, 4, 7, 10];
const chosen = [5, 4];
const disregarded = [7, 10];

function swapNamedPile(piles) {
  if (
    typeof piles !== 'object' ||
    piles === null ||
    !('chosen' in piles) ||
    !('disregarded' in piles)
  ) {
    // Si no es un objeto o no tiene ambas propiedades, regresamos 'undefined' y explicamos el motivo
    // Esto ayuda a evitar errores si se llama la función con datos incorrectos
    return undefined;
  }
  let { chosen, disregarded } = piles;
  [chosen, disregarded] = [disregarded, chosen];
  return { chosen, disregarded };
};
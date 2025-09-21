const deck = [5, 4, 7, 10];
const chosen = [5, 4];
const disregarded = [7, 10];

function pickNamedPile(piles) {
  if (typeof piles !== 'object' || piles === null || !('chosen' in piles)) {
    return undefined;
  }
  const newDeck = piles;
  return newDeck.chosen;
}

pickNamedPile({chosen, disregarded });
// => [5, 4]
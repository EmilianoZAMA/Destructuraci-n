const deck = [10, 7];

function swapTwoCards(deck) {
  if (!Array.isArray(deck) || deck.length < 2) { //Dice si no esta definido o no es un array
    return undefined;
  }
  let [a, b] = deck;
  [a, b] = [b, a];
  return [a,b];
}

swapTwoCards(deck);
// => [7, 10]
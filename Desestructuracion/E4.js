const deck = [2, 6, 10];

function shiftThreeCardsAround(deck) {
  if (!Array.isArray(deck) || deck.length < 3) { //Dice si no esta definido o no es un array
    return undefined;
  }
  let [a,b,c] = deck;
  [a,b,c] = [b,c,a];
  return [a,b,c];
  };

shiftThreeCardsAround(deck);
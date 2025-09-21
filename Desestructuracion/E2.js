const deck = [3, 2, 10, 6, 7];

function getSecondCard(deck) {
  if (!Array.isArray(deck) || deck.length < 2) { //Dice si no esta definido o no es un array
    return undefined;
  }
  const [first, second] = deck; //Desestructuracion para obtener el primer elemento
  return second;
}

console.log(getSecondCard(deck));
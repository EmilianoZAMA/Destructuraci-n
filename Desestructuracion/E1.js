const deck = [5, 9, 7, 1, 8];

function getFirstCard(deck) {
  if (!Array.isArray(deck) || deck.length === 0) { //Dice si no esta definido o no es un array
    return undefined;
  }
  const [first] = deck; //Desestructuracion para obtener el primer elemento
  return first;
}

console.log(getFirstCard(deck));
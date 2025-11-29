class Card {
  sign;
  value;
  constructor(sign, value) {
    this.sign = sign;
    this.value = value;
  }

  getCard() {
    return this.sign + this.value;
  }
}

let allCards = [];

let cardsValues = [2, 3, 4, 5, 6, 7, 8, 9, 10, "jack", "queen", "king", "ace"];
let signs = ["clubs", "diamonds", "hearts", "spades"];

signs.forEach((sign) => {
  cardsValues.forEach((value) => {
    allCards.push(new Card(sign, value));
  });
});

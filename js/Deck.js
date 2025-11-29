class Deck {
  cards;
  cardCopy;
  constructor(cards) {
    this.cards = cards;
    // this.cardCopy = [...this.cards];
    this.cardCopy = [].concat(this.cards);
  }
  fiveRandomCards() {
    let fiveRandomCards = [];
    if (this.cards.length < 6) {
      // if (this.cards.length < 5) {  logicnije je 5
      this.cards = [].concat(this.cardCopy);
    }
    for (let i = 0; i < 5; i++) {
      let rand = Math.floor(Math.random() * this.cards.length);
      fiveRandomCards.push(this.cards[rand]);
      this.cards.splice(rand, 1);
    }
    return fiveRandomCards;
  }
}

let deck = new Deck(allCards);

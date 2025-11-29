class Wins {
  constructor(finalCards) {
    this.finalCards = finalCards;
    //High Cards
    this.allJacks = this.finalCards.filter((e) => e.value === "jack");
    this.allQueens = this.finalCards.filter((e) => e.value === "queen");
    this.allKings = this.finalCards.filter((e) => e.value === "king");
    this.allAces = this.finalCards.filter((e) => e.value === "ace");
    // All Numbers
    this.all10 = this.finalCards.filter((e) => e.value === 10);
    this.all9 = this.finalCards.filter((e) => e.value === 9);
    this.all8 = this.finalCards.filter((e) => e.value === 8);
    this.all7 = this.finalCards.filter((e) => e.value === 7);
    this.all6 = this.finalCards.filter((e) => e.value === 6);
    this.all5 = this.finalCards.filter((e) => e.value === 5);
    this.all4 = this.finalCards.filter((e) => e.value === 4);
    this.all3 = this.finalCards.filter((e) => e.value === 3);
    this.all2 = this.finalCards.filter((e) => e.value === 2);

    this.all = [
      this.allAces,
      this.allKings,
      this.allQueens,
      this.allJacks,
      this.all10,
      this.all9,
      this.all8,
      this.all7,
      this.all6,
      this.all5,
      this.all4,
      this.all3,
      this.all2,
    ];

    this.winCards = [];
  }
  royalFlush() {
    if (this.sameSign() && this.highStraight()) {
      this.winCards = this.finalCards;
      return true;
    }
  }

  straightFlush() {
    if (this.sameSign() && this.straight()) {
      this.winCards = this.finalCards;
      return true;
    }
  }

  poker() {
    for (let i = 0; i < this.all.length; i++) {
      const arr = this.all[i];
      if (arr.length === 4) {
        this.winCards = arr;
        return true;
      }
    }
  }

  fullHouse() {
    for (let i = 0; i < this.all.length; i++) {
      const oneSignArr = this.all[i];
      if (oneSignArr.length === 3) {
        for (let j = 0; j < this.all.length; j++) {
          if (i === j) {
            continue;
          }
          const againOneSignArr = this.all[j];
          if (againOneSignArr.length === 2) {
            // this.winCards=[...oneSignArr,...againOneSignArr];
            // this.winCards = oneSignArr.concat(againOneSignArr);
            this.winCards = [].concat(oneSignArr, againOneSignArr);
            // this.winCards=[].concat(oneSignArr).concat(againOneSignArr);
            // this.winCards= [oneSignArr,oneSignArr];   MORA flat() !!! sranje
            return true;
          }
        }
      }
    }
  }

  straight() {
    let found = false;
    let straights = [
      ["ace", 1, 2, 3, 4],
      [2, 3, 4, 5, 6],
      [3, 4, 5, 6, 7],
      [4, 5, 6, 7, 8],
      [5, 6, 7, 8, 9],
      [6, 7, 8, 9, 10],
      [7, 8, 9, 10, "jack"],
      [8, 9, 10, "jack", "queen"],
      [9, 10, "jack", "queen", "king"],
    ];
    straights.forEach((straight) => {
      let sortedStraight = straight.sort();
      let sortedFinalCards = this.finalCards.map((e) => e.value).sort();

      if (
        sortedStraight[0] === sortedFinalCards[0] &&
        sortedStraight[1] === sortedFinalCards[1] &&
        sortedStraight[2] === sortedFinalCards[2] &&
        sortedStraight[3] === sortedFinalCards[3] &&
        sortedStraight[4] === sortedFinalCards[4]
      ) {
        found = true;
        this.winCards = this.finalCards;
        return found;
      }
    });
    return found;
  }

  highStraight() {
    return (
      this.all10.length === 1 &&
      this.allJacks.length === 1 &&
      this.allQueens.length === 1 &&
      this.allKings.length === 1 &&
      this.allAces.length === 1
    );
  }

  threeOfAKind() {
    for (let i = 0; i < this.all.length; i++) {
      const arr = this.all[i];
      if (arr.length === 3) {
        this.winCards = arr;
        return true;
      }
    }
  }
  twoPairs() {
    for (let i = 0; i < this.all.length; i++) {
      const oneSignArr = this.all[i];
      if (oneSignArr.length === 2) {
        for (let j = 0; j < this.all.length; j++) {
          if (i === j) {
            continue;
          }
          const againOneSignArr = this.all[j];
          if (againOneSignArr.length === 2) {
            // this.winCards=[...oneSignArr,...againOneSignArr];
            // this.winCards = oneSignArr.concat(againOneSignArr);
            this.winCards = [].concat(oneSignArr, againOneSignArr);
            // this.winCards=[].concat(oneSignArr).concat(againOneSignArr);
            // this.winCards= [oneSignArr,oneSignArr];   MORA flat() !!! sranje
            return true;
          }
        }
      }
    }
  }

  jacksOrBetter() {
    let highCards = [
      this.allJacks,
      this.allQueens,
      this.allKings,
      this.allAces,
    ];
    for (let i = 0; i < highCards.length; i++) {
      const arr = highCards[i];
      if (arr.length === 2) {
        this.winCards = arr;
        return true;
      }
    }
    return false;
  }
  sameSign() {
    // return (
    // this.finalCards[0].sign === this.finalCards[1].sign &&
    // this.finalCards[0].sign === this.finalCards[2].sign &&
    // this.finalCards[0].sign === this.finalCards[3].sign &&
    // this.finalCards[0].sign === this.finalCards[4].sign
    // );
    let first = this.finalCards[0].sign;
    return this.finalCards.every((card) => card.sign === first);
  }
}

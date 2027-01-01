// The braces were read as a block body, so wrap the object in parentheses.
const makePet = (name) => ({ name: name });

// A block body needs return; a concise body returns by itself.
const ageInMonths = (years) => years * 12;

const desk = {
  clinic: "Paws",
  ring: function (pet) {
    // A regular callback lost this. The arrow uses ring's this.
    setTimeout(() => {
      console.log(this.clinic + " is ready for " + pet);
    }, 100);
  },
};

console.log(makePet("Miso"));
console.log(ageInMonths(3));
desk.ring("Miso");

const isOpen = (hour) => hour >= 7 && hour < 15;

const cupLabel = (drink, size) => size + " " + drink;

const keepInRange = (cups) => {
  if (cups < 0) return 0;
  if (cups > 10) return 10;
  return cups;
};

const newOrder = (drink) => ({ drink: drink, ready: false });

const welcome = () => "What can I get you?";

console.log(isOpen(9), cupLabel("latte", "small"));
console.log(keepInRange(14), newOrder("mocha"), welcome());

const original = {
  name: "Ivy",
  address: { city: "Ely", zip: "CB7" },
  badges: ["new"],
};

// The spread goes first, and each nested level that changes gets its own copy.
const updated = {
  ...original,
  address: { ...original.address, city: "York" },
  badges: [...original.badges, "gold"],
};

console.log(original.address.city, original.badges.length);
console.log(updated.address.city, updated.address.zip, updated.badges);

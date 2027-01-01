const member = { name: "Ada", plan: { level: "basic" }, visits: 0 };
const guest = { name: "Kit" };

const show = (person) => {
  // A person is an object, so it is unpacked by name with braces.
  const { name, visits = 5 } = person;
  // A guest has no plan, so plan needs a default object.
  // The level also needs its own fallback.
  const { plan: { level = "none" } = {} } = person;
  return name + " " + level + " " + visits;
};

console.log(show(member));
console.log(show(guest));

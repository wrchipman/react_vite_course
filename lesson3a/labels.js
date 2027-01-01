const label = ({
  id: code,
  to: { name = "Front desk", town = "unknown" } = {},
  weight = 1,
}) => code + " " + name + ", " + town + ", " + weight + " kg";

console.log(label({ id: "A7", to: { name: "Lee", town: "Bath" }, weight: 3 }));
console.log(label({ id: "B2" }));

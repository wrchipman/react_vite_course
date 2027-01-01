import { createElement } from "react";

const pet = { name: "Biscuit", kind: "Rabbit", vaccinated: true };

export default function PetCard() {
  return createElement(
    "div",
    { className: "pet-card" },
    createElement("h2", null, pet.name),
    createElement("p", null, pet.kind),
    createElement("p", null, pet.vaccinated ? "Vaccinated" : "Due"),
  );
}

import { createElement } from "react";

const handleAddClick = () => {
  console.log("Add clicked");
};

const watchlistShell = createElement(
  "div",
  { className: "watchlist-shell" },
  createElement("h1", null, "My Watchlist"),
  createElement("p", null, "No movies yet."),
  createElement("button", { onClick: handleAddClick }, "Add Movie"),
);

export default function Scratch() {
  return watchlistShell;
}

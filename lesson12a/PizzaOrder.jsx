import { useState } from "react";

const PRICES = { small: 8, medium: 11, large: 14 };
const CHEESE = 2;

function PizzaOrder() {
  const [size, setSize] = useState("small");
  const [quantity, setQuantity] = useState("1");
  const [extraCheese, setExtraCheese] = useState(false);
  const total =
    (PRICES[size] + (extraCheese ? CHEESE : 0)) * Number(quantity);

  return (
    <form>
      <select value={size} onChange={(e) => setSize(e.target.value)}>
        <option value="small">Small</option>
        <option value="medium">Medium</option>
        <option value="large">Large</option>
      </select>
      <select value={quantity} onChange={(e) => setQuantity(e.target.value)}>
        <option value="1">1</option>
        <option value="2">2</option>
        <option value="3">3</option>
      </select>
      <label>
        <input
          type="checkbox"
          checked={extraCheese}
          onChange={(e) => setExtraCheese(e.target.checked)}
        />
        Extra cheese
      </label>
      <p>Total: ${total}</p>
    </form>
  );
}

export default PizzaOrder;

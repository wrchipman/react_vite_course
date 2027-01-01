const loaf = { name: "Rye", price: 4, count: 3, soldOut: false };

export default function BakeryLabel() {
  const total = loaf.price * loaf.count;

  return (
    <>
      <h2 style={{ color: "saddlebrown" }}>{loaf.name.toUpperCase()}</h2>
      <p>Total: ${total}</p>
      <p>In stock: {loaf.soldOut ? "no" : "yes"}</p>
    </>
  );
}

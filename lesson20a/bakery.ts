interface Order {
  item: string;
  minutes: number;
}

function bake(item: string, minutes: number): Promise<string> {
  return new Promise((resolve, reject) => {
    if (minutes <= 0) {
      reject(new Error(`Cannot bake ${item}`));
      return;
    }
    setTimeout(() => resolve(item), minutes * 100);
  });
}

async function serve(orders: Order[]) {
  try {
    const names = await Promise.all(
      orders.map((order) => bake(order.item, order.minutes)),
    );
    console.log(`Ready: ${names.join(", ")}`);
  } catch {
    console.log("Order failed");
  }
}

const orders = [
  { item: "bread", minutes: 3 },
  { item: "bun", minutes: 1 },
];

serve(orders);
serve([...orders, { item: "cake", minutes: 0 }]);

export {};

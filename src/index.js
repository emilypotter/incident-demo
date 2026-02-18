import { calculateTotal } from "./pricing.js";

const order = {
  items: [
    { sku: "alpha", price: 120, quantity: 1 },
    { sku: "beta", price: 80, quantity: 2 },
  ],
  discountPercent: 10,
};

const total = calculateTotal(order);
console.log(`Total charge: $${total.toFixed(2)}`);

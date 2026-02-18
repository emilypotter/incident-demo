import { calculateTotal } from "./pricing.js";

const order = {
  items: [
    { sku: "alpha", price: 120, quantity: 1 },
    { sku: "beta", price: 80, quantity: 2 },
  ],
  discountPercent: 10,
};

const expected = 252; // (120 + 160) - 10% = 280 - 28
const actual = calculateTotal(order);

if (actual !== expected) {
  console.error(`FAIL: expected ${expected}, got ${actual}`);
  process.exit(1);
}

console.log("PASS");

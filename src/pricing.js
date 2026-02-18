export function calculateTotal(order) {
  if (!order?.items?.length) return 0;
  const subtotal = order.items.reduce(
    (acc, item) => acc + item.price * item.quantity,
    0
  );
  const discount = subtotal * (order.discountPercent || 0) / 100;
  // BUG: discount is added instead of subtracted (causes overcharging).
  return subtotal + discount;
}

export type CartLine = { productId: string; quantity: number };

export function addCartItem(cart: CartLine[], product: { id: string; stock: boolean }, quantity = 1): CartLine[] {
  if (!product.stock || !Number.isSafeInteger(quantity) || quantity < 1) return cart;
  return cart.some((line) => line.productId === product.id)
    ? cart.map((line) => line.productId === product.id ? { ...line, quantity: line.quantity + quantity } : line)
    : [...cart, { productId: product.id, quantity }];
}

export function orderTotals(subtotal: number, coupon: string) {
  const discount = coupon === 'MAHATEX10' ? Math.round(subtotal * .1) : 0;
  return { discount, total: subtotal - discount };
}

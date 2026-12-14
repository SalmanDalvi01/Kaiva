export function getDisplayPrice(product) {

  if (product.category === "smartphones") {
    return Math.round(product.price * 180);
  }

  if (product.category === "laptops") {
    return Math.round(product.price * 150);
  }

  if (product.category === "tablets") {
    return Math.round(product.price * 130);
  }

  if (product.category === "mobile-accessories") {
    return Math.round(product.price * 25);
  }

  return Math.round(product.price * 100);
}
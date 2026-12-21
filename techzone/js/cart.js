function getCart() {
  return JSON.parse(localStorage.getItem("cart")) || [];
}

function saveCart(cart) {
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
}

function addToCart(id) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.id === id; });

  if (item) {
    item.qty++;
  } else {
    cart.push({ id: id, qty: 1 });
  }
  saveCart(cart);
}

function updateCartCount() {
  let count = 0;
  getCart().forEach(function (i) { count += i.qty; });
  document.getElementById("cartCount").textContent = count;
}

function formatPrice(price) {
  return price.toLocaleString("en-US") + " EGP";
}

updateCartCount();
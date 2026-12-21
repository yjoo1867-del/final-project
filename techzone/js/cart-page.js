const cartItems = document.getElementById("cartItems");

function showCart() {
  const cart = getCart();
  let total = 0;
  let count = 0;

  cartItems.innerHTML = "";
  document.getElementById("emptyCart").classList.toggle("d-none", cart.length > 0);
  document.getElementById("cartContent").classList.toggle("d-none", cart.length === 0);

  cart.forEach(function (item) {
    const p = products.find(function (x) { return x.id === item.id; });
    total += p.price * item.qty;
    count += item.qty;

    cartItems.innerHTML += `
      <tr>
        <td>
          <div class="d-flex align-items-center gap-3">
            <div class="cart-image">
  ${p.image ? `<img src="${p.image}" alt="${p.name}" class="w-100 h-100 object-fit-contain">` : p.name}
</div>
            <div>
              <b>${p.name}</b>
              <div class="text-secondary">${p.category}</div>
            </div>
          </div>
        </td>
        <td class="text-nowrap">${formatPrice(p.price)}</td>
        <td class="text-nowrap">
          <button class="btn btn-outline-light btn-sm" onclick="changeQty(${p.id}, -1)">-</button>
          <span class="mx-2">${item.qty}</span>
          <button class="btn btn-outline-light btn-sm" onclick="changeQty(${p.id}, 1)">+</button>
        </td>
        <td class="red fw-bold text-nowrap">${formatPrice(p.price * item.qty)}</td>
        <td>
          <button class="btn btn-red btn-sm" onclick="removeItem(${p.id})"><i class="bi bi-trash"></i></button>
        </td>
      </tr>`;
  });

  document.getElementById("items").textContent = count;
  document.getElementById("total").textContent = formatPrice(total);
}

function changeQty(id, amount) {
  const cart = getCart();
  const item = cart.find(function (i) { return i.id === id; });
  item.qty += amount;

  if (item.qty < 1) {
    removeItem(id);
  } else {
    saveCart(cart);
    showCart();
  }
}

function removeItem(id) {
  saveCart(getCart().filter(function (i) { return i.id !== id; }));
  showCart();
}

document.getElementById("clearCart").addEventListener("click", function () {
  saveCart([]);
  showCart();
});

document.getElementById("search").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    location.href = "index.html?search=" + encodeURIComponent(e.target.value);
  }
});

showCart();
const id = Number(new URLSearchParams(location.search).get("id"));
const p = products.find(function (x) { return x.id === id; });
const details = document.getElementById("details");

if (p) {
  details.innerHTML = `
    <div class="col-md-6">
      <div class="details-image rounded-4 d-flex justify-content-center align-items-center">
  ${p.image ? `<img src="${p.image}" alt="${p.name}" class="w-100 h-100 object-fit-contain">` : p.name}
</div>
    </div>
    <div class="col-md-6">
      <span class="badge text-bg-secondary">${p.category}</span>
      <h1 class="fw-bold mt-2">${p.name}</h1>
      <p class="text-secondary">Brand: ${p.brand} • <span class="star">★ ${p.rating}</span></p>
      <h2 class="red fw-bold mb-3">${formatPrice(p.price)}</h2>
      <p class="fs-5">${p.description || ""}</p>
      <span class="badge ${p.inStock ? "in-stock" : "text-bg-secondary"}">${p.inStock ? "In Stock" : "Out of Stock"}</span>
      <div>
        <button class="btn btn-main btn-lg px-5 mt-3" onclick="addToCart(${p.id})" ${p.inStock ? "" : "disabled"}>
          <i class="bi bi-cart-plus"></i> Add to Cart
        </button>
      </div>
    </div>`;
} else {
  details.innerHTML = "<p>Product not found.</p>";
}

document.getElementById("search").addEventListener("keydown", function (e) {
  if (e.key === "Enter") {
    location.href = "index.html?search=" + encodeURIComponent(e.target.value);
  }
});
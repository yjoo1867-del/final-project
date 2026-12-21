const productsBox = document.getElementById("products");
const searchInput = document.getElementById("search");
const filterButtons = document.querySelectorAll(".filter");
let category = "All";

function showProducts() {
  const text = searchInput.value.toLowerCase();
  const list = products.filter(function (p) {
    return (category === "All" || p.category === category) &&
      p.name.toLowerCase().includes(text);
  });

  productsBox.innerHTML = "";

  list.forEach(function (p) {
    productsBox.innerHTML += `
      <div class="col-12 col-md-6 col-lg-3">
        <div class="card h-100">
                    <div class="image-box d-flex justify-content-center align-items-center">
            ${p.image ? `<img src="${p.image}" alt="${p.name}" class="w-100 h-100 object-fit-contain">` : p.name}
          </div>
          <div class="card-body d-flex flex-column">
            <div class="d-flex justify-content-between mb-2">
              <span class="badge text-bg-secondary">${p.category}</span>
              <small class="star">★ ${p.rating}</small>
            </div>
            <h6 class="fw-bold">${p.name}</h6>
            <small class="text-secondary">${p.brand}</small>
            <h5 class="red fw-bold mt-auto pt-3">${formatPrice(p.price)}</h5>
            <button class="btn btn-main mb-2" onclick="addToCart(${p.id})" ${p.inStock ? "" : "disabled"}>
              ${p.inStock ? '<i class="bi bi-cart3"></i> Add to Cart' : "Out of Stock"}
            </button>
            <a href="product.html?id=${p.id}" class="btn btn-outline-light">View Details</a>
          </div>
        </div>
      </div>`;
  });

  document.getElementById("count").textContent = "Showing " + list.length + " products";
}

searchInput.addEventListener("input", showProducts);

filterButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    filterButtons.forEach(function (b) { b.classList.remove("active"); });
    button.classList.add("active");
    category = button.dataset.category;
    showProducts();
  });
});

searchInput.value = new URLSearchParams(location.search).get("search") || "";

showProducts();
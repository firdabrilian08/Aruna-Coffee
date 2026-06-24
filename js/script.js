// Toggle class active untuk hamburger menu
const navbarNav = document.querySelector(".navbar-nav");
// ketika hamburger menu diklik
document.querySelector("#hamburger-menu").onclick = () => {
  navbarNav.classList.toggle("active");
};

// Toggle class active untuk search form
const searchForm = document.querySelector(".search-form");
const searchBox = document.querySelector("#search-box");

document.querySelector("#search-button").onclick = (e) => {
  searchForm.classList.toggle("active");
  searchBox.focus();
  e.preventDefault();
};

// Toggle class active untuk shopping cart
const shoppingCart = document.querySelector(".shopping-cart");

document.querySelector("#shopping-cart-button").onclick = (e) => {
  e.preventDefault();
  shoppingCart.classList.toggle("active");
};

// Klik di luar elemen
const hm = document.querySelector("#hamburger-menu");
const sb = document.querySelector("#search-button");
const sc = document.querySelector("#shopping-cart-button");
document.addEventListener("click", function (e) {
  if (!hm.contains(e.target) && !navbarNav.contains(e.target)) {
    navbarNav.classList.remove("active");
  }
  if (!sb.contains(e.target) && !searchForm.contains(e.target)) {
    searchForm.classList.remove("active");
  }
  if (!sc.contains(e.target) && !shoppingCart.contains(e.target)) {
    shoppingCart.classList.remove("active");
  }
});
// Modal Box
const itemDetailModal = document.querySelector("#item-detail-modal");
const itemDetailButtons = document.querySelectorAll(".item-detail-button");
const modalImg = document.querySelector("#modal-img");
const modalTitle = document.querySelector("#modal-title");
const modalDesc = document.querySelector("#modal-desc");
const modalPrice = document.querySelector("#modal-price");
let currentProduct = null;

document.addEventListener("click", (e) => {
  const btn = e.target.closest(".item-detail-button");

  if (!btn) return;

  e.preventDefault();

  currentProduct = {
    name: btn.dataset.name,
  };

  modalImg.src = btn.dataset.image;
  modalTitle.textContent = btn.dataset.name;
  modalDesc.textContent = btn.dataset.desc;
  modalPrice.textContent = btn.dataset.price;

  itemDetailModal.style.display = "flex";
});

// klik tombol close
document.querySelector(".modal .close-icon").onclick = (e) => {
  itemDetailModal.style.display = "none";
  e.preventDefault();
};

// klik di luar modal
window.onclick = (e) => {
  if (e.target === itemDetailModal) {
    itemDetailModal.style.display = "none";
  }
};

searchBox.addEventListener("keydown", (e) => {
  if (e.key !== "Enter") return;

  e.preventDefault();

  const keyword = searchBox.value.toLowerCase().trim();

  const products = document.querySelectorAll(".product-card");

  let found = false;

  products.forEach((product) => {
    const name = product.querySelector("h3").textContent.toLowerCase();

    if (name.includes(keyword)) {
      found = true;

      product.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });

      product.classList.add("highlight-product");

      setTimeout(() => {
        product.classList.remove("highlight-product");
      }, 2000);
    }
  });

  if (!found) {
    alert("Produk tidak ditemukan");
  }
});
document.querySelector("#modal-add-cart").addEventListener("click", (e) => {
  e.preventDefault();

  if (!currentProduct) return;

  const products = Alpine.store("cart");

  const item = Alpine.raw(
    Alpine.$data(document.querySelector('[x-data="products"]')),
  ).items.find((p) => p.name === currentProduct.name);

  if (item) {
    products.add(item);
  }
});

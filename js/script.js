// Ambil data keranjang dari localStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

/* ==================== KERANJANG ==================== */

// Update icon jumlah keranjang
function updateCartCount() {
  const cartCount = document.getElementById("cart-count");
  if (cartCount) {
    let totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    cartCount.textContent = totalItems;
  }
}

// Tambah produk ke keranjang
function addToCart(productName, price) {
  let existing = cart.find(item => item.name === productName);
  if (existing) {
    existing.qty++;
  } else {
    cart.push({ name: productName, price: price, qty: 1 });
  }
  localStorage.setItem("cart", JSON.stringify(cart));
  updateCartCount();
  alert(productName + " berhasil ditambahkan ke keranjang!");
}

// Hapus produk dari keranjang
function removeFromCart(productName) {
  cart = cart.filter(item => item.name !== productName);
  localStorage.setItem("cart", JSON.stringify(cart));
  renderCart();
  updateCartCount();
}

// Tampilkan isi keranjang
function renderCart() {
  const tableBody = document.querySelector("#cart-table tbody");
  const cartTotal = document.getElementById("cart-total");

  if (tableBody) {
    tableBody.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      let row = document.createElement("tr");
      let itemTotal = item.price * item.qty;
      total += itemTotal;

      row.innerHTML = `
        <td>${item.name}</td>
        <td>Rp ${item.price.toLocaleString()}</td>
        <td>${item.qty}</td>
        <td>Rp ${itemTotal.toLocaleString()}</td>
        <td><button class="btn remove" onclick="removeFromCart('${item.name}')">Hapus</button></td>
      `;
      tableBody.appendChild(row);
    });

    cartTotal.textContent = total.toLocaleString();
  }
}

/* ==================== CHECKOUT ==================== */

// Tampilkan ringkasan checkout
function renderCheckout() {
  const tableBody = document.querySelector("#checkout-table tbody");
  const checkoutTotal = document.getElementById("checkout-total");

  if (tableBody) {
    tableBody.innerHTML = "";
    let total = 0;

    cart.forEach(item => {
      let row = document.createElement("tr");
      let itemTotal = item.price * item.qty;
      total += itemTotal;

      row.innerHTML = `
        <td>${item.name}</td>
        <td>Rp ${item.price.toLocaleString()}</td>
        <td>${item.qty}</td>
        <td>Rp ${itemTotal.toLocaleString()}</td>
      `;
      tableBody.appendChild(row);
    });

    checkoutTotal.textContent = total.toLocaleString();
  }
}

/* ==================== EVENT LISTENER ==================== */
document.addEventListener("DOMContentLoaded", () => {
  updateCartCount();

  // Tambah ke keranjang (produk detail)
  const addButtons = document.querySelectorAll(".add-to-cart");
  addButtons.forEach(btn => {
    btn.addEventListener("click", () => {
      let name = btn.getAttribute("data-product");
      let price = parseInt(btn.getAttribute("data-price"));
      addToCart(name, price);
    });
  });

  // Cart page
  if (window.location.pathname.includes("cart.html")) {
    renderCart();
    const checkoutBtn = document.querySelector(".checkout");
    if (checkoutBtn) {
      checkoutBtn.addEventListener("click", () => {
        window.location.href = "checkout.html";
      });
    }
  }

  // Checkout page
  if (window.location.pathname.includes("checkout.html")) {
    renderCheckout();

    const checkoutForm = document.getElementById("checkout-form");
    checkoutForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const phone = document.getElementById("phone").value;
      const address = document.getElementById("address").value;
      const payment = document.getElementById("payment").value;

      if (!payment) {
        alert("Silakan pilih metode pembayaran!");
        return;
      }

      alert(
        `Terima kasih ${name}! Pesananmu sedang diproses.\n\n` +
        `📞 Telp: ${phone}\n` +
        `📍 Alamat: ${address}\n` +
        `💳 Pembayaran: ${payment}`
      );

      // Kosongkan keranjang setelah checkout
      cart = [];
      localStorage.setItem("cart", JSON.stringify(cart));
      updateCartCount();
      window.location.href = "index.html";
    });
  }

  // Contact page
  const contactForm = document.getElementById("contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();

      const name = document.getElementById("name").value;
      const email = document.getElementById("email").value;
      const message = document.getElementById("message").value;

      alert(`Terima kasih ${name}! Pesanmu sudah terkirim.\n📧 ${email}\n💌 ${message}`);
      contactForm.reset();
    });
  }
});

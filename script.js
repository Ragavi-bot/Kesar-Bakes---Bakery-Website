
let products = [];

async function loadProducts() {
  try {
    const response = await fetch("content/menu.json");

    if (!response.ok) {
      throw new Error("Could not load menu.json");
    }

    const menu = await response.json();

    products = menu.items.map(item => ({
      ...item,
      note: item.priceNote || ""
    }));

    renderProducts();

  } catch (error) {
    console.error("Menu loading error:", error);
  }
}

const productGrid = document.getElementById("productGrid");

function renderProducts(category = "All") {
  const visibleProducts = category === "All" ? products : products.filter(item => item.category === category);
  productGrid.innerHTML = visibleProducts.map(item => {
    const priceText = item.note || `₹${item.price.toLocaleString("en-IN")}`;
    return `
      <article class="product-card">
        <img src="${item.image}" alt="${item.alt}" width="600" height="500" loading="lazy">
        <div class="product-info">
          <span class="product-category">${item.category}</span>
          <h3>${item.name}</h3>
          <p>${item.description}</p>
          <div class="product-bottom">
            <span class="price">${priceText}</span>
            <span class="order-tag">${item.orderable ? "EGGLESS" : "24 HRS NOTICE"}</span>
          </div>
        </div>
      </article>`;
  }).join("");
}

document.querySelectorAll(".filter").forEach(button => {
  button.addEventListener("click", () => {
    document.querySelector(".filter.active")?.classList.remove("active");
    button.classList.add("active");
    renderProducts(button.dataset.filter);
  });
});

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("open");
  menuToggle.setAttribute("aria-expanded", String(isOpen));
  menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
});
navLinks.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
  navLinks.classList.remove("open");
  menuToggle.setAttribute("aria-expanded", "false");
}));

const form = document.getElementById("enquiryForm");
form.addEventListener("submit", event => {
  event.preventDefault();
  const name = document.getElementById("customerName");
  const contact = document.getElementById("customerContact");
  const product = document.getElementById("productChoice");
  const status = document.getElementById("formStatus");
  document.getElementById("nameError").textContent = "";
  document.getElementById("contactError").textContent = "";
  document.getElementById("productError").textContent = "";
  status.textContent = "";

  let valid = true;
  if (name.value.trim().length < 2) {
    document.getElementById("nameError").textContent = "Please enter your name (at least 2 characters).";
    valid = false;
  }
  if (contact.value.trim().length < 5) {
    document.getElementById("contactError").textContent = "Please enter a valid email address or phone number.";
    valid = false;
  }
  if (!product.value) {
    document.getElementById("productError").textContent = "Please choose an item.";
    valid = false;
  }
  if (!valid) {
    status.textContent = "Please check the highlighted fields.";
    return;
  }

  const details = document.getElementById("orderDetails").value.trim() || "No extra details";
  const message = `Kesar Bakes enquiry\nName: ${name.value.trim()}\nContact: ${contact.value.trim()}\nItem: ${product.value}\nDetails: ${details}`;
  status.textContent = "Your enquiry is ready. Copy the message below and share it with the bakery.";
  const messageBox = document.createElement("textarea");
  messageBox.value = message;
  messageBox.readOnly = true;
  messageBox.setAttribute("aria-label", "Prepared enquiry message");
  messageBox.style.cssText = "width:100%;margin-top:12px;padding:12px;border:1px solid #d9cdbc;border-radius:9px;min-height:130px;";
  const oldBox = form.querySelector(".prepared-message");
  if (oldBox) oldBox.remove();
  messageBox.className = "prepared-message";
  form.appendChild(messageBox);
  messageBox.focus();
  messageBox.select();
});

loadProducts();

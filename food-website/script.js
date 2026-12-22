const MENU = [
  { id: 1, name: "Classic Burger", category: "mains", price: 8.99, emoji: "🍔", description: "Beef patty, cheddar, lettuce, tomato and our secret sauce." },
  { id: 2, name: "Margherita Pizza", category: "mains", price: 11.5, emoji: "🍕", description: "San Marzano tomato, fresh mozzarella and basil on a thin crust." },
  { id: 3, name: "Chicken Bowl", category: "mains", price: 9.75, emoji: "🍗", description: "Grilled chicken, brown rice, roasted veggies and herb yoghurt." },
  { id: 4, name: "Veggie Wrap", category: "mains", price: 7.5, emoji: "🌯", description: "Hummus, crispy chickpeas, cucumber and mixed greens." },
  { id: 5, name: "Loaded Fries", category: "sides", price: 4.5, emoji: "🍟", description: "Crispy fries topped with cheese sauce and spring onion." },
  { id: 6, name: "Garden Salad", category: "sides", price: 5.25, emoji: "🥗", description: "Seasonal leaves, cherry tomato, feta and lemon dressing." },
  { id: 7, name: "Onion Rings", category: "sides", price: 4.25, emoji: "🧅", description: "Golden battered rings served with chipotle mayo." },
  { id: 8, name: "Chocolate Brownie", category: "desserts", price: 4.99, emoji: "🍫", description: "Warm fudge brownie with a scoop of vanilla ice cream." },
  { id: 9, name: "Berry Cheesecake", category: "desserts", price: 5.5, emoji: "🍰", description: "Creamy New York style cheesecake with mixed berry compote." },
  { id: 10, name: "Fresh Lemonade", category: "drinks", price: 3.0, emoji: "🍋", description: "Freshly squeezed lemons, mint and a touch of honey." },
  { id: 11, name: "Iced Latte", category: "drinks", price: 3.75, emoji: "🧋", description: "Double espresso over milk and ice." },
];

const cart = new Map();
let activeFilter = "all";

const $ = (selector) => document.querySelector(selector);
const formatPrice = (value) => `$${value.toFixed(2)}`;

function renderMenu() {
  const grid = $("#menu-grid");
  const items = MENU.filter((item) => activeFilter === "all" || item.category === activeFilter);
  grid.innerHTML = "";

  for (const item of items) {
    const card = document.createElement("article");
    card.className = "card menu-item";
    card.innerHTML = `
      <div class="emoji" aria-hidden="true">${item.emoji}</div>
      <div class="menu-body">
        <h3>${item.name}</h3>
        <p>${item.description}</p>
        <div class="menu-footer">
          <span class="price">${formatPrice(item.price)}</span>
          <button class="add-btn" data-id="${item.id}" aria-label="Add ${item.name} to cart">Add</button>
        </div>
      </div>`;
    grid.appendChild(card);
  }
}

function renderCart() {
  const list = $("#cart-items");
  list.innerHTML = "";
  let total = 0;
  let count = 0;

  for (const [id, qty] of cart) {
    const item = MENU.find((m) => m.id === id);
    total += item.price * qty;
    count += qty;

    const li = document.createElement("li");
    li.innerHTML = `
      <span class="cart-item-name">${item.name}</span>
      <span class="cart-item-price">${formatPrice(item.price * qty)}</span>
      <div class="qty">
        <button data-action="dec" data-id="${id}" aria-label="Decrease quantity of ${item.name}">−</button>
        <span>${qty}</span>
        <button data-action="inc" data-id="${id}" aria-label="Increase quantity of ${item.name}">+</button>
      </div>
      <button class="remove-btn" data-action="remove" data-id="${id}">Remove</button>`;
    list.appendChild(li);
  }

  $("#cart-count").textContent = count;
  $("#cart-total").textContent = formatPrice(total);
  $("#cart-empty").hidden = cart.size > 0;
  $("#checkout-btn").disabled = cart.size === 0;
}

function addToCart(id) {
  cart.set(id, (cart.get(id) || 0) + 1);
  renderCart();
  const item = MENU.find((m) => m.id === id);
  showToast(`${item.name} added to cart`);
}

function changeQty(id, action) {
  if (action === "remove") {
    cart.delete(id);
  } else {
    const next = (cart.get(id) || 0) + (action === "inc" ? 1 : -1);
    if (next <= 0) cart.delete(id);
    else cart.set(id, next);
  }
  renderCart();
}

function setCartOpen(open) {
  $("#cart").classList.toggle("open", open);
  $("#cart").setAttribute("aria-hidden", String(!open));
  $("#overlay").hidden = !open;
  if (open) $("#cart-close").focus();
}

let toastTimer;
function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2000);
}

function validateContactForm(form) {
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();
  if (!name || !email || !message) return "Please fill in all fields.";
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return "Please enter a valid email address.";
  return "";
}

document.addEventListener("DOMContentLoaded", () => {
  $("#year").textContent = new Date().getFullYear();
  renderMenu();
  renderCart();

  document.querySelector(".filters").addEventListener("click", (event) => {
    const btn = event.target.closest(".filter-btn");
    if (!btn) return;
    activeFilter = btn.dataset.filter;
    document.querySelectorAll(".filter-btn").forEach((b) => {
      const isActive = b === btn;
      b.classList.toggle("active", isActive);
      b.setAttribute("aria-pressed", String(isActive));
    });
    renderMenu();
  });

  $("#menu-grid").addEventListener("click", (event) => {
    const btn = event.target.closest(".add-btn");
    if (btn) addToCart(Number(btn.dataset.id));
  });

  $("#cart-items").addEventListener("click", (event) => {
    const btn = event.target.closest("button[data-action]");
    if (btn) changeQty(Number(btn.dataset.id), btn.dataset.action);
  });

  $("#cart-toggle").addEventListener("click", () => setCartOpen(true));
  $("#cart-close").addEventListener("click", () => setCartOpen(false));
  $("#overlay").addEventListener("click", () => setCartOpen(false));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") setCartOpen(false);
  });

  $("#checkout-btn").addEventListener("click", () => {
    cart.clear();
    renderCart();
    setCartOpen(false);
    showToast("Thanks! Your order has been placed.");
  });

  const navToggle = document.querySelector(".nav-toggle");
  navToggle.addEventListener("click", () => {
    const open = $("#nav-menu").classList.toggle("open");
    navToggle.setAttribute("aria-expanded", String(open));
  });
  document.querySelectorAll(".nav a").forEach((link) => {
    link.addEventListener("click", () => {
      $("#nav-menu").classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });

  const form = $("#contact-form");
  form.addEventListener("submit", (event) => {
    event.preventDefault();
    const error = validateContactForm(form);
    $("#contact-error").textContent = error;
    $("#contact-success").textContent = "";
    if (error) return;
    form.reset();
    $("#contact-success").textContent = "Thanks for getting in touch! We'll reply soon.";
  });
});

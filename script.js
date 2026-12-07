const CATEGORIES = [
  "All",
  "Momos",
  "Pizzas",
  "Toasties",
  "Burgers",
  "Sandwiches",
  "Garlic Bread",
  "Cold Beverages",
  "Hot Beverages",
  "Mocktail",
  "Maggie",
  "French Fries",
  "Snacks",
  "Combo",
  "Chocolate Exclusive",
  "Chocolate Creames",
  "Mastani",
  "Ice Cream",
  "Coffee Exclusive",
  "Cream Shakes"
];

const MENU_ITEMS = [
  // Momos
  { category: "Momos", name: "Veg Fried Momos", price: 90 },
  { category: "Momos", name: "Veg Steam Momos", price: 90 },
  { category: "Momos", name: "Paneer Fried Momos", price: 100 },
  { category: "Momos", name: "Paneer Steam Momos", price: 100 },
  { category: "Momos", name: "Veg Cheese Fried Momos", price: 110 },
  { category: "Momos", name: "Veg Cheese Steam Momos", price: 110 },
  { category: "Momos", name: "Paneer Tikka Fried Momos", price: 120 },
  { category: "Momos", name: "Paneer Tikka Steam Momos", price: 120 },
  { category: "Momos", name: "Extra Mayonnaise", price: 15 },

  // Pizzas
  { category: "Pizzas", name: "Classic Margherita", price: 160 },
  { category: "Pizzas", name: "Corn Pizza", price: 140 },
  { category: "Pizzas", name: "Farm Fresh", price: 160 },
  { category: "Pizzas", name: "Tandoor Paneer", price: 165 },
  { category: "Pizzas", name: "Paneer Makkhanwala", price: 165 },
  { category: "Pizzas", name: "Schezwan Pizza", price: 160 },
  { category: "Pizzas", name: "Spicy Onion & Mushroom", price: 170 },
  { category: "Pizzas", name: "Classic Italian", price: 175 },
  { category: "Pizzas", name: "Flavour's Special", price: 220 },
  { category: "Pizzas", name: "Cheese Burst Pizza", price: 240 },
  { category: "Pizzas", name: "Flavour's Customized Pizza (2 Toppings as per your choice)", price: 380 },
  { category: "Pizzas", name: "Extra Cheese (Pizza)", price: 30 },

  // Toasties
  { category: "Toasties", name: "Cheese Chilly Toast", price: 70 },
  { category: "Toasties", name: "Corn Toast", price: 80 },
  { category: "Toasties", name: "Paneer Tandoor Toast", price: 90 },

  // Burgers
  { category: "Burgers", name: "Aloo Tikki", price: 55 },
  { category: "Burgers", name: "Aloo Tikki Cheese", price: 65 },
  { category: "Burgers", name: "Junglee Veggie Delight", price: 70 },
  { category: "Burgers", name: "Junglee Veggie Delight Cheese", price: 80 },
  { category: "Burgers", name: "Herb Chilli Burger", price: 70 },
  { category: "Burgers", name: "Herb Chilli Burger Cheese", price: 80 },
  { category: "Burgers", name: "Schezwan Burger", price: 70 },
  { category: "Burgers", name: "Schezwan Burger Cheese", price: 80 },
  { category: "Burgers", name: "Veg Maharaja", price: 95 },
  { category: "Burgers", name: "Spicy Paneer Burger", price: 100 },
  { category: "Burgers", name: "Spicy Paneer Burger Cheese", price: 115 },
  { category: "Burgers", name: "Extra Cheese (Burger)", price: 15 },

  // Sandwiches
  { category: "Sandwiches", name: "Veg Sandwich", price: 35 },
  { category: "Sandwiches", name: "Veg Grilled Sandwich", price: 50 },
  { category: "Sandwiches", name: "Veg Grilled Cheese", price: 60 },
  { category: "Sandwiches", name: "Tandoori Paneer", price: 70 },
  { category: "Sandwiches", name: "Tandoori Paneer Cheese", price: 80 },
  { category: "Sandwiches", name: "Chocolate Sandwich", price: 70 },
  { category: "Sandwiches", name: "Bread-Butter", price: 30 },
  { category: "Sandwiches", name: "Extra Cheese (Sandwich)", price: 15 },

  // Garlic Bread
  { category: "Garlic Bread", name: "Cheese Loaded (4pc)", price: 70 },
  { category: "Garlic Bread", name: "Chilli Cheese Garlic Bread", price: 80 },
  { category: "Garlic Bread", name: "Garlic Corn", price: 80 },

  // Cold Beverages
  { category: "Cold Beverages", name: "Cold Coffee", price: 50 },
  { category: "Cold Beverages", name: "Cold Coffee with Crush", price: 60 },
  { category: "Cold Beverages", name: "Cold Coffee with Thunder", price: 70 },
  { category: "Cold Beverages", name: "White Coffee", price: 60 },
  { category: "Cold Beverages", name: "White Coffee with Crush", price: 70 },
  { category: "Cold Beverages", name: "Moka Coffee", price: 70 },
  { category: "Cold Beverages", name: "Moka Coffee with Crush", price: 80 },
  { category: "Cold Beverages", name: "Moka Coffee with Thunder", price: 90 },
  { category: "Cold Beverages", name: "Caramel Coffee", price: 50 },

  // Hot Beverages
  { category: "Hot Beverages", name: "Black Coffee", price: 20 },
  { category: "Hot Beverages", name: "Hot Coffee", price: 30 },
  { category: "Hot Beverages", name: "Hot Chocolate", price: 50 },

  // Mocktail
  { category: "Mocktail", name: "Lemon Ice Tea", price: 65 },
  { category: "Mocktail", name: "Green Apple", price: 85 },
  { category: "Mocktail", name: "Water Melon", price: 85 },
  { category: "Mocktail", name: "Raspberry", price: 90 },
  { category: "Mocktail", name: "Blue Lagoon", price: 90 },
  { category: "Mocktail", name: "Mint Mojito", price: 90 },

  // Maggie
  { category: "Maggie", name: "Plain Maggie", price: 30 },
  { category: "Maggie", name: "Plain Maggie with Cheese", price: 40 },
  { category: "Maggie", name: "Veg Masala Maggie", price: 40 },
  { category: "Maggie", name: "Veg Masala Maggie with Cheese", price: 60 },
  { category: "Maggie", name: "Butter Maggie", price: 40 },
  { category: "Maggie", name: "Peri-Peri Masala Maggie", price: 50 },
  { category: "Maggie", name: "Cheese Loaded Maggie", price: 50 },

  // French Fries
  { category: "French Fries", name: "Classic Salted", price: 60 },
  { category: "French Fries", name: "Peri-Peri", price: 80 },
  { category: "French Fries", name: "Creamy Cheesy", price: 90 },

  // Snacks
  { category: "Snacks", name: "Chilli Garlic Pops", price: 65 },
  { category: "Snacks", name: "Potato Cheese Shots", price: 75 },
  { category: "Snacks", name: "Veggie Nuggets", price: 80 },

  // Combo
  { category: "Combo", name: "Peri-Peri + Aloo Tikki Burger + Cold Coffee", price: 170 },
  { category: "Combo", name: "Peri-Peri + Tandoor Paneer (M) / Paneer Makkhanwala (M) + Cold Coffee", price: 270 },

  // Chocolate Exclusive
  { category: "Chocolate Exclusive", name: "Chocolate Shot", price: 40 },
  { category: "Chocolate Exclusive", name: "Sizzling Brownie", price: 150 },
  { category: "Chocolate Exclusive", name: "Sizzling Brownie with Ice Cream", price: 200 },

  // Chocolate Creames
  { category: "Chocolate Creames", name: "Day & Night Choc. Cream", price: 100 },
  { category: "Chocolate Creames", name: "Kitkat Chocolate Cream", price: 110 },
  { category: "Chocolate Creames", name: "Chocolate-M", price: 120 },
  { category: "Chocolate Creames", name: "Chocolate", price: 130 },

  // Mastani
  { category: "Mastani", name: "Pista Mastani", price: 95 },
  { category: "Mastani", name: "Strawberry Mastani", price: 95 },
  { category: "Mastani", name: "Mango Mastani", price: 110 },
  { category: "Mastani", name: "Chocolate Mastani", price: 110 },
  { category: "Mastani", name: "Anjeer Mastani", price: 150 },

  // Ice Cream
  { category: "Ice Cream", name: "Vanilla", price: 30 },
  { category: "Ice Cream", name: "Strawberry", price: 30 },
  { category: "Ice Cream", name: "Pista", price: 30 },
  { category: "Ice Cream", name: "Butter Scotch", price: 35 },
  { category: "Ice Cream", name: "Choco Chips", price: 35 },
  { category: "Ice Cream", name: "Chocolate", price: 35 },
  { category: "Ice Cream", name: "Mango", price: 40 },
  { category: "Ice Cream", name: "Anjeer", price: 40 },

  // Coffee Exclusive
  { category: "Coffee Exclusive", name: "Italian Scotch Coffee", price: 85 },
  { category: "Coffee Exclusive", name: "Dark Secret Coffee", price: 85 },
  { category: "Coffee Exclusive", name: "Black Forest", price: 90 },

  // Cream Shakes
  { category: "Cream Shakes", name: "Vanilla Shake", price: 60 },
  { category: "Cream Shakes", name: "Strawberry Shake", price: 60 },
  { category: "Cream Shakes", name: "Pista Shake", price: 60 },
  { category: "Cream Shakes", name: "Mango Shake", price: 70 },
  { category: "Cream Shakes", name: "Chocolate Shake", price: 70 },
  { category: "Cream Shakes", name: "Oreo Shake", price: 70 },
  { category: "Cream Shakes", name: "Anjeer Shake", price: 80 }
];

let selectedCategory = "All";
let searchQuery = "";
let cart = [];

const categoryFiltersEl = document.getElementById("category-filters");
const menuGridEl = document.getElementById("menu-grid");
const activeCategoryTitleEl = document.getElementById("active-category-title");
const itemCountLabelEl = document.getElementById("item-count-label");
const searchInputEl = document.getElementById("menu-search");
const clearSearchBtn = document.getElementById("clear-search");

function renderCategories() {
  categoryFiltersEl.innerHTML = CATEGORIES.map(cat => `
    <button
      type="button"
      class="cat-pill ${cat === selectedCategory ? "active" : ""}"
      data-category="${cat}"
    >
      ${cat}
    </button>
  `).join("");

  document.querySelectorAll(".cat-pill").forEach(btn => {
    btn.addEventListener("click", () => {
      selectedCategory = btn.getAttribute("data-category");
      renderCategories();
      renderMenu();
    });
  });
}

function renderMenu() {
  const filtered = MENU_ITEMS.filter(item => {
    const matchesCategory = selectedCategory === "All" || item.category === selectedCategory;
    const matchesSearch =
      item.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      item.category.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  activeCategoryTitleEl.textContent = selectedCategory === "All" ? "All Menu Items" : selectedCategory;
  itemCountLabelEl.textContent = `${filtered.length} item${filtered.length === 1 ? "" : "s"}`;

  if (filtered.length === 0) {
    menuGridEl.innerHTML = `
      <div class="col-12 text-center py-4">
        <p class="text-muted-cocoa mb-0">No matching items found. Try another keyword or category.</p>
      </div>
    `;
    return;
  }

  menuGridEl.innerHTML = filtered.map((item) => {
    const globalIndex = MENU_ITEMS.indexOf(item);
    return `
      <div class="col-sm-6 col-lg-4">
        <div class="menu-item-card">
          <div>
            <span class="item-cat-tag">${item.category}</span>
            <h4 class="item-title">${item.name}</h4>
          </div>
          <div class="d-flex justify-content-between align-items-center mt-3 pt-2 border-top">
            <span class="item-price">₹${item.price}/-</span>
            <button type="button" class="btn-add-box" onclick="addToCart(${globalIndex})">
              + Add to Box
            </button>
          </div>
        </div>
      </div>
    `;
  }).join("");
}

function addToCart(index) {
  const item = MENU_ITEMS[index];
  const existing = cart.find(c => c.name === item.name && c.category === item.category);
  if (existing) {
    existing.qty += 1;
  } else {
    cart.push({ ...item, qty: 1 });
  }
  renderCart();
}

function changeQty(cartIndex, delta) {
  cart[cartIndex].qty += delta;
  if (cart[cartIndex].qty <= 0) {
    cart.splice(cartIndex, 1);
  }
  renderCart();
}

function renderCart() {
  const container = document.getElementById("cart-items-container");
  const summary = document.getElementById("cart-summary");
  const totalEl = document.getElementById("cart-total");
  const navCountEl = document.getElementById("nav-cart-count");

  const totalQty = cart.reduce((sum, item) => sum + item.qty, 0);
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  navCountEl.textContent = totalQty;

  if (cart.length === 0) {
    container.innerHTML = `
      <p class="empty-cart-msg text-center py-4 mb-0">
        Your box is empty right now. Click <strong>+ Add to Box</strong> on any menu item above!
      </p>
    `;
    summary.classList.add("d-none");
    return;
  }

  summary.classList.remove("d-none");
  totalEl.textContent = `₹${totalAmount}/-`;

  container.innerHTML = cart.map((item, idx) => `
    <div class="cart-row">
      <div>
        <div class="fw-semibold">${item.name}</div>
        <small class="text-muted-cocoa">${item.category} • ₹${item.price}/- each</small>
      </div>
      <div class="d-flex align-items-center gap-2">
        <button type="button" class="qty-btn" onclick="changeQty(${idx}, -1)">−</button>
        <span class="fw-semibold px-1">${item.qty}</span>
        <button type="button" class="qty-btn" onclick="changeQty(${idx}, 1)">+</button>
        <span class="fw-semibold ms-2" style="min-width: 65px; text-align: right;">₹${item.price * item.qty}/-</span>
      </div>
    </div>
  `).join("");
}

searchInputEl.addEventListener("input", (e) => {
  searchQuery = e.target.value;
  renderMenu();
});

clearSearchBtn.addEventListener("click", () => {
  searchQuery = "";
  searchInputEl.value = "";
  renderMenu();
});

document.getElementById("clear-cart-btn").addEventListener("click", () => {
  cart = [];
  renderCart();
});

document.getElementById("email-order-btn").addEventListener("click", () => {
  if (cart.length === 0) return;
  const name = document.getElementById("customer-name").value.trim() || "Guest";
  const note = document.getElementById("customer-note").value.trim();
  const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

  const lines = cart.map(item => `- ${item.name} (${item.category}) x${item.qty} = ₹${item.price * item.qty}/-`);
  const body = [
    `Hello The Flavour's Cafe,`,
    ``,
    `I would like to inquire / place an order:`,
    ...lines,
    ``,
    `Total: ₹${totalAmount}/-`,
    `Name: ${name}`,
    note ? `Note: ${note}` : ``
  ].filter(Boolean).join("\n");

  const subject = encodeURIComponent(`Order Inquiry from ${name} - The Flavour's Cafe`);
  window.location.href = `mailto:theflavourscafe235@gmail.com?subject=${subject}&body=${encodeURIComponent(body)}`;
});

// Initialize
renderCategories();
renderMenu();
renderCart();
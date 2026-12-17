const products = [
  { id: 1, name: "Sandwich Makers", category: "Appliances", offer: "From ₹99+5% Off", sub: "Prestige, Nova & more", price: 899, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS4YMsMOxkFOaxPI1QZWH8qPStzL1ghYMCKSv9TPuOTEw&s" },
  { id: 2, name: "Fitness Gear", category: "Beauty", offer: "Upto 70% Off", sub: "Deal of the Day", price: 499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ330-Lsz4xxeaJetN2fG54OtWsmb4Ar5BAlAbk1Ic6MA&s=10" },
  { id: 3, name: "Smart Watches", category: "Electronics", offer: "Grab Now", sub: "Best Seller", price: 1499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQx0Vblu569yPjqS2T7EmGRSZurgU_yKUTFDEhvI4h_EA&s.com" },
  { id: 4, name: "Trimmers & Dryers", category: "Electronics", offer: "From ₹499", sub: "Kubra, Nova & more", price: 499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTsAmNyrScH94oCLU3CPoflqn98RKV3AWAqVdJSfnTqKA&s=10" },
  { id: 5, name: "Table Fans", category: "Home", offer: "Minimum 40% Off", sub: "Top Selling", price: 1299, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQPLKCOackrtEnC1MsqCAP09dlgd5MjX9davxO_kuxMlA&s=10" },
  { id: 6, name: "Wireless Headphones", category: "Electronics", offer: "Min 50% Off", sub: "Sony, boAt & JBL", price: 1999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcT2s3TvLU8RqXaujt6LEDKZEfic-t_YJHATRbnIWRl-6A&s=10" },
  { id: 7, name: "Infinix Note 30 5G", category: "Mobiles", offer: "Just ₹14,999*", sub: "108MP Camera", price: 14999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSfKVgmA4t5ymIWzENIRMo4NVYR0hCpoClq69tWUJrqOA&s=10" },
  { id: 8, name: "Men's Casual Shirt", category: "Fashion", offer: "Min 50% Off", sub: "Puma, Roadster", price: 799, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQUFceSIX-0Fbvec84AAlAoiD65zaHFMi3cJ0iFYtSxxw&s" },
  { id: 9, name: "Running Sports Shoes", category: "Fashion", offer: "Upto 60% Off", sub: "Nike, Adidas, Campus", price: 1599, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ61CcsGeBiHNu238G2bsxcBHZ9i8uWc71_-G3nXf6Cfw&s=10" },
  { id: 10, name: "Organic Staples Pack", category: "Grocery", offer: "Upto 40% Off", sub: "Flipkart Supermart", price: 349, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSo_PvZEw50-mvipCcF4lFaSm9sdf7VhsfE_Y8ioneLcQ&s" },
  { id: 11, name: "Study Desk & Chair", category: "Home", offer: "From ₹1,490", sub: "Furniture Studio", price: 2499, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROumt5EFPTwlq2w-RZ1H3FvyKdm-bahxtpeQ0_g0Ld9g&s=10" },
  { id: 12, name: "Flight Gift Voucher", category: "Travel", offer: "Flat ₹1,000 Off", sub: "IndiGo & Air India", price: 1999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeS47xXCJrCObqhs-UEsOqZFMvPYVEk1o8uX61AMMKGQ&s=10" },
  { id: 13, name: "Electric Scooter Booking", category: "Vehicles", offer: "No Cost EMI", sub: "Ola, TVS, Bajaj", price: 4999, img: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcRaUwJOAFjdsBuy8XSrpPEe_NLooU4QqOFl5EHLSpMJCg&s=10" }
];

let currentCategory = "All";
let currentSlide = 0;
let cart = JSON.parse(localStorage.getItem("flipzoneFullCart")) || [];

const dealsRow = document.getElementById("dealsRow");
const searchInput = document.getElementById("searchInput");
const slides = document.querySelectorAll(".hero-slide");


function changeSlide(step) {
  slides[currentSlide].classList.remove("active");
  currentSlide = (currentSlide + step + slides.length) % slides.length;
  slides[currentSlide].classList.add("active");
}
setInterval(() => changeSlide(1), 5000);


let totalSeconds = 14 * 3600 + 57 * 60 + 27;
setInterval(() => {
  if (totalSeconds <= 0) return;
  totalSeconds--;
  const hrs = String(Math.floor(totalSeconds / 3600)).padStart(2, "0");
  const mins = String(Math.floor((totalSeconds % 3600) / 60)).padStart(2, "0");
  const secs = String(totalSeconds % 60).padStart(2, "0");
  document.getElementById("countdownTimer").textContent = `⏱️ ${hrs} : ${mins} : ${secs} Left`;
}, 1000);


function renderDeals() {
  const item = searchInput.value.toLowerCase().trim();
  const filtered = products.filter((p) => {
    const matchCat = currentCategory === "All" || p.category === currentCategory;
    const matchSearch = p.name.toLowerCase().includes(item) || p.sub.toLowerCase().includes(item);
    return matchCat && matchSearch;
  });

  dealsRow.innerHTML = filtered.length
    ? filtered
      .map(
        (p) => `
          <div class="deal-card">
            <img class="deal-img" src="${p.img}" alt="${p.name}" />
            <div class="deal-title">${p.name}</div>
            <div class="deal-offer">${p.offer}</div>
            <div class="deal-sub">${p.sub}</div>
            <button class="add-cart-mini" onclick="addToCart(${p.id})">+ Add ₹${p.price}</button>
          </div>
        `
      )
      .join("")
    : "<p style='padding: 24px;'>No products found matching your selection.</p>";
}


function filterCategory(cat) {
  currentCategory = cat;
  searchInput.value = "";
  document.querySelectorAll(".cat-item").forEach((el) => {
    el.classList.toggle("active", el.dataset.cat === cat);
  });
  document.getElementById("dealsHeading").textContent =
    cat === "All" ? "Deals of the Day" : `${cat} Deals`;
  renderDeals();
}

function filterKeyword(word) {
  currentCategory = "All";
  searchInput.value = word;
  document.getElementById("dealsHeading").textContent = `Results for "${word}"`;
  renderDeals();
}

document.getElementById("categoryStrip").addEventListener("click", (e) => {
  const item = e.target.closest(".cat-item");
  if (item) filterCategory(item.dataset.cat);
});

document.getElementById("viewAllBtn").addEventListener("click", function () {
  dealsRow.classList.toggle("expanded");
  this.textContent = dealsRow.classList.contains("expanded") ? "SHOW LESS" : "VIEW ALL";
});

searchInput.addEventListener("input", renderDeals);


function addToCart(id) {
  const found = cart.find((c) => c.id === id);
  if (found) found.qty++;
  else cart.push({ ...products.find((p) => p.id === id), qty: 1 });
  updateCart();
}

function changeQty(id, delta) {
  const item = cart.find((c) => c.id === id);
  if (!item) return;
  item.qty += delta;
  if (item.qty <= 0) cart = cart.filter((c) => c.id !== id);
  updateCart();
}

function updateCart() {
  localStorage.setItem("flipkartFullCart", JSON.stringify(cart));
  document.getElementById("cartCount").textContent = cart.reduce((s, i) => s + i.qty, 0);
  document.getElementById("cartTotal").textContent = cart
    .reduce((s, i) => s + i.price * i.qty, 0)
    .toLocaleString("en-IN");

  document.getElementById("cartItems").innerHTML = cart.length
    ? cart
      .map(
        (i) => `
          <div class="cart-item">
            <div>
              <strong>${i.name}</strong>
              <div>₹${(i.price * i.qty).toLocaleString("en-IN")}</div>
            </div>
            <div class="qty-controls">
              <button onclick="changeQty(${i.id}, -1)">-</button>
              <span>${i.qty}</span>
              <button onclick="changeQty(${i.id}, 1)">+</button>
            </div>
          </div>
        `
      )
      .join("")
    : "<p>Your cart is empty.</p>";
}


let currentUser = localStorage.getItem("flipzoneUser") || null;
let myOrders = JSON.parse(localStorage.getItem("flipzoneOrders")) || [];

if (currentUser) {
  document.getElementById("loginOpenBtn").textContent = `Hi, ${currentUser.split("@")[0]}`;
}

function handleLogin() {
  const user = document.getElementById("loginUserInput").value.trim();
  if (!user) return alert("Please enter an email or mobile number.");

  currentUser = user;
  localStorage.setItem("flipzoneUser", currentUser);

  document.getElementById("loginOpenBtn").textContent = `Hi, ${user.split("@")[0]}`;
  document.getElementById("loginOverlay").classList.remove("open");
}

const threeDotsBtn = document.querySelector(".three-dots-btn");
const moreDropdown = document.querySelector(".more-dropdown");

if (threeDotsBtn && moreDropdown) {
  threeDotsBtn.addEventListener("click", (e) => {
    e.stopPropagation();
    moreDropdown.style.display =
      moreDropdown.style.display === "block" ? "none" : "block";
  });

  document.addEventListener("click", () => {
    moreDropdown.style.display = "none";
  });
}

function openProfile() {
  moreDropdown.style.display = "none";
  if (!currentUser) {
    alert("Please log in first to view your profile.");
    document.getElementById("loginOverlay").classList.add("open");
    return;
  }
  alert(`👤 Profile\nLogged in as: ${currentUser}\nTotal Orders: ${myOrders.length}`);
}

function openOrders() {
  moreDropdown.style.display = "none";
  if (!currentUser) {
    alert("Please log in first to view your orders.");
    document.getElementById("loginOverlay").classList.add("open");
    return;
  }
  if (myOrders.length === 0) {
    alert("📦 My Orders\nYou haven't placed any orders yet!");
  } else {
    const orderSummary = myOrders
      .map((o, idx) => `${idx + 1}. ${o.items} — ₹${o.total} (${o.date})`)
      .join("\n");
    alert(`📦 My Orders:\n\n${orderSummary}`);
  }
}

function handleSignOut() {
  moreDropdown.style.display = "none";
  currentUser = null;
  localStorage.removeItem("flipzoneUser");
  document.getElementById("loginOpenBtn").textContent = "Login";
  document.getElementById("loginUserInput").value = "";
  alert("You have been signed out.");
}


document.getElementById("openCartBtn").onclick = () => document.getElementById("cartOverlay").classList.add("open");
document.getElementById("closeCartBtn").onclick = () => document.getElementById("cartOverlay").classList.remove("open");
document.getElementById("loginOpenBtn").onclick = () => document.getElementById("loginOverlay").classList.add("open");
document.getElementById("closeLoginBtn").onclick = () => document.getElementById("loginOverlay").classList.remove("open");

document.getElementById("checkoutBtn").onclick = () => {
  if (!cart.length) return alert("Your cart is empty!");

  const itemNames = cart.map((i) => `${i.name} (x${i.qty})`).join(", ");
  const totalAmount = cart.reduce((s, i) => s + i.price * i.qty, 0).toLocaleString("en-IN");
  myOrders.push({
    items: itemNames,
    total: totalAmount,
    date: new Date().toLocaleDateString("en-IN")
  });
  localStorage.setItem("flipzoneOrders", JSON.stringify(myOrders));

  alert("Order placed successfully! Thank you for shopping.");
  cart = [];
  updateCart();
  document.getElementById("cartOverlay").classList.remove("open");
};

renderDeals();
updateCart();

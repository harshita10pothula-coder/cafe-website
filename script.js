const foods = [
  { name:"Burger",     price:120, category:"Fast Food", icon:"&#127828;" },
  { name:"Pizza",      price:250, category:"Fast Food", icon:"&#127829;" },
  { name:"Coffee",     price:80,  category:"Drink",     icon:"&#9749;"   },
  { name:"Cake",       price:150, category:"Dessert",   icon:"&#127856;" },
  { name:"Sandwich",   price:100, category:"Fast Food", icon:"&#129386;" },
  { name:"Tea",        price:40,  category:"Drink",     icon:"&#127861;" },
  { name:"Ice Cream",  price:90,  category:"Dessert",   icon:"&#127848;" }
];

let cart = 0;

displayMenu(foods);

function displayMenu(items){
  const container = document.getElementById("menu");
  container.innerHTML = "";
  items.forEach(food => {
    const card = document.createElement("div");
    card.className = "card";
    card.innerHTML = `
      <div class="food-icon">${food.icon}</div>
      <h2>${food.name}</h2>
      <p>${food.category}</p>
      <div class="price">&#8377;${food.price}</div>
      <button onclick="addToCart()">Add to Cart</button>
    `;
    container.appendChild(card);
  });
}

function showCategory(type){
  if(type === "All"){
    displayMenu(foods);
  } else {
    displayMenu(foods.filter(f => f.category === type));
  }
}

document.getElementById("search").addEventListener("keyup", function(){
  const text = this.value.toLowerCase();
  displayMenu(foods.filter(f => f.name.toLowerCase().includes(text)));
});

function addToCart(){
  cart++;
  document.getElementById("cart-count").textContent = cart;
}

document.getElementById("darkBtn").addEventListener("click", function(){
  document.body.classList.toggle("dark");
  this.innerHTML = document.body.classList.contains("dark")
    ? "&#9728;&#65039; Light Mode"
    : "&#127769; Dark Mode";
});

document.getElementById("contactForm").addEventListener("submit", function(e){
  e.preventDefault();
  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();
  if(!name || !email || !message) return alert("Please fill all fields.");
  if(!email.includes("@") || !email.includes(".")) return alert("Please enter a valid email.");
  alert("Thank you, " + name + "! Your message has been sent.");
  this.reset();
});

const topBtn = document.getElementById("topBtn");
window.onscroll = () => topBtn.style.display = document.documentElement.scrollTop > 300 ? "block" : "none";
topBtn.onclick = () => window.scrollTo({ top:0, behavior:"smooth" });

function router(){
  const hash = location.hash.slice(1) || "home";
  document.querySelectorAll("[data-page]").forEach(el => el.classList.toggle("active", el.dataset.page === hash));
  document.querySelectorAll("nav a").forEach(a => a.classList.toggle("active-link", a.getAttribute("href") === "#" + hash));
}

window.addEventListener("hashchange", router);
if(!location.hash) history.replaceState(null, "", "#home");
router();

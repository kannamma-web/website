
function loadTasks() {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  let list = document.getElementById("taskList");
  if (list) {
    list.innerHTML = "";
    tasks.forEach((task, i) => {
      let li = document.createElement("li");
      li.innerHTML = `<span>${task}</span> <button onclick="deleteTask(${i})">X</button>`;
      list.appendChild(li);
    });
  }
}
function addTask() {
  let input = document.getElementById("taskInput");
  if (input.value.trim()) {
    let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
    tasks.push(input.value.trim());
    localStorage.setItem("tasks", JSON.stringify(tasks));
    input.value = "";
    loadTasks();
  }
}
function deleteTask(i) {
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.splice(i, 1);
  localStorage.setItem("tasks", JSON.stringify(tasks));
  loadTasks();
}
window.onload = loadTasks;

// ================== Product Filter ==================
const products = [
  { name: "Laptop", category: "tech", price: 800, rating: 5 },
  { name: "Shirt", category: "fashion", price: 30, rating: 4 },
  { name: "Headphones", category: "tech", price: 100, rating: 3 },
  { name: "Jeans", category: "fashion", price: 50, rating: 5 },
];

function filterProducts() {
  const category = document.getElementById("categoryFilter").value;
  const sortOption = document.getElementById("sortOption").value;
  let filtered = [...products];

  if (category !== "all") {
    filtered = filtered.filter(p => p.category === category);
  }

  if (sortOption === "rating") {
    filtered.sort((a, b) => b.rating - a.rating);
  } else if (sortOption === "price") {
    filtered.sort((a, b) => a.price - b.price);
  }

  let productList = document.getElementById("productList");
  if (productList) {
    productList.innerHTML = "";
    filtered.forEach(p => {
      let card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `<h3>${p.name}</h3><p>Category: ${p.category}</p><p>Price: $${p.price}</p><p> ${p.rating}</p>`;
      productList.appendChild(card);
    });
  }
}
window.onload = function() {
  loadTasks();
  filterProducts();
};
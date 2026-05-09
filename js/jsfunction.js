// ============================================================
//  GYMFIT — main.js
//  Functions for: Navigation, Login, Signup, Contact,
//                 Dashboard (Stock CRUD), Validation, UI
// ============================================================


/* ─────────────────────────────────────────────
   1. NAVIGATION
───────────────────────────────────────────── */

// Highlight the active nav link based on current page
function setActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop();
  const navLinks = document.querySelectorAll(".nav-links a");
  navLinks.forEach(link => {
    const linkPage = link.getAttribute("href");
    if (linkPage === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
}

// Navigate to a page
function navigateTo(page) {
  window.location.href = page;
}


/* ─────────────────────────────────────────────
   2. FORM VALIDATION HELPERS
───────────────────────────────────────────── */

// Check if a field is empty
function isEmpty(value) {
  return value.trim() === "";
}

// Validate email format
function isValidEmail(email) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}

// Validate password strength (min 8 chars, 1 number, 1 letter)
function isStrongPassword(password) {
  const passwordRegex = /^(?=.*[A-Za-z])(?=.*\d).{8,}$/;
  return passwordRegex.test(password);
}

// Show an error message below a field
function showError(inputElement, message) {
  clearError(inputElement);
  const error = document.createElement("span");
  error.className = "field-error";
  error.style.color = "#e53935";
  error.style.fontSize = "12px";
  error.style.marginTop = "4px";
  error.style.display = "block";
  error.textContent = message;
  inputElement.parentNode.insertBefore(error, inputElement.nextSibling);
  inputElement.style.borderColor = "#e53935";
}

// Clear error message from a field
function clearError(inputElement) {
  const next = inputElement.nextSibling;
  if (next && next.className === "field-error") {
    next.remove();
  }
  inputElement.style.borderColor = "";
}

// Show a toast notification (success or error)
function showToast(message, type = "success") {
  const existing = document.getElementById("gymfit-toast");
  if (existing) existing.remove();

  const toast = document.createElement("div");
  toast.id = "gymfit-toast";
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    background: ${type === "success" ? "#7b2ff7" : "#e53935"};
    color: white;
    padding: 14px 24px;
    border-radius: 8px;
    font-size: 14px;
    font-weight: bold;
    box-shadow: 0 6px 20px rgba(0,0,0,0.25);
    z-index: 9999;
    animation: fadeIn 0.3s ease;
  `;
  document.body.appendChild(toast);
  setTimeout(() => toast.remove(), 3500);
}


/* ─────────────────────────────────────────────
   3. LOGIN PAGE
───────────────────────────────────────────── */

function handleLogin(event) {
  event.preventDefault();

  const usernameInput = document.getElementById("login-username");
  const passwordInput = document.getElementById("login-password");
  let valid = true;

  clearError(usernameInput);
  clearError(passwordInput);

  if (isEmpty(usernameInput.value)) {
    showError(usernameInput, "Username or email is required.");
    valid = false;
  }

  if (isEmpty(passwordInput.value)) {
    showError(passwordInput, "Password is required.");
    valid = false;
  }

  if (!valid) return;

  // Simulate login check against localStorage users
  const users = JSON.parse(localStorage.getItem("gymfit_users") || "[]");
  const match = users.find(
    u => (u.email === usernameInput.value || u.name === usernameInput.value)
      && u.password === passwordInput.value
  );

  if (match) {
    localStorage.setItem("gymfit_logged_in", JSON.stringify(match));
    showToast("Welcome back, " + match.name + "!");
    setTimeout(() => navigateTo("dashboard.html"), 1500);
  } else {
    showToast("Invalid username or password.", "error");
  }
}

function handleLogout() {
  localStorage.removeItem("gymfit_logged_in");
  showToast("You have been logged out.");
  setTimeout(() => navigateTo("login.html"), 1500);
}


/* ─────────────────────────────────────────────
   4. SIGNUP PAGE
───────────────────────────────────────────── */

function handleSignup(event) {
  event.preventDefault();

  const nameInput     = document.getElementById("signup-name");
  const emailInput    = document.getElementById("signup-email");
  const passwordInput = document.getElementById("signup-password");
  const confirmInput  = document.getElementById("signup-confirm");
  let valid = true;

  [nameInput, emailInput, passwordInput, confirmInput].forEach(clearError);

  if (isEmpty(nameInput.value)) {
    showError(nameInput, "Full name is required.");
    valid = false;
  }

  if (isEmpty(emailInput.value) || !isValidEmail(emailInput.value)) {
    showError(emailInput, "Please enter a valid email address.");
    valid = false;
  }

  if (!isStrongPassword(passwordInput.value)) {
    showError(passwordInput, "Password must be at least 8 characters with a letter and number.");
    valid = false;
  }

  if (passwordInput.value !== confirmInput.value) {
    showError(confirmInput, "Passwords do not match.");
    valid = false;
  }

  if (!valid) return;

  // Save user to localStorage
  const users = JSON.parse(localStorage.getItem("gymfit_users") || "[]");
  const alreadyExists = users.find(u => u.email === emailInput.value);

  if (alreadyExists) {
    showError(emailInput, "An account with this email already exists.");
    return;
  }

  const newUser = {
    name:     nameInput.value.trim(),
    email:    emailInput.value.trim(),
    password: passwordInput.value,
    joined:   new Date().toLocaleDateString()
  };

  users.push(newUser);
  localStorage.setItem("gymfit_users", JSON.stringify(users));
  localStorage.setItem("gymfit_logged_in", JSON.stringify(newUser));

  showToast("Account created! Welcome to GymFit, " + newUser.name + "!");
  setTimeout(() => navigateTo("dashboard.html"), 1500);
}


/* ─────────────────────────────────────────────
   5. CONTACT PAGE
───────────────────────────────────────────── */

function handleContactForm(event) {
  event.preventDefault();

  const nameInput    = document.getElementById("contact-name");
  const emailInput   = document.getElementById("contact-email");
  const subjectInput = document.getElementById("contact-subject");
  const messageInput = document.getElementById("contact-message");
  let valid = true;

  [nameInput, emailInput, messageInput].forEach(clearError);

  if (isEmpty(nameInput.value)) {
    showError(nameInput, "Your name is required.");
    valid = false;
  }

  if (isEmpty(emailInput.value) || !isValidEmail(emailInput.value)) {
    showError(emailInput, "A valid email address is required.");
    valid = false;
  }

  if (isEmpty(messageInput.value)) {
    showError(messageInput, "Please enter your message.");
    valid = false;
  }

  if (!valid) return;

  // Save message to localStorage (simulating a backend)
  const messages = JSON.parse(localStorage.getItem("gymfit_messages") || "[]");
  messages.push({
    name:    nameInput.value.trim(),
    email:   emailInput.value.trim(),
    subject: subjectInput ? subjectInput.value.trim() : "",
    message: messageInput.value.trim(),
    date:    new Date().toLocaleString()
  });
  localStorage.setItem("gymfit_messages", JSON.stringify(messages));

  showToast("Message sent! We'll get back to you within 24 hours.");
  event.target.reset();
}


/* ─────────────────────────────────────────────
   6. DASHBOARD — STOCK CRUD
───────────────────────────────────────────── */

// Load all stock from localStorage
function getAllStock() {
  return JSON.parse(localStorage.getItem("gymfit_stock") || "[]");
}

// Save stock array back to localStorage
function saveStock(stockArray) {
  localStorage.setItem("gymfit_stock", JSON.stringify(stockArray));
}

// View all stock — renders a table into a given container element
function viewAllStock(containerId) {
  const container = document.getElementById(containerId);
  if (!container) return;

  const stock = getAllStock();

  if (stock.length === 0) {
    container.innerHTML = "<p style='color:#888; margin-top:16px;'>No stock records found.</p>";
    return;
  }

  let tableHTML = `
    <table class="stock-table">
      <thead>
        <tr>
          <th>#</th>
          <th>Item Name</th>
          <th>Category</th>
          <th>Quantity</th>
          <th>Price (PKR)</th>
          <th>Date Added</th>
          <th>Actions</th>
        </tr>
      </thead>
      <tbody>
  `;

  stock.forEach((item, index) => {
    tableHTML += `
      <tr>
        <td>${index + 1}</td>
        <td>${item.name}</td>
        <td>${item.category}</td>
        <td>${item.quantity}</td>
        <td>${item.price}</td>
        <td>${item.date}</td>
        <td>
          <button onclick="openUpdateStock(${index})">✏️ Edit</button>
          <button onclick="deleteStock(${index})" style="background:#e53935;">🗑️ Delete</button>
        </td>
      </tr>
    `;
  });

  tableHTML += `</tbody></table>`;
  container.innerHTML = tableHTML;
}

// Insert a new stock item
function insertStock(name, category, quantity, price) {
  if (!name || !category || !quantity || !price) {
    showToast("All fields are required to add stock.", "error");
    return false;
  }

  if (isNaN(quantity) || Number(quantity) < 0) {
    showToast("Quantity must be a valid positive number.", "error");
    return false;
  }

  if (isNaN(price) || Number(price) < 0) {
    showToast("Price must be a valid positive number.", "error");
    return false;
  }

  const stock = getAllStock();
  stock.push({
    name:     name.trim(),
    category: category.trim(),
    quantity: Number(quantity),
    price:    Number(price),
    date:     new Date().toLocaleDateString()
  });

  saveStock(stock);
  showToast("Stock item \"" + name + "\" added successfully!");
  return true;
}

// Update an existing stock item by index
function updateStock(index, name, category, quantity, price) {
  const stock = getAllStock();

  if (index < 0 || index >= stock.length) {
    showToast("Stock item not found.", "error");
    return false;
  }

  if (!name || !category || !quantity || !price) {
    showToast("All fields are required to update stock.", "error");
    return false;
  }

  stock[index] = {
    name:     name.trim(),
    category: category.trim(),
    quantity: Number(quantity),
    price:    Number(price),
    date:     stock[index].date    // keep original date
  };

  saveStock(stock);
  showToast("Stock item \"" + name + "\" updated successfully!");
  return true;
}

// Delete a stock item by index
function deleteStock(index) {
  const stock = getAllStock();

  if (index < 0 || index >= stock.length) {
    showToast("Stock item not found.", "error");
    return;
  }

  const itemName = stock[index].name;
  const confirmed = confirm("Are you sure you want to delete \"" + itemName + "\"?");
  if (!confirmed) return;

  stock.splice(index, 1);
  saveStock(stock);
  showToast("\"" + itemName + "\" has been deleted.");

  // Refresh table if visible
  if (document.getElementById("stock-table-container")) {
    viewAllStock("stock-table-container");
  }
}

// Search stock by name or category
function searchStock(query) {
  const stock = getAllStock();
  if (!query || query.trim() === "") return stock;
  const q = query.toLowerCase();
  return stock.filter(
    item => item.name.toLowerCase().includes(q) ||
            item.category.toLowerCase().includes(q)
  );
}

// Get total stock summary
function getStockSummary() {
  const stock = getAllStock();
  const totalItems    = stock.length;
  const totalQuantity = stock.reduce((sum, item) => sum + item.quantity, 0);
  const totalValue    = stock.reduce((sum, item) => sum + (item.quantity * item.price), 0);
  return { totalItems, totalQuantity, totalValue };
}


/* ─────────────────────────────────────────────
   7. STOCK FORM HANDLERS (Dashboard page)
───────────────────────────────────────────── */

// Handle Insert Stock form submission
function handleInsertStock(event) {
  event.preventDefault();
  const name     = document.getElementById("stock-name").value;
  const category = document.getElementById("stock-category").value;
  const quantity = document.getElementById("stock-quantity").value;
  const price    = document.getElementById("stock-price").value;

  const success = insertStock(name, category, quantity, price);
  if (success) {
    event.target.reset();
    viewAllStock("stock-table-container");
  }
}

// Open the update form pre-filled with existing data
function openUpdateStock(index) {
  const stock = getAllStock();
  const item  = stock[index];
  if (!item) return;

  document.getElementById("update-index").value    = index;
  document.getElementById("update-name").value     = item.name;
  document.getElementById("update-category").value = item.category;
  document.getElementById("update-quantity").value = item.quantity;
  document.getElementById("update-price").value    = item.price;

  const modal = document.getElementById("update-modal");
  if (modal) modal.style.display = "flex";
}

// Handle Update Stock form submission
function handleUpdateStock(event) {
  event.preventDefault();
  const index    = document.getElementById("update-index").value;
  const name     = document.getElementById("update-name").value;
  const category = document.getElementById("update-category").value;
  const quantity = document.getElementById("update-quantity").value;
  const price    = document.getElementById("update-price").value;

  const success = updateStock(Number(index), name, category, quantity, price);
  if (success) {
    closeUpdateModal();
    viewAllStock("stock-table-container");
  }
}

// Close the update modal
function closeUpdateModal() {
  const modal = document.getElementById("update-modal");
  if (modal) modal.style.display = "none";
}


/* ─────────────────────────────────────────────
   8. PAGE INIT — runs on every page load
───────────────────────────────────────────── */

document.addEventListener("DOMContentLoaded", function () {

  // Always highlight the active nav link
  setActiveNavLink();

  // LOGIN page
  const loginForm = document.getElementById("login-form");
  if (loginForm) loginForm.addEventListener("submit", handleLogin);

  // SIGNUP page
  const signupForm = document.getElementById("signup-form");
  if (signupForm) signupForm.addEventListener("submit", handleSignup);

  // CONTACT page
  const contactForm = document.getElementById("contact-form");
  if (contactForm) contactForm.addEventListener("submit", handleContactForm);

  // DASHBOARD — Insert form
  const insertForm = document.getElementById("insert-stock-form");
  if (insertForm) insertForm.addEventListener("submit", handleInsertStock);

  // DASHBOARD — Update form
  const updateForm = document.getElementById("update-stock-form");
  if (updateForm) updateForm.addEventListener("submit", handleUpdateStock);

  // DASHBOARD — load stock table on page open
  if (document.getElementById("stock-table-container")) {
    viewAllStock("stock-table-container");

    // Show summary stats
    const summary = getStockSummary();
    const totalItemsEl    = document.getElementById("stat-total-items");
    const totalQtyEl      = document.getElementById("stat-total-qty");
    const totalValueEl    = document.getElementById("stat-total-value");
    if (totalItemsEl)  totalItemsEl.textContent  = summary.totalItems;
    if (totalQtyEl)    totalQtyEl.textContent     = summary.totalQuantity;
    if (totalValueEl)  totalValueEl.textContent   = "PKR " + summary.totalValue.toLocaleString();
  }

  // DASHBOARD — Search input
  const searchInput = document.getElementById("stock-search");
  if (searchInput) {
    searchInput.addEventListener("input", function () {
      const results   = searchStock(this.value);
      const container = document.getElementById("stock-table-container");
      if (!container) return;
      if (results.length === 0) {
        container.innerHTML = "<p style='color:#888;margin-top:16px;'>No items match your search.</p>";
      } else {
        // Re-render only matched results
        let html = `
          <table class="stock-table">
            <thead><tr>
              <th>#</th><th>Item Name</th><th>Category</th>
              <th>Quantity</th><th>Price (PKR)</th><th>Date Added</th><th>Actions</th>
            </tr></thead><tbody>
        `;
        results.forEach((item, i) => {
          html += `
            <tr>
              <td>${i + 1}</td>
              <td>${item.name}</td>
              <td>${item.category}</td>
              <td>${item.quantity}</td>
              <td>${item.price}</td>
              <td>${item.date}</td>
              <td>
                <button onclick="openUpdateStock(${i})">✏️ Edit</button>
                <button onclick="deleteStock(${i})" style="background:#e53935;">🗑️ Delete</button>
              </td>
            </tr>
          `;
        });
        html += "</tbody></table>";
        container.innerHTML = html;
      }
    });
  }

  // Logout button
  const logoutBtn = document.getElementById("logout-btn");
  if (logoutBtn) logoutBtn.addEventListener("click", handleLogout);

});
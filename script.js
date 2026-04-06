let cart = [];
try {
  cart = JSON.parse(localStorage.getItem("cart")) || [];
} catch (e) {
  cart = [];
  localStorage.setItem("cart", JSON.stringify(cart));
}

document.addEventListener("DOMContentLoaded", () => {
  // ----------------------------
  // SHOW USERNAME IF LOGGED IN
  // ----------------------------
  const user = localStorage.getItem("username");
  const welcome = document.getElementById("welcome-user");

  if (user && welcome) {
    welcome.innerText = "Hello, " + user;
  }

  // ----------------------------
  // BLOCK ACCESS WITHOUT LOGIN
  // ----------------------------
  if (localStorage.getItem("loggedIn") !== "true") {
    window.location.href = "login.html";
  }

  // CART LOGIC is handled by the shared functions below

  // QUANTITY CONTROLS
  window.increaseQty = function(index) {
    if (!cart[index]) return;
    cart[index].quantity++;
    updateCartDisplay();
  };

  window.decreaseQty = function(index) {
    if (!cart[index]) return;
    if (cart[index].quantity > 1) {
      cart[index].quantity--;
    } else {
      cart.splice(index, 1);
    }
    updateCartDisplay();
  };

  window.removeItem = function(index) {
    cart.splice(index, 1);
    updateCartDisplay();
  };

  // ----------------------------
  // BUTTON LINKING
  // ----------------------------
  document.addEventListener("click", function (e) {
    // Add to cart buttons
    if (e.target.classList.contains("btn-add-cart")) {
      const card = e.target.closest(
        ".clothes-products, .health-products, .watch-products, .shoes-product"
      );
      if (!card) return;

      const nameEl = card.querySelector("h5, h6");
      const name = nameEl ? nameEl.innerText.trim() : "Product";
      const priceText = card.querySelector("p") ? card.querySelector("p").innerText : "0";
      const price = parseInt(priceText.replace(/\D/g, "")) || 0;
      const img = card.querySelector("img") ? card.querySelector("img").src : "";

      addToCart(name, price, img);
      return;
    }

    // Disabled cart button opens cart panel
    if (e.target.classList.contains("btn-cart-disabled")) {
      openCart();
      return;
    }
  });

  // ----------------------------
  // CART PANEL OPEN/CLOSE
  // ----------------------------
  const openCartEl = document.getElementById("open-cart") || document.querySelector('.nav-cart');
  const closeCartEl = document.getElementById("close-cart");
  const cartPanelEl = document.getElementById("cart-panel");

  function openCart() {
    if (!cartPanelEl) return;
    cartPanelEl.style.display = 'block';
    setTimeout(() => cartPanelEl.classList.add('active'), 10);
  }

  function closeCart() {
    if (!cartPanelEl) return;
    cartPanelEl.classList.remove('active');
    setTimeout(() => { if (cartPanelEl) cartPanelEl.style.display = 'none'; }, 350);
  }

  if (openCartEl && cartPanelEl) openCartEl.addEventListener('click', openCart);
  if (closeCartEl && cartPanelEl) closeCartEl.addEventListener('click', closeCart);

  // ----------------------------
  // LOGOUT
  // ----------------------------
  const logoutBtns = document.querySelectorAll(".logout-btn");
  logoutBtns.forEach(btn => {
    btn.addEventListener("click", () => {
      localStorage.removeItem('loggedIn');
      localStorage.removeItem('username');
      localStorage.removeItem('cart'); // auto-clear cart on logout
      window.location.href = "login.html";
    });
  });

  window.logout = function() {
    localStorage.removeItem('loggedIn');
    localStorage.removeItem('username');
    localStorage.removeItem('cart');
    window.location.href = 'login.html';
  };

  // ----------------------------
  // CONVERT DISABLED BUTTONS TO WORKING
  // ----------------------------
  function convertDisabledButtons() {
    const disabledBtns = document.querySelectorAll('.btn-cart-disabled');
    disabledBtns.forEach(b => {
      b.classList.remove('btn-cart-disabled');
      b.classList.add('btn-add-cart');
      b.innerText = 'Add Cart';
      b.style.cursor = 'pointer';
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', convertDisabledButtons);
  } else {
    convertDisabledButtons();
  }



  // INIT
  updateCartDisplay();

  // Top menu toggle
  const menuBtn = document.getElementById('menuBtn');
  const menuDropdown = document.getElementById('menuDropdown');
  const menuLogout = document.getElementById('menu-logout');

  if (menuBtn && menuDropdown) {
    menuBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      const open = menuDropdown.classList.toggle('open');
      menuDropdown.setAttribute('aria-hidden', (!open).toString());
      menuBtn.setAttribute('aria-expanded', open.toString());
    });

    // close when clicking outside
    document.addEventListener('click', function () {
      if (menuDropdown.classList.contains('open')) {
        menuDropdown.classList.remove('open');
        menuDropdown.setAttribute('aria-hidden', 'true');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
    });

    // close on Esc
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && menuDropdown.classList.contains('open')) {
        menuDropdown.classList.remove('open');
        menuDropdown.setAttribute('aria-hidden', 'true');
        if (menuBtn) menuBtn.setAttribute('aria-expanded', 'false');
      }
    });
  }

  if (menuLogout) {
    menuLogout.addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('loggedIn');
      localStorage.removeItem('username');
      window.location.href = 'login.html';
    });
  }
});

window.saveAddress = function() {
  const address = {
    name: document.getElementById("name").value,
    address: document.getElementById("address").value,
    mobile: document.getElementById("mobile").value
  };

  if (!address.name || !address.address || !address.mobile) {
    alert("Please fill all fields");
    return;
  }

  localStorage.setItem("deliveryAddress", JSON.stringify(address));
  window.location.href = "payment.html";
};


// new added //
function buyNow(productName, price) {

  // Store product details in localStorage
  localStorage.setItem("productName", productName);
  localStorage.setItem("productPrice", price);

  // Redirect to address page
  window.location.href = "address.html";
}


function saveAddress(event) {
  event.preventDefault();

  const name = document.getElementById("name").value;
  const address = document.getElementById("address").value;
  const city = document.getElementById("city").value;
  const pincode = document.getElementById("pincode").value;

  const fullAddress = name + ", " + address + ", " + city + " - " + pincode;

  localStorage.setItem("deliveryAddress", fullAddress);

  window.location.href = "payment.html";
}


function makePayment(method) {

  localStorage.setItem("paymentMethod", method);

  window.location.href = "confirm.html";
}
document.addEventListener("DOMContentLoaded", function () {

  const form = document.getElementById("addressForm");

  if (form) {
    form.addEventListener("submit", function (event) {
      event.preventDefault();

      const name = document.getElementById("name").value;
      const address = document.getElementById("address").value;
      const city = document.getElementById("city").value;
      const pincode = document.getElementById("pincode").value;

      const fullAddress = name + ", " + address + ", " + city + " - " + pincode;

      localStorage.setItem("deliveryAddress", fullAddress);

      window.location.href = "payment.html";
    });
  }

});

function updateCartDisplay() {

  const cartItemsDiv = document.getElementById("cart-items");
  const cartCountPanel = document.getElementById("cart-count-panel");
  const cartTotalPanel = document.getElementById("cart-total-panel");

  // Header elements (top nav)
  const cartCountHeader = document.getElementById("cart-count");
  const cartTotalHeader = document.getElementById("cart-total");

  if (!cartItemsDiv) return;

  cartItemsDiv.innerHTML = "";

  let totalItems = 0;
  let totalPrice = 0;

  cart.forEach((item, index) => {

    const quantity = parseInt(item.quantity) || 1;
    const price = parseInt(item.price) || 0;

    totalItems += quantity;
    totalPrice += price * quantity;

    cartItemsDiv.innerHTML += `
      <div class="cart-item" style="display:flex;align-items:center;gap:12px;margin-bottom:8px;">
        <img src="${item.img || 'https://via.placeholder.com/72x72?text=No'}" alt="${item.name}" style="width:72px;height:72px;object-fit:cover;border:1px solid #ddd;" onerror="this.onerror=null;this.src='https://via.placeholder.com/72x72?text=No';">
        <div style="flex:1;">
          <p style="margin:0 0 6px 0;font-weight:600;">${item.name}</p>
          <p style="margin:0 0 8px 0;">₹${price} × ${quantity} = ₹${price * quantity}</p>
          <div>
            <button onclick="increaseQty(${index})">+</button>
            <button onclick="decreaseQty(${index})">−</button>
            <button onclick="removeItem(${index})">Remove</button>
          </div>
        </div>
      </div>
    `;
  });

  if (cartCountPanel) cartCountPanel.innerText = totalItems;
  if (cartTotalPanel) cartTotalPanel.innerText = totalPrice;

  if (cartCountHeader) cartCountHeader.innerText = totalItems;
  if (cartTotalHeader) cartTotalHeader.innerText = totalPrice;

  // Also update any summary elements if present on the page
  const summaryItemsEl = document.getElementById("summary-items");
  const summaryPriceEl = document.getElementById("summary-price");
  if (summaryItemsEl) summaryItemsEl.innerText = totalItems;
  if (summaryPriceEl) summaryPriceEl.innerText = totalPrice;

  localStorage.setItem("cart", JSON.stringify(cart));
}


  // removed stale totalPrice line; totals are updated in `updateCartDisplay()`

document.addEventListener("DOMContentLoaded", function () {

  const checkoutBtn = document.getElementById("checkoutBtn");

  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", function () {

      let cart = JSON.parse(localStorage.getItem("cart")) || [];

      if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      window.location.href = "address.html";
    });
  }

});


function addToCart(name, price, img) {

  const numericPrice = parseInt(price) || 0;

  const existing = cart.find(item => item.name === name);

  if (existing) {
    existing.quantity = (parseInt(existing.quantity) || 1) + 1;
  } else {
    cart.push({
      name: name,
      price: numericPrice,
      img: img || "",
      quantity: 1
    });
  }

  updateCartDisplay();
}
  // account html//

  // Switch Sections + Active Menu
function showSection(id, element) {
    document.querySelectorAll('.section').forEach(sec => sec.classList.remove('active'));
    document.querySelectorAll('.sidebar ul li').forEach(li => li.classList.remove('active'));

    document.getElementById(id).classList.add('active');
    element.classList.add('active');
}

// Save Profile (LocalStorage)
function saveProfile() {
    localStorage.setItem("username", username.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("phone", phone.value);

    document.getElementById("displayName").innerText = username.value;
    alert("Profile Saved!");
}

// Save Address
function saveAddress() {
    localStorage.setItem("address", addressText.value);
    alert("Address Saved!");
}

document.addEventListener("DOMContentLoaded", function() {
    const usernameEl = document.getElementById("username");
    const emailEl = document.getElementById("email");
    const phoneEl = document.getElementById("phone");
    const addressTextEl = document.getElementById("addressText");
    const displayNameEl = document.getElementById("displayName");
    const profileImageEl = document.getElementById("profileImage");
    const imageUploadEl = document.getElementById("imageUpload");

    if (usernameEl) usernameEl.value = localStorage.getItem("username") || "";
    if (emailEl) emailEl.value = localStorage.getItem("email") || "";
    if (phoneEl) phoneEl.value = localStorage.getItem("phone") || "";
    if (addressTextEl) addressTextEl.value = localStorage.getItem("address") || "";
    if (displayNameEl) displayNameEl.innerText = localStorage.getItem("username") || "Your Name";

    if (imageUploadEl && profileImageEl) {
        imageUploadEl.addEventListener("change", function() {
            const reader = new FileReader();
            reader.onload = function(e) {
                profileImageEl.src = e.target.result;
                localStorage.setItem("profileImage", e.target.result);
            };
            if (this.files && this.files[0]) {
                reader.readAsDataURL(this.files[0]);
            }
        });
    }

    if (profileImageEl && localStorage.getItem("profileImage")) {
        profileImageEl.src = localStorage.getItem("profileImage");
    }
});

// Mobile Toggle
function toggleMenu(){
    document.getElementById("sidebar").classList.toggle("show");
}

// Enable Edit Mode
function enableEdit() {
    document.getElementById("username").disabled = false;
    document.getElementById("email").disabled = false;
    document.getElementById("phone").disabled = false;

    document.getElementById("editBtn").style.display = "none";
    document.getElementById("saveBtn").style.display = "inline-block";
}

// Save Profile
function saveProfile() {
    localStorage.setItem("username", username.value);
    localStorage.setItem("email", email.value);
    localStorage.setItem("phone", phone.value);

    document.getElementById("displayName").innerText = username.value;

    document.getElementById("username").disabled = true;
    document.getElementById("email").disabled = true;
    document.getElementById("phone").disabled = true;

    document.getElementById("editBtn").style.display = "inline-block";
    document.getElementById("saveBtn").style.display = "none";

    alert("Profile Updated Successfully!");
}


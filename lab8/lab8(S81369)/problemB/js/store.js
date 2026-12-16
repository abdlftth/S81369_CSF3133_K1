/* =========================================================
   TechZone Gadget Store — Cart, Modal & Toast Interactivity
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // Store cart items as an array of objects: { name, price, qty }
  const cart = [];

  // DOM References
  const cartCountBadge = document.getElementById("cartCount");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartEmptyMsg = document.getElementById("cartEmptyMsg");
  const cartSummary = document.getElementById("cartSummary");
  const cartTotalEl = document.getElementById("cartTotal");
  const deliveryNoteEl = document.getElementById("deliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  // Bootstrap Toast setup
  const toastEl = document.getElementById("cartToast");
  const toastBodyEl = document.getElementById("cartToastBody");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2500 }) : null;

  // Format numbers as Malaysian Ringgit (RM 0.00)
  const formatRM = (amount) => `RM ${amount.toFixed(2)}`;

  // Re-render Cart Counter Badge & Modal Content
  const renderCart = () => {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalAmount = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    // Update navbar badge count
    if (cartCountBadge) {
      cartCountBadge.firstChild.nodeValue = `${totalItems} `;
    }

    if (!cartItemsList || !cartEmptyMsg || !cartSummary || !cartTotalEl) return;

    if (cart.length === 0) {
      cartEmptyMsg.classList.remove("d-none");
      cartItemsList.classList.add("d-none");
      cartSummary.classList.add("d-none");
      clearCartBtn?.classList.add("d-none");
      checkoutBtn?.classList.add("d-none");
      cartItemsList.innerHTML = "";
      return;
    }

    cartEmptyMsg.classList.add("d-none");
    cartItemsList.classList.remove("d-none");
    cartSummary.classList.remove("d-none");
    clearCartBtn?.classList.remove("d-none");
    checkoutBtn?.classList.remove("d-none");

    cartItemsList.innerHTML = cart
      .map(
        (item, index) => `
        <li class="list-group-item d-flex justify-content-between align-items-center px-0">
          <div>
            <div class="fw-semibold">${item.name}</div>
            <small class="text-muted">${formatRM(item.price)} &times; ${item.qty}</small>
          </div>
          <div class="d-flex align-items-center gap-2">
            <span class="fw-bold">${formatRM(item.price * item.qty)}</span>
            <button type="button" class="btn btn-sm btn-outline-secondary remove-item-btn" data-index="${index}" aria-label="Remove ${item.name}">&times;</button>
          </div>
        </li>
      `
      )
      .join("");

    cartTotalEl.textContent = formatRM(totalAmount);

    if (deliveryNoteEl) {
      if (totalAmount > 100) {
        deliveryNoteEl.textContent = "Eligible for FREE campus delivery!";
        deliveryNoteEl.className = "small text-success fw-medium mb-0";
      } else {
        const remaining = 100.01 - totalAmount;
        deliveryNoteEl.textContent = `Add ${formatRM(remaining)} more to unlock free campus delivery.`;
        deliveryNoteEl.className = "small text-muted mb-0";
      }
    }
  };

  // Handle "Add to Cart" Button Clicks
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      // Show confirmation toast
      if (cartToast && toastBodyEl) {
        toastBodyEl.textContent = `${name} (${formatRM(price)}) added to your cart.`;
        cartToast.show();
      }
    });
  });

  // Handle removing a single item from the cart modal
  cartItemsList?.addEventListener("click", (event) => {
    const removeBtn = event.target.closest(".remove-item-btn");
    if (!removeBtn) return;

    const index = parseInt(removeBtn.getAttribute("data-index"), 10);
    if (!Number.isNaN(index)) {
      cart.splice(index, 1);
      renderCart();
    }
  });

  // Clear entire cart
  clearCartBtn?.addEventListener("click", () => {
    cart.length = 0;
    renderCart();
  });

  // Checkout action
  checkoutBtn?.addEventListener("click", () => {
    const finalTotal = cartTotalEl?.textContent || "RM 0.00";
    cart.length = 0;
    renderCart();

    if (cartToast && toastBodyEl) {
      toastBodyEl.textContent = `Order placed (${finalTotal})! Thank you for shopping at TechZone.`;
      cartToast.show();
    }
  });

  // Update active navigation link on click & collapse mobile navbar
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  const mobileMenu = document.getElementById("menu");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      navLinks.forEach((item) => {
        item.classList.remove("active");
        item.removeAttribute("aria-current");
      });
      link.classList.add("active");
      link.setAttribute("aria-current", "page");

      if (mobileMenu && mobileMenu.classList.contains("show")) {
        bootstrap.Collapse.getOrCreateInstance(mobileMenu).hide();
      }
    });
  });

  // Contact form validation
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");

  contactForm?.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    if (!contactForm.checkValidity()) {
      contactForm.classList.add("was-validated");
      contactSuccess?.classList.add("d-none");
      return;
    }

    contactSuccess?.classList.remove("d-none");
    contactForm.reset();
    contactForm.classList.remove("was-validated");
  });
});
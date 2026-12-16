/* =========================================================
   Pantai Permai Resort — Interactive Behaviours
   ========================================================= */

document.addEventListener("DOMContentLoaded", () => {
  // 1. Set current copyright year dynamically in the footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // 2. Close mobile navigation menu after tapping a nav link
  const mainNav = document.getElementById("mainNav");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (mainNav && mainNav.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(mainNav);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight the active navigation link based on scroll position
  const sections = document.querySelectorAll("header[id], section[id]");

  const updateActiveNav = () => {
    const scrollPos = window.scrollY + 140;

    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          link.removeAttribute("aria-current");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
            link.setAttribute("aria-current", "page");
          }
        });
      }
    });
  };

  window.addEventListener("scroll", updateActiveNav);
  updateActiveNav();

  // 4. Pre-select room when clicking "Book" on any room card
  const roomSelect = document.getElementById("roomType");
  const bookButtons = document.querySelectorAll(".book-room-btn");

  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 5. Apply promo code from "Today's Offer" modal and scroll to form
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const specialRequestInput = document.getElementById("specialRequest");

  if (claimOfferBtn && roomSelect && specialRequestInput) {
    claimOfferBtn.addEventListener("click", () => {
      roomSelect.value = "Sea View Deluxe";
      if (!specialRequestInput.value.includes("SUNRISE15")) {
        specialRequestInput.value = "Promo code: SUNRISE15 (15% off Sea View Deluxe)";
      }
      document.getElementById("contact")?.scrollIntoView({ behavior: "smooth" });
    });
  }

  // 6. Bootstrap 5 Form Validation & Confirmation Alert
  const bookingForm = document.getElementById("bookingForm");
  const bookingAlert = document.getElementById("bookingAlert");
  const bookingAlertMessage = document.getElementById("bookingAlertMessage");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (!bookingForm.checkValidity()) {
        bookingForm.classList.add("was-validated");
        if (bookingAlert) {
          bookingAlert.classList.add("d-none");
        }
        return;
      }

      // Form is valid: display confirmation alert
      const guestName = document.getElementById("fullName").value.trim();
      const chosenRoom = roomSelect.value;

      if (bookingAlert && bookingAlertMessage) {
        bookingAlertMessage.textContent = `Thank you, ${guestName}! Your enquiry for the ${chosenRoom} has been received. We will confirm your reservation via email shortly.`;
        bookingAlert.classList.remove("d-none");
      }

      bookingForm.reset();
      bookingForm.classList.remove("was-validated");
    });
  }
});
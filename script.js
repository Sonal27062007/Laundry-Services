/*
  Task 20 - Laundry Services Web App

  IMPORTANT:
  Put your own EmailJS values below before testing email confirmation.
*/

const EMAILJS_PUBLIC_KEY = "3tJ5tlhPVTJsnw4Dx";
const EMAILJS_SERVICE_ID = "service_kxrr51u";
const EMAILJS_TEMPLATE_ID = "template_v4c3ur8";

if (window.emailjs) {
  emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
  });
}

const cart = [];

const addButtons = document.querySelectorAll(".add-btn");
const cartItems = document.getElementById("cartItems");
const totalAmount = document.getElementById("totalAmount");
const bookingForm = document.getElementById("bookingForm");
const bookingMessage = document.getElementById("bookingMessage");

function updateCart() {
  cartItems.innerHTML = "";

  if (cart.length === 0) {
    cartItems.innerHTML = '<p class="empty-cart">No items added yet.</p>';
  }

  let total = 0;

  cart.forEach(function (item, index) {
    total += item.price;

    const row = document.createElement("div");
    row.className = "cart-row";

    row.innerHTML = `
      <div>
        <strong>${item.name}</strong>
        <div>$${item.price}</div>
      </div>
      <button type="button" data-index="${index}">Remove Now</button>
    `;

    cartItems.appendChild(row);
  });

  totalAmount.textContent = total;
}

addButtons.forEach(function (button) {
  button.addEventListener("click", function () {
    const name = button.dataset.name;
    const price = Number(button.dataset.price);

    cart.push({
      name: name,
      price: price
    });

    updateCart();
  });
});

cartItems.addEventListener("click", function (event) {
  if (event.target.tagName === "BUTTON") {
    const index = Number(event.target.dataset.index);
    cart.splice(index, 1);
    updateCart();
  }
});

bookingForm.addEventListener("submit", async function (event) {
  event.preventDefault();

  if (cart.length === 0) {
    bookingMessage.textContent = "Please add at least one service before booking.";
    bookingMessage.style.color = "#c62828";
    return;
  }

  const name = document.getElementById("fullName").value.trim();
  const email = document.getElementById("email").value.trim();
  const phone = document.getElementById("phone").value.trim();

  if (!name || !email || !phone) {
    bookingMessage.textContent = "Please fill in all booking details.";
    bookingMessage.style.color = "#c62828";
    return;
  }

  const itemsText = cart.map(function (item) {
    return item.name + " - $" + item.price;
  }).join(", ");

  const total = cart.reduce(function (sum, item) {
    return sum + item.price;
  }, 0);

  if (
    EMAILJS_PUBLIC_KEY === "YOUR_PUBLIC_KEY" ||
    EMAILJS_SERVICE_ID === "YOUR_SERVICE_ID" ||
    EMAILJS_TEMPLATE_ID === "YOUR_TEMPLATE_ID"
  ) {
    bookingMessage.textContent =
      "EmailJS is not configured yet. Add your own EmailJS keys in script.js and test again.";
    bookingMessage.style.color = "#c62828";
    return;
  }

  bookingMessage.textContent = "Sending confirmation...";

  const templateParams = {
    name: name,
    email: email,
    phone: phone,
    services: itemsText,
    total: "$" + total
  };

  try {
    await emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    bookingMessage.textContent =
      "Thank you for Booking the Service We will get back to you soon!";
    bookingMessage.style.color = "#18864b";

    bookingForm.reset();
    cart.length = 0;
    updateCart();
  } catch (error) {
    console.error("EmailJS error:", error);
    bookingMessage.textContent =
      "Booking could not be confirmed. Check your EmailJS settings and try again.";
    bookingMessage.style.color = "#c62828";
  }
});

const newsletterForm = document.getElementById("newsletterForm");
const newsletterMessage = document.getElementById("newsletterMessage");

newsletterForm.addEventListener("submit", function (event) {
  event.preventDefault();
  newsletterMessage.textContent =
    "Thank you for subscribing to our newsletter!";
  newsletterForm.reset();
});

const menuBtn = document.getElementById("menuBtn");
const navMenu = document.getElementById("navMenu");

menuBtn.addEventListener("click", function () {
  navMenu.classList.toggle("open");
});

navMenu.addEventListener("click", function (event) {
  if (event.target.tagName === "A") {
    navMenu.classList.remove("open");
  }
});

updateCart();

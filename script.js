"use strict";

document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("bookingForm");

  if (form) {
    form.addEventListener("submit", async function (event) {
      event.preventDefault();

      const data = {
        name: document.getElementById("name").value,
        phone: document.getElementById("phone").value,
        destination: document.getElementById("destination").value,
        numberofpeople: document.getElementById("numberofpeople").value,
        date: document.getElementById("date").value
      };

      try {
        const response = await fetch("https://script.google.com/macros/s/AKfycbyJWFghRWItQGg7MxHFvhWNkgNo3ezLJoC5APpmO-h78dsh10aejOvu8Jrci-RpG9pFUw/exec", {
          method: "POST",
          headers: {
            "Content-Type": "application/json"
          },
          body: JSON.stringify(data)
        });

        if (!response.ok) {
          throw new Error(`HTTP error ${response.status}`);
        }

        alert("Booking sent successfully ✅");
        form.reset();
      } catch (error) {
        alert("Error sending booking ❌");
        console.error(error);
      }
    });
  }
});

function payNow() {
  alert("Redirecting to payment gateway...");
  window.open("https://razorpay.com", "_blank");
}

function toggleDarkMode() {
  document.body.classList.toggle("dark-mode");
}

function animateCounter(id, target) {
  const element = document.getElementById(id);
  if (!element) {
    return;
  }

  let count = 0;
  const interval = setInterval(() => {
    count += 5;
    element.innerText = count;

    if (count >= target) {
      clearInterval(interval);
      element.innerText = target;
    }
  }, 20);
}

function topFunction() {
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function toggleMenu() {
  const navLinks = document.getElementById("navLinks");
  if (navLinks) {
    navLinks.classList.toggle("active");
  }
}

function sendBooking(event) {
  event.preventDefault();

  const data = {
    name: document.getElementById("name").value,
    phone: document.getElementById("phone").value,
    destination: document.getElementById("destination").value,
    number: document.getElementById("numberofpeople").value,
    date: document.getElementById("date").value
  };

  fetch("https://script.google.com/macros/s/AKfycbyJWFghRWItQGg7MxHFvhWNkgNo3ezLJoC5APpmO-h78dsh10aejOvu8Jrci-RpG9pFUw/exec", {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify(data)
  })
    .then(response => response.json())
    .then(result => {
      alert("Booking successful ✅ We will contact you soon!");
      console.log(result);
    })
    .catch(error => {
      alert("Error sending booking ❌");
      console.error(error);
    });
}

function bookPackage(packageName) {
  const message = "Hello AJ Holidays 👋 I want to book: " + packageName;
  const url = "https://wa.me/919786232860?text=" + encodeURIComponent(message);
  window.open(url, "_blank");
}

function payNowWhatsApp() {
  const url = "https://wa.me/919786232860?text=" + encodeURIComponent("Hello AJ Holidays 👋 I want to pay now for my booking.");
  window.open(url, "_blank");
}

const images = [
  "https://source.unsplash.com/1200x500/?beach",
  "https://source.unsplash.com/1200x500/?mountains",
  "https://source.unsplash.com/1200x500/?temple",
  "https://source.unsplash.com/1200x500/?kerala"
];

let slideIndex = 0;
setInterval(() => {
  const slideImg = document.getElementById("slideImg");
  if (!slideImg) {
    return;
  }
  slideIndex = (slideIndex + 1) % images.length;
  slideImg.src = images[slideIndex];
}, 3000);


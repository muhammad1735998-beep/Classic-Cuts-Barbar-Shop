// Contact form practice: show a message without reloading the page.
const contactForm = document.getElementById("contactForm");
if (contactForm) {
  contactForm.addEventListener("submit", function(event) {
    event.preventDefault();
    const userName = document.getElementById("name").value;
    document.getElementById("formMessage").textContent =
      "Thank you, " + userName + "! Your demo message has been received.";
    contactForm.reset();
  });
}
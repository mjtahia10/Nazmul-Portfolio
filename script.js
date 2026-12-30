const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

menuToggle.addEventListener("click", () => {
  const isOpen = navLinks.classList.toggle("active");
  menuToggle.setAttribute("aria-expanded", isOpen);
});

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", () => {
    navLinks.classList.remove("active");
    menuToggle.setAttribute("aria-expanded", "false");
  });
});



document.getElementById("year").textContent =
  new Date().getFullYear();



const dateInput = document.getElementById("appointmentDate");

const today = new Date();

const localToday = new Date(
  today.getTime() - today.getTimezoneOffset() * 60000
).toISOString().split("T")[0];

dateInput.min = localToday;


/* =====================================
   EMAILJS CONFIGURATION
===================================== */

// Replace these with your actual EmailJS details.

const EMAILJS_PUBLIC_KEY = "WOOOpETRsJdIe3rrf";

const EMAILJS_SERVICE_ID = "service_2s6unnn";

const EMAILJS_TEMPLATE_ID = "template_1etlnf8";

const emailjsConfigured =
  EMAILJS_PUBLIC_KEY !== "YOUR_PUBLIC_KEY" &&
  EMAILJS_SERVICE_ID !== "YOUR_SERVICE_ID" &&
  EMAILJS_TEMPLATE_ID !== "YOUR_TEMPLATE_ID";


/* =====================================
   INITIALIZE EMAILJS
===================================== */

if (window.emailjs && emailjsConfigured) {
  window.emailjs.init({
    publicKey: EMAILJS_PUBLIC_KEY
  });
}


/* =====================================
   APPOINTMENT FORM
===================================== */

const appointmentForm =
  document.getElementById("appointmentForm");

const formStatus =
  document.getElementById("formStatus");

const submitButton =
  appointmentForm.querySelector('button[type="submit"]');


appointmentForm.addEventListener("submit", async function(event) {

  event.preventDefault();

  if (!appointmentForm.reportValidity()) {
    return;
  }

  if (!emailjsConfigured) {
    formStatus.textContent =
      "Email notification is not configured yet.";
    formStatus.style.color = "#c0392b";
    return;
  }

  if (!window.emailjs) {
    formStatus.textContent =
      "Email service is unavailable. Please try again later.";
    formStatus.style.color = "#c0392b";
    return;
  }

  submitButton.disabled = true;

  submitButton.textContent = "Sending Request...";

  formStatus.textContent = "";

  // Collect form information

  const formData = new FormData(appointmentForm);

  const templateParams = {

    visitor_name: formData.get("visitor_name"),

    visitor_phone: formData.get("visitor_phone"),

    visitor_email:
      formData.get("visitor_email") || "Not provided",

    service: formData.get("service"),

    appointment_date:
      formData.get("appointment_date"),

    appointment_time:
      formData.get("appointment_time"),

    message:
      formData.get("message") || "No additional message"

  };


  try {

    await window.emailjs.send(
      EMAILJS_SERVICE_ID,
      EMAILJS_TEMPLATE_ID,
      templateParams
    );

    formStatus.textContent =
      "Your appointment request has been sent successfully! I will contact you soon.";

    formStatus.style.color = "#16803c";

    appointmentForm.reset();

    // Reset minimum date after form reset
    dateInput.min = localToday;

  } catch (error) {

    console.error("EmailJS Error:", error);

    formStatus.textContent =
      "Sorry! Your request could not be sent. Please try again.";

    formStatus.style.color = "#c0392b";

  } finally {

    submitButton.disabled = false;

    submitButton.textContent =
      "Submit Appointment Request";

  }

});

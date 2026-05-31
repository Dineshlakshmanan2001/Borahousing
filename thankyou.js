document.addEventListener("DOMContentLoaded", function () {
  const homeFormData = JSON.parse(localStorage.getItem("homeFormData"));
  const careerFormData = JSON.parse(localStorage.getItem("careerFormData"));

  const homeSection = document.getElementById("homeDetails");
  const careerSection = document.getElementById("careerDetails");

  // Hide both sections by default
  if (homeSection) homeSection.style.display = "none";
  if (careerSection) careerSection.style.display = "none";

  // Show career form data if exists
  if (careerFormData) {
    document.getElementById("careerName").textContent = careerFormData.name || "";
    document.getElementById("careerEmail").textContent = careerFormData.email || "";
    document.getElementById("careerPhone").textContent = careerFormData.phone || "";
    document.getElementById("careerPosition").textContent = careerFormData.applyFor || "";
    document.getElementById("careerMessage").textContent = careerFormData.resume || "";
    if (careerSection) careerSection.style.display = "block";

    // Clear career data after showing
    localStorage.removeItem("careerFormData");
    return; // stop, don’t show home form
  }

  // Show home form data if exists
  if (homeFormData) {
    document.getElementById("thankName").textContent = homeFormData.name || "";
    document.getElementById("thankNumber").textContent = homeFormData.number || "";
    document.getElementById("thankEmail").textContent = homeFormData.email || "";
    document.getElementById("thankMessage").textContent = homeFormData.message || "";
    if (homeSection) homeSection.style.display = "block";

    // Clear home data after showing
    localStorage.removeItem("homeFormData");
  }
});













const jointFormData = JSON.parse(localStorage.getItem("jointFormData"));
const jointSection = document.getElementById("jointDetails");

if (jointFormData && jointSection) {
  document.getElementById("jointName").textContent = jointFormData.name || "";
  document.getElementById("jointEmail").textContent = jointFormData.email || "";
  document.getElementById("jointContact").textContent = jointFormData.contact || "";
  document.getElementById("jointAltContact").textContent = jointFormData.altContact || "";
  document.getElementById("jointLocation").textContent = jointFormData.location || "";
  document.getElementById("jointLandSize").textContent = jointFormData.landSize || "";
  jointSection.style.display = "block";

  localStorage.removeItem("jointFormData");
}










document.addEventListener("DOMContentLoaded", function () {
  const contactSection = document.getElementById("contactDetails");

  // Get contact data from localStorage
  const contactFormData = JSON.parse(localStorage.getItem("contactFormData"));

  if (contactFormData && contactSection) {
    document.getElementById("contactFirstName").textContent = contactFormData.firstName || "";
    document.getElementById("contactLastName").textContent = contactFormData.lastName || "";
    document.getElementById("contactEmail").textContent = contactFormData.email || "";
    document.getElementById("contactPhone").textContent = contactFormData.phone || "";
    document.getElementById("contactMessage").textContent = contactFormData.message || "";

    // Show the contact section
    contactSection.style.display = "block";

    // Remove data so it doesn’t appear again if user refreshes
    localStorage.removeItem("contactFormData");
  }
});










document.addEventListener("DOMContentLoaded", function () {
  // TEAK FORM DATA
  const teakData = JSON.parse(localStorage.getItem("teakFormData"));
  const teakSection = document.getElementById("teakDetails");

  if (teakData && teakSection) {
    document.getElementById("teakFirstName").textContent = teakData.firstName || "";
    document.getElementById("teakLastName").textContent = teakData.lastName || "";
    document.getElementById("teakEmail").textContent = teakData.email || "";
    document.getElementById("teakPhone").textContent = teakData.phone || "";
    document.getElementById("teakMessage").textContent = teakData.message || "";

    teakSection.style.display = "block";

    // Remove data so it doesn’t show again on refresh
    localStorage.removeItem("teakFormData");
    return;
  }

  // You can add other forms here (homeForm, careerForm, contactForm, jointForm) in the same style
});

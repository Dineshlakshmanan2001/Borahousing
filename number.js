function animateCountUp(element, endValue, duration = 2000) {
  let startValue = 0;
  let startTime = null;

  function updateNumber(currentTime) {
    if (!startTime) startTime = currentTime;
    const progress = currentTime - startTime;
    const current = Math.min(Math.floor((progress / duration) * endValue), endValue);
    element.textContent = current.toLocaleString(); // Format with commas

    if (current < endValue) {
      requestAnimationFrame(updateNumber);
    }
  }

  requestAnimationFrame(updateNumber);
}

// Use Intersection Observer to detect when the element is in view
const observer = new IntersectionObserver((entries, observer) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const el = entry.target;
      const target = parseInt(el.textContent.replace(/,/g, ''));
      el.textContent = "0";
      animateCountUp(el, target, 1500);
      observer.unobserve(el); // Run only once
    }
  });
}, {
  threshold: 0.6, // 60% visible
});

// Attach observer to all .count elements
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll(".count").forEach(counter => {
    observer.observe(counter);
  });
});

















  





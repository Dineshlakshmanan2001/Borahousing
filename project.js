
  document.addEventListener('DOMContentLoaded', () => {
    const heading = document.querySelector('.section-heading');

    const animate = () => {
      // Remove .active and reflow to restart animation
      heading.classList.remove('active');
      void heading.offsetWidth; // <- This forces reflow
      heading.classList.add('active');
    };

    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          animate();
        }
      });
    }, {
      threshold: 0.5
    });

    observer.observe(heading);

    // Run once on load if already visible
    const bounding = heading.getBoundingClientRect();
    if (bounding.top >= 0 && bounding.bottom <= window.innerHeight) {
      animate();
    }
  });







  
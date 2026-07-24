const Mobile = innerWidth < 768;

ScrollReveal().reveal(".hero-badge, .hero h1, .hero p, .hero-btns", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
  easing: "cubic-bezier(0.5, 0, 0, 1)",
  interval: 100,
});

ScrollReveal().reveal(".section-header", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
});

ScrollReveal().reveal(".feature-card", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
  interval: 120,
});

ScrollReveal().reveal(".depoimento-card", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
  interval: 120,
});

ScrollReveal().reveal(".cta-box", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
});
ScrollReveal().reveal(".footer,.footer-bottom,", {
  distance: "90px",
  origin: "bottom",
  duration: 600,
  interval: 120,
  easing: "cubic-bezier(0.5, 0, 0, 1)",
});

ScrollReveal().reveal(".footer-contact,.footer-links", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
  interval: 200,
  delay: 500,
});

ScrollReveal().reveal(".page-cta-box", {
  distance: "20px",
  origin: "bottom",
  duration: 600,
  delay: 500,
  easing: "cubic-bezier(0.5, 0, 0, 1)",
});

ScrollReveal().reveal(".contact-card, .form-group", {
  distance: "40px",
  duration: 1000,
  delay: 550,
  origin: Mobile ? "left" : "bottom",
  interval: 900,
  reset: false,
});
ScrollReveal().reveal(".social-links-contact", {
  distance: "40px",
  duration: 1000,
  delay: 550,
  origin: "bottom",
  interval: 900,
  reset: false,
});

ScrollReveal().reveal(".contactos-mapa", {
  distance: "40px",
  duration: 1000,
  delay: 550,
  origin: Mobile ? "bottom" : "right",
  interval: 900,
  reset: false,
});

ScrollReveal().reveal(".info-card", {
  distance: "20px",
  origin: Mobile ? "left" : "right",
  duration: 600,
  interval: 900,
  delay: 550,
});

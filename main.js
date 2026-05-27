// --- SCROLL OBSERVER (Animations) ---
const observerOptions = {
  root: null,
  rootMargin: '0px',
  threshold: 0.15
};

const observer = new IntersectionObserver((entries, obs) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('is-visible');
      
      // If it's the stats section, trigger counter
      if (entry.target.classList.contains('section-performance') || entry.target.querySelector('.count-up')) {
        const counters = entry.target.querySelectorAll('.count-up');
        counters.forEach(counter => animateCounter(counter));
      }

      obs.unobserve(entry.target);
    }
  });
}, observerOptions);

document.querySelectorAll('.fade-up, .slide-left, .slide-right, .section-performance').forEach(el => {
  observer.observe(el);
});


// --- STAT COUNTER LOGIC ---
// easeOutExpo function
const easeOutExpo = (t, b, c, d) => {
  return (t === d) ? b + c : c * (-Math.pow(2, -10 * t / d) + 1) + b;
};

function animateCounter(el) {
  if (el.classList.contains('counted')) return;
  el.classList.add('counted');
  
  const target = parseInt(el.getAttribute('data-target'), 10);
  const duration = 2000;
  let start = null;

  function step(timestamp) {
    if (!start) start = timestamp;
    const progress = timestamp - start;
    
    // t: current time, b: start value, c: change in value, d: duration
    const current = Math.floor(easeOutExpo(progress, 0, target, duration));
    
    el.textContent = current;
    
    if (progress < duration) {
      window.requestAnimationFrame(step);
    } else {
      el.textContent = target;
    }
  }
  
  window.requestAnimationFrame(step);
}


// --- NAVBAR & FLOATING WHATSAPP SCROLL LOGIC ---
const navbar = document.getElementById('navbar');
const floatingWa = document.getElementById('floating-wa');

window.addEventListener('scroll', () => {
  const scrollPos = window.scrollY;
  
  // Navbar blur effect
  if (scrollPos > 60) {
    navbar.classList.add('scrolled');
  } else {
    navbar.classList.remove('scrolled');
  }

  // Floating WhatsApp visibility (Desktop check via CSS media query, but we toggle class here)
  if (window.innerWidth >= 768) {
    if (scrollPos > 300) {
      floatingWa.classList.add('is-visible');
    } else {
      floatingWa.classList.remove('is-visible');
    }
  } else {
    // On mobile, it's always visible (controlled via CSS opacity: 1 by default, but let's ensure it)
    floatingWa.classList.add('is-visible');
  }
});


// --- CURRENCY SWITCHER LOGIC ---
const currBtns = document.querySelectorAll('.curr-btn');
const priceValues = document.querySelectorAll('.price-value');
const priceCurrencies = document.querySelectorAll('.price-currency');

currBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    // Remove active class
    currBtns.forEach(b => b.classList.remove('active'));
    // Add active class
    btn.classList.add('active');
    
    const selectedCurrency = btn.getAttribute('data-curr');
    
    priceValues.forEach(el => {
      // Fade out
      el.style.opacity = '0';
      
      setTimeout(() => {
        // Update value
        let val = el.getAttribute(`data-${selectedCurrency.toLowerCase()}`);
        if (!val) val = el.getAttribute('data-base'); // fallback to EGP
        
        // Format with commas
        el.textContent = parseInt(val, 10).toLocaleString('en-US');
        
        // Fade in
        el.style.opacity = '1';
      }, 150);
    });
    
    // Update currency labels
    priceCurrencies.forEach(el => {
      el.style.opacity = '0';
      setTimeout(() => {
        el.textContent = selectedCurrency;
        el.style.opacity = '1';
      }, 150);
    });
  });
});


// --- MOBILE CAROUSEL LOGIC (Dots & Opacity) ---
const carouselCards = document.querySelectorAll('.rental-card');
const carouselDots = document.querySelectorAll('.carousel-dots .dot');

if (carouselCards.length > 0) {
  const carouselObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      // Find index of the card
      const index = Array.from(carouselCards).indexOf(entry.target);
      
      if (entry.isIntersecting) {
        entry.target.classList.add('is-active');
        if (carouselDots[index]) {
          carouselDots[index].classList.add('active');
        }
      } else {
        entry.target.classList.remove('is-active');
        if (carouselDots[index]) {
          carouselDots[index].classList.remove('active');
        }
      }
    });
  }, {
    root: document.querySelector('.carousel-track'),
    rootMargin: '0px',
    threshold: 0.8 // Card must be >80% visible
  });

  carouselCards.forEach(card => carouselObserver.observe(card));
}

// Format initial prices
priceValues.forEach(el => {
  const val = el.textContent;
  el.textContent = parseInt(val.replace(/,/g, ''), 10).toLocaleString('en-US');
});

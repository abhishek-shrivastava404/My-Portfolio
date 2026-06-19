/* ==========================================================================
   INTERACTION ENGINE & ANIMATIONS - ABHISHEK SHRIVASTAVA PORTFOLIO
   ========================================================================== */

document.addEventListener('DOMContentLoaded', () => {
  
  // 1. NEURAL NETWORK CANVAS BACKGROUND
  initNeuralNetwork();

  // 2. MOBILE NAVIGATION
  initMobileNav();

  // 3. TYPEWRITER EFFECT
  initTypewriter();

  // 4. STATS COUNTER ANIMATION
  initCounters();

  // 5. SCROLL REVEAL EFFECT
  initScrollReveal();

  // 6. SPOTLIGHT CARDS
  initSpotlightCards();

  // 7. MAGNETIC BUTTONS
  initMagneticButtons();

  // 8. SENTINELSHIELD JIT VISUALIZER
  initSentinelShieldVisualizer();

  // 9. CERTIFICATIONS SEARCH & FILTER
  initCertificationsFilter();

  // 10. CONTACT FORM HANDLER
  initContactForm();

  // 11. SCROLL SPY FOR NAV LINKS & STICKY HEADER
  initScrollSpyAndHeader();

  // 12. ACHIEVEMENTS MODAL
  initAchievementsModal();
});

/* ==========================================================================
   1. NEURAL NETWORK CANVAS BACKGROUND
   ========================================================================== */
function initNeuralNetwork() {
  const canvas = document.getElementById('bg-canvas');
  if (!canvas) return;

  const ctx = canvas.getContext('2d');
  let width = canvas.width = window.innerWidth;
  let height = canvas.height = window.innerHeight;

  let particles = [];
  const maxParticles = Math.min(60, Math.floor((width * height) / 25000)); // Adaptive count
  const connectionDistance = 120;
  let mouse = { x: null, y: null, active: false };

  class Particle {
    constructor() {
      this.x = Math.random() * width;
      this.y = Math.random() * height;
      this.vx = (Math.random() - 0.5) * 0.4;
      this.vy = (Math.random() - 0.5) * 0.4;
      this.radius = Math.random() * 2 + 1;
    }

    update() {
      this.x += this.vx;
      this.y += this.vy;

      // Bounce off walls
      if (this.x < 0 || this.x > width) this.vx = -this.vx;
      if (this.y < 0 || this.y > height) this.vy = -this.vy;
    }

    draw() {
      ctx.beginPath();
      ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(34, 211, 238, 0.4)';
      ctx.fill();
    }
  }

  function setup() {
    particles = [];
    for (let i = 0; i < maxParticles; i++) {
      particles.push(new Particle());
    }
  }

  function loop() {
    ctx.clearRect(0, 0, width, height);

    // Draw particles
    particles.forEach(p => {
      p.update();
      p.draw();
    });

    // Draw connections
    for (let i = 0; i < particles.length; i++) {
      for (let j = i + 1; j < particles.length; j++) {
        const p1 = particles[i];
        const p2 = particles[j];
        const dx = p1.x - p2.x;
        const dy = p1.y - p2.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < connectionDistance) {
          const alpha = (1 - dist / connectionDistance) * 0.15;
          ctx.beginPath();
          ctx.moveTo(p1.x, p1.y);
          ctx.lineTo(p2.x, p2.y);
          ctx.strokeStyle = `rgba(59, 130, 246, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }

      // Connect to mouse
      if (mouse.active) {
        const p = particles[i];
        const dx = p.x - mouse.x;
        const dy = p.y - mouse.y;
        const dist = Math.sqrt(dx * dx + dy * dy);

        if (dist < 200) {
          const alpha = (1 - dist / 200) * 0.25;
          ctx.beginPath();
          ctx.moveTo(p.x, p.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.strokeStyle = `rgba(34, 211, 238, ${alpha})`;
          ctx.lineWidth = 1;
          ctx.stroke();
        }
      }
    }

    requestAnimationFrame(loop);
  }

  // Event Listeners
  window.addEventListener('resize', () => {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;
    setup();
  });

  const mouseTarget = document.getElementById('hero') || window;
  mouseTarget.addEventListener('mousemove', (e) => {
    mouse.x = e.clientX;
    mouse.y = e.clientY;
    mouse.active = true;

    // Trigger mouse-follow glow on desktop
    const glow = document.querySelector('.mouse-glow');
    if (glow) {
      glow.style.display = 'block';
      glow.style.left = e.clientX + 'px';
      glow.style.top = e.clientY + 'px';
    }
  });

  mouseTarget.addEventListener('mouseleave', () => {
    mouse.active = false;
    const glow = document.querySelector('.mouse-glow');
    if (glow) glow.style.display = 'none';
  });

  setup();
  loop();
}

/* ==========================================================================
   2. MOBILE NAVIGATION
   ========================================================================== */
function initMobileNav() {
  const toggle = document.querySelector('.mobile-nav-toggle');
  const links = document.querySelector('.nav-links');

  if (toggle && links) {
    toggle.addEventListener('click', () => {
      links.classList.toggle('mobile-active');
      const icon = toggle.querySelector('i');
      if (icon) {
        if (links.classList.contains('mobile-active')) {
          icon.classList.remove('fa-bars');
          icon.classList.add('fa-times');
        } else {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      }
    });

    // Close mobile nav on link click
    links.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        links.classList.remove('mobile-active');
        const icon = toggle.querySelector('i');
        if (icon) {
          icon.classList.remove('fa-times');
          icon.classList.add('fa-bars');
        }
      });
    });
  }
}

/* ==========================================================================
   3. TYPEWRITER EFFECT
   ========================================================================== */
function initTypewriter() {
  const target = document.querySelector('.hero-role');
  if (!target) return;

  const roles = [
    "AI & Machine Learning Student",
    "Data Science Enthusiast",
    "Full-Stack Developer",
    "Machine Learning Builder"
  ];
  
  let roleIndex = 0;
  let charIndex = 0;
  let isDeleting = false;
  let typingSpeed = 100;

  function type() {
    const currentRole = roles[roleIndex];
    
    if (isDeleting) {
      target.textContent = currentRole.substring(0, charIndex - 1);
      charIndex--;
      typingSpeed = 50;
    } else {
      target.textContent = currentRole.substring(0, charIndex + 1);
      charIndex++;
      typingSpeed = 100;
    }

    if (!isDeleting && charIndex === currentRole.length) {
      // Pause at full text
      typingSpeed = 2000;
      isDeleting = true;
    } else if (isDeleting && charIndex === 0) {
      isDeleting = false;
      roleIndex = (roleIndex + 1) % roles.length;
      // Pause before typing next role
      typingSpeed = 500;
    }

    setTimeout(type, typingSpeed);
  }

  type();
}

/* ==========================================================================
   4. STATS COUNTER ANIMATION
   ========================================================================== */
function initCounters() {
  const counters = document.querySelectorAll('.stat-number');
  if (counters.length === 0) return;

  const animateCounter = (counter) => {
    const targetString = counter.getAttribute('data-target');
    // Extract numerical value and suffix (e.g. 112000 from 112,000+)
    const numericPart = parseInt(targetString.replace(/,/g, '').replace(/\+/g, '').replace(/%/g, ''), 10);
    const suffix = targetString.includes('+') ? '+' : (targetString.includes('%') ? '%' : '');
    const isFormatted = targetString.includes(',');

    let current = 0;
    const duration = 2000; // ms
    const stepTime = 16; // approx 60fps
    const totalSteps = duration / stepTime;
    const increment = numericPart / totalSteps;

    const updateValue = () => {
      current += increment;
      if (current >= numericPart) {
        counter.textContent = formatVal(numericPart, isFormatted) + suffix;
      } else {
        counter.textContent = formatVal(Math.floor(current), isFormatted) + suffix;
        setTimeout(updateValue, stepTime);
      }
    };

    updateValue();
  };

  const formatVal = (val, isFormatted) => {
    if (isFormatted) {
      return val.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    }
    return val;
  };

  const observer = new IntersectionObserver((entries, obs) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        animateCounter(entry.target);
        obs.unobserve(entry.target); // Animate once
      }
    });
  }, { threshold: 0.5 });

  counters.forEach(c => observer.observe(c));
}

/* ==========================================================================
   5. SCROLL REVEAL EFFECT
   ========================================================================== */
function initScrollReveal() {
  const reveals = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');
  if (reveals.length === 0) return;

  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('active');
      }
    });
  }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });

  reveals.forEach(r => observer.observe(r));
}

/* ==========================================================================
   6. SPOTLIGHT CARDS
   ========================================================================== */
function initSpotlightCards() {
  const cards = document.querySelectorAll('.spotlight-card');
  
  cards.forEach(card => {
    card.addEventListener('mousemove', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      card.style.setProperty('--mouse-x', `${x}px`);
      card.style.setProperty('--mouse-y', `${y}px`);
    });
  });
}

/* ==========================================================================
   7. MAGNETIC BUTTONS
   ========================================================================== */
function initMagneticButtons() {
  const buttons = document.querySelectorAll('.btn-magnetic');
  if (buttons.length === 0) return;

  buttons.forEach(btn => {
    btn.addEventListener('mousemove', (e) => {
      const rect = btn.getBoundingClientRect();
      const x = e.clientX - rect.left - rect.width / 2;
      const y = e.clientY - rect.top - rect.height / 2;

      btn.style.transform = `translate(${x * 0.25}px, ${y * 0.25}px)`;
    });

    btn.addEventListener('mouseleave', () => {
      btn.style.transform = 'translate(0px, 0px)';
    });
  });
}

/* ==========================================================================
   8. SENTINELSHIELD JIT VISUALIZER
   ========================================================================== */
function initSentinelShieldVisualizer() {
  const layers = document.querySelectorAll('.defense-layer');
  const details = document.getElementById('defense-layer-details');
  if (layers.length === 0 || !details) return;

  const layerInfo = {
    1: {
      title: "Layer 1: URL Pre-Processing & Normalization",
      desc: "De-obfuscates incoming URLs in real-time. It strips hex characters, resolves redirects, cleans query trackers, and standardizes character encodings to reveal hidden destination hostnames before security evaluation."
    },
    2: {
      title: "Layer 2: Client-side PhishTank Cache",
      desc: "Performs instant O(1) comparisons against a locally stored Bloom filter index comprising over 112,000 verified malicious URLs from PhishTank. This matches known threats locally without sending URL metadata to remote servers."
    },
    3: {
      title: "Layer 3: TensorFlow.js ML Classifier",
      desc: "Executes a browser-based Deep Learning classifier built using TensorFlow.js. It extracts 18 heuristic features (e.g., domain entropy, favicon paths, length, subdomain structures) and computes a threat probability locally in milliseconds."
    },
    4: {
      title: "Layer 4: QR Code & Script Scanner",
      desc: "Integrates jsQR to scan page canvas elements for hidden QR codes (commonly used in QR-phishing/quishing). It also intercepts dynamic script-loading tags and analyzes inline scripts for obfuscated payloads or data-exfiltration endpoints."
    },
    5: {
      title: "Layer 5: Sandbox Execution & DOM Analyzer",
      desc: "Scans DOM elements in a client-side virtual sandbox. It flags suspicious input element distributions (like password fields loaded over unencrypted schemas), generic visual clones of branding elements, and hidden form submit actions."
    },
    6: {
      title: "Layer 6: Just-In-Time Block Engine",
      desc: "An active interception agent that triggers at navigation request time. If cumulative threat levels exceed thresholds, it blocks navigation in less than 20ms, displaying a localized warning page and logging attack analytics locally."
    }
  };

  layers.forEach(layer => {
    layer.addEventListener('click', () => {
      // Toggle active states
      layers.forEach(l => l.classList.remove('active'));
      layer.classList.add('active');

      const id = layer.getAttribute('data-layer-id');
      const info = layerInfo[id];

      // Cross-fade detail box
      details.style.opacity = 0;
      setTimeout(() => {
        details.innerHTML = `<strong>${info.title}</strong><p style="margin-top: 8px; font-size: 0.9rem; color: var(--text-sub);">${info.desc}</p>`;
        details.style.opacity = 1;
      }, 150);
    });
  });
}

/* ==========================================================================
   9. CERTIFICATIONS SEARCH & FILTER
   ========================================================================== */
function initCertificationsFilter() {
  const searchInput = document.getElementById('cert-search-input');
  const filters = document.querySelectorAll('.filter-badge');
  const cards = document.querySelectorAll('.cert-card');
  const modal = document.getElementById('cert-viewer-modal');
  const modalClose = document.getElementById('cert-modal-close-btn');

  if (cards.length === 0) return;

  // Filter & Search Logic
  const applyFilter = () => {
    const query = searchInput ? searchInput.value.toLowerCase().trim() : '';
    const activeFilter = document.querySelector('.filter-badge.active').getAttribute('data-filter');

    cards.forEach(card => {
      const title = card.querySelector('.cert-title').textContent.toLowerCase();
      const provider = card.getAttribute('data-provider').toLowerCase();
      
      const matchesSearch = title.includes(query) || provider.includes(query);
      const matchesFilter = activeFilter === 'all' || provider === activeFilter;

      if (matchesSearch && matchesFilter) {
        card.style.display = 'flex';
        // Force reflow for animations
        setTimeout(() => card.style.opacity = 1, 50);
      } else {
        card.style.opacity = 0;
        card.style.display = 'none';
      }
    });
  };

  if (searchInput) {
    searchInput.addEventListener('input', applyFilter);
  }

  filters.forEach(filter => {
    filter.addEventListener('click', () => {
      filters.forEach(f => f.classList.remove('active'));
      filter.classList.add('active');
      applyFilter();
    });
  });

  // Fullscreen Modal Logic
  cards.forEach(card => {
    card.addEventListener('click', () => {
      if (!modal) return;
      const title = card.querySelector('.cert-title').textContent;
      const provider = card.querySelector('.cert-provider').textContent;
      const date = card.querySelector('.cert-date').textContent;
      const imageUrl = card.getAttribute('data-img');

      const modalTitle = modal.querySelector('.cert-modal-title');
      const modalProvider = modal.querySelector('.cert-modal-provider');
      const modalDate = modal.querySelector('.cert-modal-date');
      const modalImg = modal.querySelector('.cert-modal-image');
      const modalPlaceholder = modal.querySelector('.cert-modal-placeholder-badge');
      const modalPlaceholderName = modal.querySelector('.cert-modal-placeholder-name');

      if (modalTitle) modalTitle.textContent = title;
      if (modalProvider) modalProvider.textContent = provider;
      if (modalDate) modalDate.textContent = "Credential issued: " + date;

      if (imageUrl && imageUrl.trim() !== '') {
        // Show image if user uploaded it
        if (modalImg) {
          modalImg.src = imageUrl;
          modalImg.style.display = 'block';
        }
        if (modalPlaceholder) modalPlaceholder.style.display = 'none';
        if (modalPlaceholderName) modalPlaceholderName.style.display = 'none';
      } else {
        // Show futuristic Vector Placeholder
        if (modalImg) modalImg.style.display = 'none';
        if (modalPlaceholder) modalPlaceholder.style.display = 'block';
        if (modalPlaceholderName) {
          modalPlaceholderName.textContent = title;
          modalPlaceholderName.style.display = 'block';
        }
      }

      modal.style.display = 'flex';
      document.body.style.overflow = 'hidden'; // Lock scrolling
    });
  });

  if (modalClose && modal) {
    modalClose.addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Unlock scrolling
    });

    // Close on click outside modal content
    modal.addEventListener('click', (e) => {
      if (e.target === modal) {
        modal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }
}

/* ==========================================================================
   10. CONTACT FORM HANDLER
   ========================================================================== */
function initContactForm() {
  const form = document.getElementById('portfolio-contact-form');
  const successModal = document.getElementById('form-success-window');
  const successClose = document.getElementById('success-modal-close-btn');

  if (!form) return;

  form.addEventListener('submit', (e) => {
    e.preventDefault();

    // Perform basic validation
    const name = document.getElementById('form-name').value.trim();
    const email = document.getElementById('form-email').value.trim();
    const subject = document.getElementById('form-subject').value.trim();
    const message = document.getElementById('form-message').value.trim();

    if (!name || !email || !subject || !message) {
      alert("Please fill in all details before sending.");
      return;
    }

    const accessKeyInput = form.querySelector('input[name="access_key"]');
    const accessKey = accessKeyInput ? accessKeyInput.value : '';

    // If user configured a real Web3Forms key, send it silently via AJAX
    if (accessKey && accessKey !== 'YOUR_ACCESS_KEY_HERE') {
      const submitBtn = document.getElementById('btn-submit-form');
      const originalText = submitBtn.innerHTML;
      submitBtn.innerHTML = '<span>Sending...</span> <i class="fas fa-spinner fa-spin"></i>';
      submitBtn.disabled = true;

      const formData = new FormData(form);
      const dataObject = Object.fromEntries(formData);
      const jsonString = JSON.stringify(dataObject);

      fetch('https://api.web3forms.com/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json'
        },
        body: jsonString
      })
      .then(async (response) => {
        const result = await response.json();
        if (response.status === 200) {
          if (successModal) {
            successModal.style.display = 'flex';
            document.body.style.overflow = 'hidden';
          }
          form.reset();
        } else {
          alert(result.message || "Failed to transmit message. Please try again.");
        }
      })
      .catch((err) => {
        console.error("Transmission error:", err);
        alert("Form submission failed. Please verify your internet connection.");
      })
      .finally(() => {
        submitBtn.innerHTML = originalText;
        submitBtn.disabled = false;
      });
    } else {
      // Fallback: If no Web3Forms API Key is configured yet, launch native mail client
      // pre-filled with the message details, and open the visual success modal.
      const mailtoLink = `mailto:abhishekshrivastava0246@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent("Name: " + name + "\nEmail: " + email + "\n\n" + message)}`;
      window.location.href = mailtoLink;

      if (successModal) {
        successModal.style.display = 'flex';
        document.body.style.overflow = 'hidden';
      }
      form.reset();
    }
  });

  if (successClose && successModal) {
    successClose.addEventListener('click', () => {
      successModal.style.display = 'none';
      document.body.style.overflow = 'auto';
    });

    successModal.addEventListener('click', (e) => {
      if (e.target === successModal) {
        successModal.style.display = 'none';
        document.body.style.overflow = 'auto';
      }
    });
  }
}

/* ==========================================================================
   11. SCROLL SPY FOR NAV LINKS & STICKY HEADER
   ========================================================================== */
function initScrollSpyAndHeader() {
  const header = document.querySelector('header');
  const sections = document.querySelectorAll('section');
  const navLinks = document.querySelectorAll('.nav-links a');

  window.addEventListener('scroll', () => {
    const scrollPos = window.scrollY;

    // Header sticky styling
    if (header) {
      if (scrollPos > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    }

    // Active Section Indicator (Scroll Spy)
    let currentSectionId = '';
    sections.forEach(section => {
      const sectionTop = section.offsetTop - 120;
      const sectionHeight = section.offsetHeight;
      if (scrollPos >= sectionTop && scrollPos < sectionTop + sectionHeight) {
        currentSectionId = section.getAttribute('id');
      }
    });

    if (currentSectionId) {
      navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href') === `#${currentSectionId}`) {
          link.classList.add('active');
        }
      });
    }
  });
}

/* ==========================================================================
   12. ACHIEVEMENTS MODAL
   ========================================================================== */
function initAchievementsModal() {
  const conclaveCard = document.getElementById('achievement-conclave');
  const modal = document.getElementById('achievement-viewer-modal');
  const closeBtn = document.getElementById('achievement-modal-close-btn');

  if (!conclaveCard || !modal) return;

  conclaveCard.addEventListener('click', () => {
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Lock scrolling
  });

  if (closeBtn) {
    closeBtn.addEventListener('click', () => {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto'; // Unlock scrolling
    });
  }

  // Close on click outside modal content
  modal.addEventListener('click', (e) => {
    if (e.target === modal) {
      modal.style.display = 'none';
      document.body.style.overflow = 'auto';
    }
  });
}


document.addEventListener('DOMContentLoaded', function () {

  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const menuOverlay = document.getElementById('menuOverlay');
  const menuIcon = document.getElementById('menuIcon');
  const navbar = document.getElementById('navbar');
  const scrollProgress = document.getElementById('scrollProgress');
  const scrollTopBtn = document.getElementById('scrollTopBtn');
  const heroSection = document.getElementById('home');

  function toggleMenu() {
    mobileMenu.classList.toggle('open');
    menuOverlay.classList.toggle('open');
    menuIcon.classList.toggle('fa-bars');
    menuIcon.classList.toggle('fa-times');
  }
  function closeMenu() {
    mobileMenu.classList.remove('open');
    menuOverlay.classList.remove('open');
    menuIcon.classList.add('fa-bars');
    menuIcon.classList.remove('fa-times');
  }
  if (menuToggle) menuToggle.addEventListener('click', toggleMenu);

  window.addEventListener('scroll', function () {
    const scrollY = window.pageYOffset;
    const maxScroll = document.documentElement.scrollHeight - window.innerHeight;
    if (scrollProgress) scrollProgress.style.width = (scrollY / maxScroll * 100) + '%';

    if (scrollTopBtn) {
      scrollTopBtn.classList.toggle('opacity-0', scrollY < 300);
      scrollTopBtn.classList.toggle('pointer-events-none', scrollY < 300);
      scrollTopBtn.classList.toggle('opacity-100', scrollY >= 300);
      scrollTopBtn.classList.toggle('pointer-events-auto', scrollY >= 300);
    }

    if (navbar) navbar.classList.toggle('shadow-lg', scrollY > 80);

    document.querySelectorAll('section[id]').forEach(function (section) {
      var top = section.offsetTop - 100;
      var bottom = top + section.offsetHeight;
      if (scrollY >= top && scrollY < bottom) {
        document.querySelectorAll('.nav-link').forEach(function (link) {
          link.classList.remove('text-gold');
          if (link.getAttribute('href') === '#' + section.id) link.classList.add('text-gold');
        });
      }
    });

    document.querySelectorAll('.parallax-slow').forEach(function (el) {
      var speed = parseFloat(el.dataset.speed) || 0.05;
      var rect = el.getBoundingClientRect();
      var center = window.innerHeight / 2 - rect.top;
      el.style.transform = 'translateY(' + (center * speed) + 'px)';
    });
  });

  var revealObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('visible');
        if (e.target.classList.contains('stagger-item')) {
          var children = e.target.parentElement.querySelectorAll('.stagger-item');
          children.forEach(function (child, i) {
            setTimeout(function () { child.classList.add('visible'); }, i * 100);
          });
        }
      }
    });
  }, { threshold: 0.1 });

  document.querySelectorAll('.reveal, .fade-slide-up, .stagger-item').forEach(function (el) {
    revealObserver.observe(el);
  });

  var counterObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        document.querySelectorAll('.counter-number').forEach(function (c) {
          var target = parseInt(c.dataset.target);
          var cur = 0;
          var inc = target / 50;
          function update() {
            cur += inc;
            if (cur < target) {
              c.textContent = Math.ceil(cur);
              c.classList.add('animate');
              setTimeout(function () { c.classList.remove('animate'); }, 300);
              requestAnimationFrame(update);
            } else {
              c.textContent = target + '+';
              c.classList.add('animate');
              setTimeout(function () { c.classList.remove('animate'); }, 300);
            }
          }
          update();
        });
        counterObserver.disconnect();
      }
    });
  }, { threshold: 0.5 });
  document.querySelectorAll('.counter-number').forEach(function (el) { counterObserver.observe(el); });

  var selectedRating = 5;
  var stars = document.querySelectorAll('#starRating i');
  var ratingWrap = document.getElementById('ratingWrap');

  if (document.getElementById('subject')) {
    document.getElementById('subject').addEventListener('change', function () {
      if (this.value === 'Kritik & Saran') {
        ratingWrap.classList.remove('hidden');
      } else {
        ratingWrap.classList.add('hidden');
      }
    });
  }

  if (stars.length) {
    stars.forEach(function (star) {
      star.addEventListener('click', function () {
        selectedRating = parseInt(this.dataset.star);
        stars.forEach(function (s, i) {
          s.className = i < selectedRating ? 'fas fa-star text-gold cursor-pointer transition-fast' : 'far fa-star cursor-pointer transition-fast hover:text-gold';
        });
      });
      star.addEventListener('mouseenter', function () {
        var val = parseInt(this.dataset.star);
        stars.forEach(function (s, i) {
          s.className = i < val ? 'fas fa-star text-gold/60 cursor-pointer transition-fast' : 'far fa-star cursor-pointer transition-fast hover:text-gold';
        });
      });
      star.addEventListener('mouseleave', function () {
        stars.forEach(function (s, i) {
          s.className = i < selectedRating ? 'fas fa-star text-gold cursor-pointer transition-fast' : 'far fa-star cursor-pointer transition-fast hover:text-gold';
        });
      });
    });
  }

  document.querySelectorAll('.form-input').forEach(function (el) {
    el.addEventListener('input', function () { this.classList.remove('error'); });
  });

  var contactForm = document.getElementById('contactForm');
  if (contactForm) {
    contactForm.addEventListener('submit', function (e) {
      e.preventDefault();
      var name = document.getElementById('name').value.trim();
      var phone = document.getElementById('phone').value.trim();
      var subject = document.getElementById('subject').value;
      var message = document.getElementById('message').value.trim();
      if (!name || !phone || !message) {
        if (!name) document.getElementById('name').classList.add('error');
        if (!phone) document.getElementById('phone').classList.add('error');
        if (!message) document.getElementById('message').classList.add('error');
        return;
      }
      if (subject === 'Kritik & Saran') {
        var grid = document.getElementById('testimonialGrid');
        var card = document.createElement('div');
        card.className = 'testimonial-card';
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        var starHtml = '';
        for (var i = 0; i < 5; i++) {
          starHtml += i < selectedRating ? '<i class="fas fa-star"></i>' : '<i class="far fa-star text-gray-300"></i>';
        }
        card.innerHTML =
          '<div class="flex items-center gap-1 text-gold mb-3">' + starHtml + '</div>' +
          '<p class="text-brown/80 leading-relaxed mb-4 text-sm">"' + message + '"</p>' +
          '<div class="flex items-center gap-3">' +
          '<div class="w-12 h-12 rounded-full gold-gradient flex items-center justify-center text-white font-bold text-lg">' + name.charAt(0).toUpperCase() + '</div>' +
          '<div>' +
          '<h4 class="font-semibold text-brown-dark text-sm">' + name + '</h4>' +
          '<p class="text-brown/50 text-xs">Pelanggan</p>' +
          '</div>' +
          '</div>';
        grid.prepend(card);
        setTimeout(function () { card.style.opacity = '1'; card.style.transform = 'translateY(0)'; card.style.transition = 'all 0.6s ease'; }, 50);
        setTimeout(function () { document.getElementById('testimonials').scrollIntoView({ behavior: 'smooth', block: 'start' }); }, 300);
        selectedRating = 5;
        stars.forEach(function (s) { s.className = 'fas fa-star text-gold cursor-pointer transition-fast'; });
      }
      this.reset();
      document.getElementById('formSuccess').classList.remove('hidden');
      setTimeout(function () { document.getElementById('formSuccess').classList.add('hidden'); }, 5000);
    });
  }

  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      e.preventDefault();
      var target = document.querySelector(this.getAttribute('href'));
      if (target) {
        window.scrollTo({ top: target.getBoundingClientRect().top + window.pageYOffset - 80, behavior: 'smooth' });
      }
    });
  });

  var heroTitle = document.querySelector('.hero-title span');
  if (heroTitle) {
    heroTitle.parentElement.querySelectorAll('span').forEach(function (span, i) {
      span.style.animationDelay = (i * 0.3 + 0.2) + 's';
    });
  }

  var productCards = document.querySelectorAll('.product-card');
  var productObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('bounce-in');
        productObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  productCards.forEach(function (card) { productObserver.observe(card); });

  var advantageCards = document.querySelectorAll('.advantage-card');
  var advObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('bounce-in');
        advObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  advantageCards.forEach(function (card) { advObserver.observe(card); });

  var testimonialCards = document.querySelectorAll('.testimonial-card');
  var testObserver = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (e.isIntersecting) {
        e.target.classList.add('bounce-in');
        testObserver.unobserve(e.target);
      }
    });
  }, { threshold: 0.1 });
  testimonialCards.forEach(function (card) { testObserver.observe(card); });

  if (heroSection) {
    heroSection.addEventListener('mousemove', function (e) {
      var x = (e.clientX / window.innerWidth - 0.5) * 20;
      var y = (e.clientY / window.innerHeight - 0.5) * 20;
      var heroContent = heroSection.querySelector('.relative.z-10');
      if (heroContent) {
        heroContent.style.transform = 'translate(' + x + 'px, ' + y + 'px)';
        heroContent.style.transition = 'transform 0.2s ease-out';
      }
    });
    heroSection.addEventListener('mouseleave', function () {
      var heroContent = heroSection.querySelector('.relative.z-10');
      if (heroContent) {
        heroContent.style.transform = 'translate(0, 0)';
        heroContent.style.transition = 'transform 0.5s ease-out';
      }
    });
  }

  document.querySelectorAll('.btn-primary, .btn-dark, .btn-outline').forEach(function (btn) {
    btn.addEventListener('click', function (e) {
      var ripple = document.createElement('span');
      var rect = this.getBoundingClientRect();
      ripple.style.position = 'absolute';
      ripple.style.width = '0';
      ripple.style.height = '0';
      ripple.style.borderRadius = '50%';
      ripple.style.background = 'rgba(255,255,255,0.4)';
      ripple.style.transform = 'translate(-50%, -50%)';
      ripple.style.left = (e.clientX - rect.left) + 'px';
      ripple.style.top = (e.clientY - rect.top) + 'px';
      ripple.style.transition = 'all 0.6s ease';
      ripple.style.pointerEvents = 'none';
      this.appendChild(ripple);
      requestAnimationFrame(function () {
        ripple.style.width = '300px';
        ripple.style.height = '300px';
        ripple.style.opacity = '0';
      });
      setTimeout(function () { ripple.remove(); }, 600);
    });
  });

});

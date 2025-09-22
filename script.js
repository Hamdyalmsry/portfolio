// ====== أنميشن fade-in للأقسام التعريفية ======
function fadeInOnScroll() {
  const fadeEls = document.querySelectorAll('.fadein-animate');
  fadeEls.forEach(el => {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight - 60) {
      el.classList.add('visible');
    }
  });
}
window.addEventListener('scroll', fadeInOnScroll);
window.addEventListener('load', fadeInOnScroll);
/*==================== Vanilla Tilt JS ====================*/
VanillaTilt.init(document.querySelectorAll(".service-box"), {
	max: 25,
	speed: 400,
    glare: true,
    "max-glare": 0.5
});

/*==================== Particles JS ====================*/
particlesJS('particles-js', {
  "particles": {
    "number": {
      "value": 80,
      "density": {
        "enable": true,
        "value_area": 800
      }
    },
    "color": {
      "value": "#9a4ff6"
    },
    "shape": {
      "type": "circle",
      "stroke": {
        "width": 0,
        "color": "#000000"
      },
      "polygon": {
        "nb_sides": 5
      }
    },
    "opacity": {
      "value": 0.5,
      "random": false,
      "anim": {
        "enable": false,
        "speed": 1,
        "opacity_min": 0.1,
        "sync": false
      }
    },
    "size": {
      "value": 3,
      "random": true,
      "anim": {
        "enable": false,
        "speed": 40,
        "size_min": 0.1,
        "sync": false
      }
    },
    "line_linked": {
      "enable": true,
      "distance": 150,
      "color": "#9a4ff6",
      "opacity": 0.4,
      "width": 1
    },
    "move": {
      "enable": true,
      "speed": 6,
      "direction": "none",
      "random": false,
      "straight": false,
      "out_mode": "out",
      "bounce": false,
      "attract": {
        "enable": false,
        "rotateX": 600,
        "rotateY": 1200
      }
    }
  },
  "interactivity": {
    "detect_on": "canvas",
    "events": {
      "onhover": {
        "enable": true,
        "mode": "grab"
      },
      "onclick": {
        "enable": true,
        "mode": "push"
      },
      "resize": true
    },
    "modes": {
      "grab": {
        "distance": 140,
        "line_linked": {
          "opacity": 1
        }
      },
      "bubble": {
        "distance": 400,
        "size": 40,
        "duration": 2,
        "opacity": 8,
        "speed": 3
      },
      "repulse": {
        "distance": 200,
        "duration": 0.4
      },
      "push": {
        "particles_nb": 4
      },
      "remove": {
        "particles_nb": 2
      }
    }
  },
  "retina_detect": true
});

/*==================== Language Toggle ====================*/
document.addEventListener('DOMContentLoaded', () => {
  const elements = document.querySelectorAll('[data-en]');
  elements.forEach(el => {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.dataset.ar = el.placeholder;
    } else if (el.type === 'submit') {
      el.dataset.ar = el.value;
    } else {
      el.dataset.ar = el.innerHTML;
    }
  });
});

const toggleLangBtn = document.getElementById('toggle-lang');
let isArabic = true;
toggleLangBtn.addEventListener('click', () => {
  isArabic = !isArabic;
  document.documentElement.lang = isArabic ? 'ar' : 'en';
  document.documentElement.dir = isArabic ? 'rtl' : 'ltr';
  document.getElementById('logo-ar').style.display = isArabic ? 'inline' : 'none';
  document.getElementById('logo-en').style.display = isArabic ? 'none' : 'inline';
  toggleLangBtn.textContent = isArabic ? 'English' : 'العربية';
  const elements = document.querySelectorAll('[data-en]');
  elements.forEach(el => {
    if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
      el.placeholder = isArabic ? el.dataset.ar : el.dataset.en;
    } else if (el.type === 'submit') {
      el.value = isArabic ? el.dataset.ar : el.dataset.en;
    } else {
      if (isArabic) {
        el.innerHTML = el.dataset.ar;
      } else {
        if (el.closest('.about-content') && el.tagName === 'P') {
          // Wrap English words with spans for animation
          const englishText = el.dataset.en;
          const parts = englishText.split('<br>');
          const wrappedParts = parts.map(part =>
            part.trim().split(/\s+/).map(word =>
              `<span class="word" style="opacity: 0; transform: translateY(20px);">${word}</span>`
            ).join(' ')
          );
          el.innerHTML = wrappedParts.join('<br>');
        } else {
          el.innerHTML = el.dataset.en;
        }
      }
    }
  });
  // تفعيل الأنميشن للنصوص الجديدة بعد تبديل اللغة
  fadeInOnScroll();
});

/*==================== About Text Animation ====================*/
const aboutObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      anime({
        targets: '.about-content .word',
        opacity: 1,
        translateY: 0,
        delay: anime.stagger(50),
        duration: 600,
        easing: 'easeOutExpo'
      });
    }
  });
});

aboutObserver.observe(document.querySelector('#about'));

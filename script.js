const cardsContainer = document.querySelector('.products__cards');
const btnNext = document.querySelector('.arrow--right');
const btnPrev = document.querySelector('.arrow--left');
const cards = Array.from(cardsContainer.children);


const cardWidth = cards[0].offsetWidth + 30; 
let isAnimating = false;


function moveSlider(direction) {
  if (isAnimating) return;
  isAnimating = true;

  cardsContainer.style.transition = 'transform 0.5s ease';
  cardsContainer.style.transform =
    direction === 'next' ? `translateX(-${cardWidth}px)` : `translateX(${cardWidth}px)`;

  setTimeout(() => {
    cardsContainer.style.transition = 'none';

    if (direction === 'next') {
      cardsContainer.appendChild(cardsContainer.firstElementChild);
    } else {
      cardsContainer.prepend(cardsContainer.lastElementChild);
    }

    cardsContainer.style.transform = 'translateX(0)';
    setTimeout(() => (isAnimating = false), 50); 
  }, 500);
}


btnNext.addEventListener('click', () => moveSlider('next'));
btnPrev.addEventListener('click', () => moveSlider('prev'));

// СЧЕТЧИК
window.addEventListener('resize', () => {
  const newWidth = cards[0].offsetWidth + 30;
  if (newWidth !== cardWidth) cardWidth = newWidth;
});

const counters = document.querySelectorAll('.stats__num');
const speed = 150; 

const animateCounters = () => {
  counters.forEach(counter => {
    const updateCount = () => {
      const target = +counter.getAttribute('data-target');
      const count = +counter.innerText;
      const increment = target / speed;

      if (count < target) {
        counter.innerText = Math.ceil(count + increment);
        setTimeout(updateCount, 10);
      } else {
        counter.innerText = target >= 1000 ? target.toString().replace(/\B(?=(\d{3})+(?!\d))/g, " ") : target;
      }
    };
    updateCount();
  });
};

const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      animateCounters();
      observer.disconnect(); // 
    }
  });
});

observer.observe(document.querySelector('.stats'));

// НАВИГАЦИЯ
const header = document.querySelector('.header');

  window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
      header.classList.add('active');
    } else {
      header.classList.remove('active');
    }
  });

  const text = 'New Cafe by StarBucks';
  const target = document.getElementById('typewriter');
  let i = 0;

  function type() {
    if (i < text.length) {
      if (text.slice(i, i + 9) === 'StarBucks') {
        target.innerHTML += '<span class="text-gradient">StarBucks</span>';
        i += 9;
      } else {
        target.innerHTML += text.charAt(i);
        i++;
      }
      setTimeout(type, 65); 
    }
  }

  type();

// МОДАЛЬНОЕ ОКНО
const modal = document.querySelector('.modal');
const modalClose = document.querySelector('.modal__close');
const modalOverlay = document.querySelector('.modal__overlay');
const buyButtons = document.querySelectorAll('.card__btn');

buyButtons.forEach(btn => {
  btn.addEventListener('click', () => {
    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
  });
});

function closeModal() {
  modal.classList.remove('active');
  document.body.style.overflow = '';
}

modalClose.addEventListener('click', closeModal);
modalOverlay.addEventListener('click', closeModal);

// === REGISTER MODAL ===
const modalRegister = document.querySelector('.modal__register');
const modalCloseRegister = document.querySelector('.modal__register-close');
const modalOverlayRegister = document.querySelector('.modal__register-overlay');
const openRegisterButton = document.getElementById('openModal');

openRegisterButton.addEventListener('click', () => {
  modalRegister.classList.add('active');
  document.body.style.overflow = 'hidden';
});

function closeModalRegister() {
  modalRegister.classList.remove('active');
  document.body.style.overflow = '';
}

modalCloseRegister.addEventListener('click', closeModalRegister);
modalOverlayRegister.addEventListener('click', closeModalRegister);

// Scroll reveal animation
const revealElements = document.querySelectorAll('.card, .benefits__item, .event, .history__text, .contacts__text');

function revealOnScroll() {
  const triggerBottom = window.innerHeight * 0.85;

  revealElements.forEach(el => {
    const boxTop = el.getBoundingClientRect().top;
    if (boxTop < triggerBottom) el.classList.add('show');
  });
}

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

  const burger = document.getElementById('burger');
  const navMenu = document.getElementById('navMenu');

  burger.addEventListener('click', () => {
    burger.classList.toggle('active');
    navMenu.classList.toggle('active');
    document.body.classList.toggle('no-scroll');
  });

  // закрытие меню по клику на ссылку
  document.querySelectorAll('.header__link').forEach(link => {
    link.addEventListener('click', () => {
      burger.classList.remove('active');
      navMenu.classList.remove('active');
      document.body.classList.remove('no-scroll');
    });
  });











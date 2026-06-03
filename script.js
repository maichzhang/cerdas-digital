window.addEventListener('load', () => {
  const loader = document.getElementById('loader');
  setTimeout(() => loader.style.display = 'none', 500);
});

AOS.init({
  duration: 850,
  once: true,
  offset: 80
});

const navbar = document.getElementById('mainNavbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 30);
});

const navLinks = document.querySelectorAll('.nav-link');
navLinks.forEach(link => {
  link.addEventListener('click', () => {
    navLinks.forEach(l => l.classList.remove('active'));
    link.classList.add('active');
  });
});

const counters = document.querySelectorAll('.counter');
let counterStarted = false;
function startCounters(){
  counters.forEach(counter => {
    const target = +counter.dataset.target;
    let current = 0;
    const increment = Math.ceil(target / 80);
    const timer = setInterval(() => {
      current += increment;
      if(current >= target){
        counter.textContent = target;
        clearInterval(timer);
      } else {
        counter.textContent = current;
      }
    }, 22);
  });
}
window.addEventListener('scroll', () => {
  const stats = document.querySelector('.stats-section');
  const rect = stats.getBoundingClientRect();
  if(!counterStarted && rect.top < window.innerHeight){
    counterStarted = true;
    startCounters();
  }
});

const darkToggle = document.getElementById('darkToggle');
darkToggle.addEventListener('click', () => {
  const html = document.documentElement;
  const isDark = html.getAttribute('data-bs-theme') === 'dark';
  html.setAttribute('data-bs-theme', isDark ? 'light' : 'dark');
  darkToggle.innerHTML = isDark
    ? '<i class="bi bi-moon-stars"></i> Mode'
    : '<i class="bi bi-brightness-high"></i> Mode';
});

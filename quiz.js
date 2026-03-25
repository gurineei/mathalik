
const dropdownBtns = document.querySelectorAll('.dropdown-btn');
const dropdownContainers = document.querySelectorAll('.dropdown-container');

dropdownBtns.forEach((btn, index) => {
  btn.addEventListener('click', () => {
    const container = btn.nextElementSibling;
    if (container.style.display === 'block') {
      container.style.display = 'none';
      btn.classList.remove('active');
    } else {
      container.style.display = 'block';
      btn.classList.add('active');
    }
  });
});

const links = document.querySelectorAll('.dropdown-container a');
const iframe = document.getElementById('quiz-frame');

links.forEach(link => {
  link.addEventListener('click', e => {
    e.preventDefault();
    const src = link.getAttribute('data-src');
    iframe.src = src; 
  });
});
// Плавное появление блоков при скролле
const fadeElements = document.querySelectorAll('.fade-in');

function checkFade() {
  const triggerBottom = window.innerHeight * 0.9;
  fadeElements.forEach(el => {
    const rect = el.getBoundingClientRect();
    if(rect.top < triggerBottom) el.classList.add('visible');
  });
}

window.addEventListener('scroll', checkFade);
window.addEventListener('load', checkFade);

console.log("🚀 Modern Landing Page Loaded");

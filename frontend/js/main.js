// main.js — shared utilities loaded on every page
document.addEventListener('DOMContentLoaded', ()=>{
  updateHeaderCounts();
  // Highlight active nav link
  const path = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('nav a, .mobile-nav a').forEach(a=>{
    if(a.getAttribute('href')===path) a.classList.add('active');
    else a.classList.remove('active');
  });
});

// Main JS for navigation and simple scroll reveal
document.addEventListener('DOMContentLoaded', function(){
  // Mobile nav toggle
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.querySelector('.nav');
  if(navToggle){
    navToggle.addEventListener('click', ()=>{
      const expanded = navToggle.getAttribute('aria-expanded') === 'true';
      navToggle.setAttribute('aria-expanded', String(!expanded));
      nav.classList.toggle('show');
    });
  }

  // Simple scroll reveal
  const reveals = document.querySelectorAll('.reveal');
  const revealOnScroll = () => {
    const viewportHeight = window.innerHeight;
    reveals.forEach(el=>{
      const rect = el.getBoundingClientRect();
      if(rect.top < viewportHeight - 60){
        el.classList.add('active');
      }
    });
  };
  window.addEventListener('scroll', revealOnScroll);
  revealOnScroll(); // initial run
});

// Small script to toggle mobile nav
document.addEventListener('DOMContentLoaded', function(){
  var toggle = document.getElementById('navToggle');
  var nav = document.getElementById('mainNav');
  var header = document.querySelector('.site-header');
  toggle && toggle.addEventListener('click', function(){
    // Toggle header-level class so CSS can handle layout
    if(!header) return;
    var opened = header.classList.toggle('nav-open');
    toggle.setAttribute('aria-expanded', opened ? 'true' : 'false');
  });
  // Close nav when clicking outside (mobile)
  document.addEventListener('click', function(e){
    if(!toggle || !header) return;
    // only close when nav is open and viewport small
    if(window.innerWidth < 700 && header.classList.contains('nav-open')){
      // if click was outside the header, close the menu
      if(!header.contains(e.target)){
        header.classList.remove('nav-open');
        toggle.setAttribute('aria-expanded', 'false');
      }
    }
  });

  // Animate elements into view using IntersectionObserver
  var observerOptions = {root: null,rootMargin: '0px',threshold: 0.12};
  var observer = new IntersectionObserver(function(entries){
    entries.forEach(function(entry){
      if(entry.isIntersecting){
        entry.target.classList.add('in-view');
        // if you want one-time animations, unobserve after in view
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe all elements marked for animation
  document.querySelectorAll('.animate-on-scroll').forEach(function(el){
    observer.observe(el);
  });

  // Hero overlay: trigger quicker entrance
  var overlay = document.querySelector('.overlay-card');
  if(overlay){
    setTimeout(function(){ overlay.classList.add('in-view'); }, 220);
  }

  // Add compact header style on scroll
  var header = document.querySelector('.site-header');
  function checkScroll(){
    if(window.scrollY > 12){ header.classList.add('scrolled'); }
    else { header.classList.remove('scrolled'); }
  }
  checkScroll();
  window.addEventListener('scroll', checkScroll);
});

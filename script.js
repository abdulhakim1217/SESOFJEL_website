(function(){
  const nav = document.getElementById('main-nav');
  const toggle = document.getElementById('nav-toggle');
  if(toggle && nav){
    toggle.addEventListener('click', () => {
      const expanded = toggle.getAttribute('aria-expanded') === 'true';
      toggle.setAttribute('aria-expanded', String(!expanded));
      nav.style.display = expanded ? '' : 'flex';
      // swap icon
      const use = toggle.querySelector('use');
      if(use) use.setAttribute('href', expanded ? '/assets/icons.svg#icon-menu' : '/assets/icons.svg#icon-close');
    });
  }

  // simple lazy in-view class for images
  if('IntersectionObserver' in window){
    const imgs = document.querySelectorAll('img[loading="lazy"]');
    const io = new IntersectionObserver((entries)=>{
      entries.forEach(e => {
        if(e.isIntersecting){
          const img = e.target;
          img.classList.add('in-view');
          io.unobserve(img);
        }
      });
    },{rootMargin:'50px'});
    imgs.forEach(i=>io.observe(i));
  }
})();
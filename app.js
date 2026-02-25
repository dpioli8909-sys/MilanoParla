
(function(){
  const btn = document.querySelector('[data-mobile-toggle]');
  const nav = document.querySelector('[data-nav]');
  if(btn && nav){
    btn.addEventListener('click', ()=>{
      nav.classList.toggle('mobile-open');
    });
  }

  // Simple search filter on topic lists
  const search = document.querySelector('[data-topic-search]');
  const items = document.querySelectorAll('[data-topic-item]');
  if(search && items.length){
    search.addEventListener('input', ()=>{
      const q = search.value.trim().toLowerCase();
      items.forEach(el=>{
        const hay = (el.getAttribute('data-hay') || '').toLowerCase();
        el.style.display = (!q || hay.includes(q)) ? '' : 'none';
      });
    });
  }
})();

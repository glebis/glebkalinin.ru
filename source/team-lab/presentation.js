(() => {
  const slides = [...document.querySelectorAll('.slide')];
  const links = [...document.querySelectorAll('.slide-nav a')];
  const current = () => slides.reduce((best, slide) => Math.abs(slide.getBoundingClientRect().top) < Math.abs(best.getBoundingClientRect().top) ? slide : best);
  const update = () => {
    const active = current().id;
    links.forEach(link => link.hash === '#' + active ? link.setAttribute('aria-current', 'step') : link.removeAttribute('aria-current'));
  };
  let pending = false;
  addEventListener('scroll', () => { if (!pending) { pending = true; requestAnimationFrame(() => { update(); pending = false; }); } }, {passive:true});
  addEventListener('keydown', event => {
    if (event.altKey || event.ctrlKey || event.metaKey || event.shiftKey || /INPUT|TEXTAREA|SELECT/.test(event.target.tagName)) return;
    const direction = {ArrowRight:1, PageDown:1, ArrowLeft:-1, PageUp:-1}[event.key];
    if (!direction) return;
    event.preventDefault();
    const index = slides.indexOf(current());
    const next = slides[Math.max(0, Math.min(slides.length - 1, index + direction))];
    location.hash = next.id;
    next.scrollIntoView();
  });
  update();
})();

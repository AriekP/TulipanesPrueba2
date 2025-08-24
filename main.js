// Quita el estado 'container' para activar animaciones CSS al cargar
window.addEventListener('load', () => {
  document.body.classList.remove('container');
});

// Extra: al hacer click/tap en cualquier tulipán, re-lanza su animación de floración
function retriggerBloom(el) {
  el.classList.remove('re-bloom');
  // forzar reflow
  void el.offsetWidth;
  el.classList.add('re-bloom');
}

document.addEventListener('click', (e) => {
  const leafs = e.target.closest('.flower')?.querySelector('.flower__leafs');
  if (leafs) retriggerBloom(leafs);
});

/* Clase que re-aplica las animaciones de los pétalos */
const style = document.createElement('style');
style.textContent = `
  .re-bloom .flower__leaf--1,
  .re-bloom .flower__leaf--2,
  .re-bloom .flower__leaf--3 {
    animation: none;
  }
  .re-bloom .flower__leaf--1 {
    animation:
      petal-open-left 1.2s .05s ease-out both,
      petal-breathe 4s 1.4s ease-in-out infinite;
  }
  .re-bloom .flower__leaf--2 {
    animation:
      petal-open-right 1.2s .1s ease-out both,
      petal-breathe 4.2s 1.6s ease-in-out infinite;
  }
  .re-bloom .flower__leaf--3 {
    animation:
      petal-open-center 1.2s .15s ease-out both,
      petal-breathe 4.4s 1.8s ease-in-out infinite;
  }
`;
document.head.appendChild(style);

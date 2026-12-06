(() => {
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const reveals = document.querySelectorAll('.reveal');

  if (reduceMotion || !('IntersectionObserver' in window)) {
    reveals.forEach((el) => el.classList.add('is-visible'));
  } else {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
    );

    reveals.forEach((el) => observer.observe(el));
  }

  const shareButton = document.querySelector('[data-share]');
  const status = document.querySelector('.share-status');
  const shareUrl = window.location.href.split('#')[0];
  const shareData = {
    title: 'Agrupación 1905 · Un sindicato fuerte no se encierra en sí mismo',
    text: 'Por la unidad y la participación democrática. Votá 1905 el jueves 10 de diciembre de 2026.',
    url: shareUrl,
  };

  if (!shareButton) return;

  shareButton.addEventListener('click', async () => {
    try {
      if (navigator.share) {
        await navigator.share(shareData);
        if (status) status.textContent = '';
        return;
      }

      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareUrl);
        if (status) status.textContent = 'Enlace copiado. ¡Compartilo!';
        return;
      }

      if (status) status.textContent = 'Copiá el enlace: ' + shareUrl;
    } catch (error) {
      if (error && error.name === 'AbortError') return;
      if (status) status.textContent = 'No se pudo compartir. Copiá el enlace: ' + shareUrl;
    }
  });
})();

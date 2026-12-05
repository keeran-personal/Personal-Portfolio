(function () {
  const dialog = document.getElementById('certificate-viewer');
  const section = document.getElementById('certificates');
  if (!dialog || !section) return;
  const closeButton = dialog.querySelector('.certificate-viewer__close');
  let opener, wasRunning, backdropDown;
  section.addEventListener('click', event => {
    const button = event.target.closest('button[data-certificate]');
    if (!button || dialog.open) return;
    const card = button.closest('.certificates__card');
    const original = card.querySelector('img');
    const link = card.querySelector('.certificates__action--download');
    dialog.querySelector('h2').textContent = card.querySelector('h3').textContent;
    dialog.querySelector('.certificate-viewer__meta').textContent = card.querySelector('.certificates__hint').textContent;
    dialog.querySelector('img').src = original.getAttribute('src');
    dialog.querySelector('img').alt = original.alt;
    const download = dialog.querySelector('.certificate-viewer__download');
    download.href = link.getAttribute('href');
    download.download = link.download;
    opener = button;
    dialog.showModal();
    document.documentElement.classList.add('certificate-viewer-open');
    wasRunning = !!(window.lenis && !window.lenis.isStopped);
    if (wasRunning) window.lenis.stop();
    closeButton.focus({preventScroll:true});
  });
  closeButton.addEventListener('click', () => dialog.close());
  dialog.addEventListener('pointerdown', e => { backdropDown = e.target === dialog; });
  dialog.addEventListener('click', e => { if (backdropDown && e.target === dialog) dialog.close(); backdropDown = false; });
  dialog.addEventListener('close', () => {
    document.documentElement.classList.remove('certificate-viewer-open');
    if (wasRunning && window.lenis) window.lenis.start();
    wasRunning = false;
    backdropDown = false;
    if (opener) opener.focus({preventScroll:true});
    opener = null;
  });
})();

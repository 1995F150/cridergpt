const viewer = document.querySelector('#photo-viewer');
if (viewer && typeof viewer.showModal === 'function') {
  document.querySelectorAll('.gallery a').forEach((link) => {
    link.addEventListener('click', (event) => {
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      const image = viewer.querySelector('img');
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      viewer.showModal();
    });
  });
  viewer.addEventListener('close', () => viewer.querySelector('img').removeAttribute('src'));
}

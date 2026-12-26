const player = document.querySelector('.demo-player');

if (player?.showModal) {
  const video = player.querySelector('video');
  const title = player.querySelector('strong');

  for (const link of document.querySelectorAll('.report-demo')) {
    link.setAttribute('aria-haspopup', 'dialog');
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      title.textContent = link.textContent.trim();
      video.poster = link.querySelector('img').src;
      video.src = link.href;
      player.showModal();
      video.play().catch(() => {
        // Native controls remain available if the browser requires a second tap.
      });
    });
  }

  player.addEventListener('close', () => {
    video.pause();
    video.removeAttribute('src');
    video.load();
  });
}

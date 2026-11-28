(() => {
  'use strict';
  const videos = window.VEYRATH_VIDEOS || [];
  const grid = document.getElementById('video-grid');
  const dialog = document.getElementById('video-dialog');
  const player = document.getElementById('video-player');
  if (!grid || !dialog || !player) return;
  const duration = seconds => Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
  let selected = 0;
  let playRequest = 0;
  function openVideo(index) {
    const item = videos[index];
    if (!item) return;
    selected = index;
    const request = ++playRequest;
    player.pause();
    document.getElementById('video-error').hidden = true;
    document.getElementById('video-title').textContent = item.title;
    document.getElementById('video-theme').textContent = item.theme.toLocaleUpperCase('es');
    document.getElementById('video-position').textContent = (index + 1) + ' / ' + videos.length;
    document.getElementById('video-credit').hidden = !item.music;
    document.getElementById('video-direct').href = item.src;
    player.poster = item.poster;
    player.src = item.src;
    if (!dialog.open) dialog.showModal();
    document.body.classList.add('video-open');
    player.play().catch(() => {
      if (request === playRequest && player.error) document.getElementById('video-error').hidden = false;
    });
  }
  function render(category = 'todos') {
    grid.replaceChildren();
    const filtered = videos.filter(v => category === 'todos' || v.category === category);
    document.getElementById('video-count').textContent = filtered.length + ' VIDEOS';
    filtered.forEach(item => {
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'video-card';
      button.setAttribute('aria-label', 'Reproducir: ' + item.title + ', ' + duration(item.duration));
      const visual = document.createElement('span');
      visual.className = 'video-card-visual';
      const image = document.createElement('img');
      image.src = item.poster; image.alt = ''; image.loading = 'lazy'; image.decoding = 'async';
      image.width = 360; image.height = 640;
      const play = document.createElement('span');
      play.className = 'video-play'; play.textContent = '▶'; play.setAttribute('aria-hidden', 'true');
      const time = document.createElement('span');
      time.className = 'video-duration'; time.textContent = duration(item.duration);
      visual.append(image, play, time);
      const copy = document.createElement('span'); copy.className = 'video-card-copy';
      const theme = document.createElement('span'); theme.className = 'video-card-theme'; theme.textContent = item.theme;
      const title = document.createElement('strong'); title.textContent = item.title;
      copy.append(theme, title); button.append(visual, copy);
      button.addEventListener('click', () => openVideo(videos.indexOf(item)));
      grid.append(button);
    });
  }
  document.querySelectorAll('[data-video-filter]').forEach(button => button.addEventListener('click', () => {
    document.querySelectorAll('[data-video-filter]').forEach(b => {
      b.classList.toggle('active', b === button); b.setAttribute('aria-pressed', String(b === button));
    });
    render(button.dataset.videoFilter);
  }));
  document.getElementById('video-close').addEventListener('click', () => dialog.close());
  document.getElementById('video-prev').addEventListener('click', () => openVideo((selected - 1 + videos.length) % videos.length));
  document.getElementById('video-next').addEventListener('click', () => openVideo((selected + 1) % videos.length));
  dialog.addEventListener('click', event => {
    const bounds = dialog.getBoundingClientRect();
    if (event.target === dialog && (event.clientX < bounds.left || event.clientX > bounds.right || event.clientY < bounds.top || event.clientY > bounds.bottom)) dialog.close();
  });
  dialog.addEventListener('close', () => {
    ++playRequest; player.pause(); player.removeAttribute('src'); player.load(); document.body.classList.remove('video-open');
  });
  player.addEventListener('error', () => {
    if (dialog.open && player.hasAttribute('src')) document.getElementById('video-error').hidden = false;
  });
  render();
})();

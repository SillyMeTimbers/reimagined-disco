// Main JavaScript placeholder for the site
document.addEventListener('DOMContentLoaded', () => {
  // Load YouTube embeds only on HTTP(S). For file:// previews show clickable poster linking to YouTube.
  document.querySelectorAll('.video-wrap').forEach(wrap => {
    const id = wrap.dataset.videoId;
    const nocookie = wrap.dataset.nocookie === '1';
    if (!id) return;

    const youtubeUrl = `https://youtu.be/${id}`;
    const embedBase = nocookie ? 'https://www.youtube-nocookie.com/embed/' : 'https://www.youtube.com/embed/';
    const embedSrc = `${embedBase}${id}?rel=0&modestbranding=1`;

    if (location.protocol === 'file:' || location.protocol === 'about:') {
      // Local preview: show poster thumbnail that links to YouTube
      const img = document.createElement('img');
      img.src = `https://img.youtube.com/vi/${id}/hqdefault.jpg`;
      img.alt = 'Open video on YouTube';
      img.className = 'video-poster';
      const a = document.createElement('a');
      a.href = youtubeUrl;
      a.target = '_blank';
      a.rel = 'noreferrer noopener';
      a.title = 'Open video on YouTube';
      a.appendChild(img);
      wrap.appendChild(a);
    } else {
      // Serve iframe for normal HTTP(S) contexts
      const iframe = document.createElement('iframe');
      iframe.className = 'project-media';
      iframe.src = embedSrc;
      iframe.loading = 'lazy';
      iframe.setAttribute('title', 'Lumbertown preview');
      iframe.setAttribute('frameborder', '0');
      iframe.setAttribute('allow', 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture');
      iframe.setAttribute('allowfullscreen', '');
      wrap.appendChild(iframe);
    }
  });

  // Simple carousel for elements with .carousel
  document.querySelectorAll('.carousel').forEach(car => {
    const slides = Array.from(car.querySelectorAll('.slide'));
    if (!slides.length) return;
    const caption = car.querySelector('.carousel-caption');
    const prevBtn = car.querySelector('.carousel-prev');
    const nextBtn = car.querySelector('.carousel-next');
    const filter = car.querySelector('.carousel-filter');
    let index = 0;
    let intervalId = null;
    const autoplay = car.dataset.autoplay === 'true';
    const interval = parseInt(car.dataset.interval || '4000', 10);

    // populate filter
    slides.forEach((s, i) => {
      const name = s.dataset.name || `Slide ${i+1}`;
      const opt = document.createElement('option');
      opt.value = i;
      opt.textContent = name;
      filter.appendChild(opt);
    });

    function show(i) {
      slides.forEach((s, idx) => s.classList.toggle('active', idx === i));
      const name = slides[i].dataset.name || '';
      if (caption) caption.textContent = name;
      if (filter) filter.value = i;
      index = i;
    }

    function next() { show((index + 1) % slides.length); }
    function prev() { show((index - 1 + slides.length) % slides.length); }

    if (nextBtn) nextBtn.addEventListener('click', () => { next(); resetAutoplay(); });
    if (prevBtn) prevBtn.addEventListener('click', () => { prev(); resetAutoplay(); });
    if (filter) filter.addEventListener('change', (e) => { show(parseInt(e.target.value,10)); resetAutoplay(); });

    function startAutoplay() {
      if (autoplay) intervalId = setInterval(next, interval);
    }
    function stopAutoplay() { if (intervalId) { clearInterval(intervalId); intervalId = null; } }
    function resetAutoplay() { stopAutoplay(); startAutoplay(); }

    // init
    show(0);
    startAutoplay();
  });
});

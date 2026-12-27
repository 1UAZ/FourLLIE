(() => {
  const slider = document.getElementById('wipe');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;

  // Observe each visual unit so long sections also animate on small screens.
  let previousY = scrollY;
  const active = new Map();
  const observer = new IntersectionObserver(entries => {
    const descending = scrollY > previousY;
    previousY = scrollY;
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (descending && !reduced.matches) reveal(entry.target);
    }
  }, { rootMargin: '-80px 0px' });
  const targets = [
    '.hero > div', '.hero > figure', '#film > div', '#film video',
    '#method h2', '.archpath button', '.archdetail', '.archplate figure',
    '.labhead', '.experiment > div', '.experiment > figure', '#refinement > h3',
    '.abl h3', '.ablrow i', '#results h2', '#results > .stages', '.plates figure',
    '#spectrum h2', '#spectrum > p', 'footer'
  ];
  document.querySelectorAll(targets.join(',')).forEach(node => observer.observe(node));

  function reveal(node) {
    const wide = innerWidth > 700;
    const distance = wide ? 72 : 46;
    let duration = 900, delay = 0;
    let frames = [
      { opacity: 0, transform: 'translateY(' + distance + 'px)', filter: 'blur(7px)' },
      { opacity: 1, transform: 'translateY(0)', filter: 'blur(0)' }
    ];
    if (node.matches('figure, video')) {
      // A narrow window opens as the photograph gains exposure.
      const film = node.matches('video');
      duration = film ? 1100 : 1250;
      if (wide && node.matches('.plates figure, .archplate figure')) {
        const row = [...node.parentElement.children];
        delay = row.indexOf(node) * 145;
      }
      frames = [
        { clipPath: 'inset(37% 22% round 24px)', opacity: 0.15,
          filter: 'brightness(.38)', transform: film ? 'none' : 'scale(.88)' },
        { clipPath: 'inset(0% 0% round 0px)', opacity: 1,
          filter: 'brightness(1)', transform: film ? 'none' : 'scale(1)' }
      ];
    } else if (node.matches('.archpath button')) {
      const left = node === node.parentElement.firstElementChild;
      delay = left ? 0 : 140;
      frames = [
        { opacity: 0, transform: 'translate(' + (left ? 1 : -1) * 12 + '%, ' + distance/2 + 'px) scale(.92)' },
        { opacity: 1, transform: 'translate(0,0) scale(1)' }
      ];
    } else if (node.matches('.ablrow i')) {
      frames = [{ transform: 'scaleX(0)', transformOrigin: 'left' },
                { transform: 'scaleX(1)', transformOrigin: 'left' }];
      duration = 1150;
    }
    const animation = node.animate(frames, {
      duration, delay, fill: 'backwards', easing: 'cubic-bezier(.22,.65,.22,1)'
    });
    active.set(node, animation);
    animation.onfinish = animation.oncancel = () => {
      if (active.get(node) === animation) active.delete(node);
    };
  }
  // Give pointer and keyboard interaction priority over the entrance effect.
  function settle(event) {
    for (const [node, animation] of active) {
      if (node.contains(event.target)) animation.cancel();
    }
  }
  document.addEventListener('pointerdown', settle, true);
  document.addEventListener('focusin', settle);
  reduced.addEventListener('change', () => {
    if (reduced.matches) active.forEach(animation => animation.cancel());
  });

  const rest = Number(slider.value);
  let frame;
  function stop() { cancelAnimationFrame(frame); }
  for (const event of ['pointerdown', 'focus', 'input']) {
    slider.addEventListener(event, stop, {once: true});
  }
  reduced.addEventListener('change', stop, {once: true});

  const start = performance.now();
  function sweep(now) {
    const t = Math.min(1, Math.max(0, (now - start - 300) / 3900));
    const out = t < 0.65;
    const progress = out ? t / 0.65 : (t - 0.65) / 0.35;
    const ease = (1 - Math.cos(Math.PI * progress)) / 2;
    slider.value = out ? 91 - 82 * ease : 9 + (rest - 9) * ease;
    document.getElementById('dark').style.clipPath = 'inset(0 ' + (100 - slider.value) + '% 0 0)';
    document.getElementById('seam').style.left = slider.value + '%';
    if (t < 1) frame = requestAnimationFrame(sweep);
  }
  sweep(start);
})();

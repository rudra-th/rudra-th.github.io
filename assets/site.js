// Progressive enhancement for the hub: subtle state feedback only.
// Content and layout remain complete without this file.
(() => {
  const doc = document.documentElement;
  const header = document.getElementById('site-header');
  const bar = document.getElementById('scroll-bar');
  const navLinks = [...document.querySelectorAll('.nav-link[data-nav]')];
  const sections = navLinks
    .map(a => document.getElementById(a.dataset.nav))
    .filter(Boolean);

  let ticking = false;

  function update() {
    ticking = false;
    const y = window.scrollY || doc.scrollTop || 0;
    const max = Math.max(1, doc.scrollHeight - window.innerHeight);

    if (header) header.classList.toggle('is-scrolled', y > 8);
    if (bar) bar.style.transform = `scaleX(${Math.min(1, Math.max(0, y / max)).toFixed(4)})`;

    if (sections.length) {
      const probe = y + window.innerHeight * 0.34;
      let current = '';
      for (const sec of sections) {
        if (sec.offsetTop <= probe) current = sec.id;
      }
      if (y > 0 && y >= max - 2) current = sections[sections.length - 1].id;
      for (const a of navLinks) {
        const on = a.dataset.nav === current;
        a.classList.toggle('is-active', on);
        if (on) a.setAttribute('aria-current', 'location');
        else a.removeAttribute('aria-current');
      }
    }
  }

  function requestUpdate() {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(update);
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);
  update();

  // Copy email with a quiet inline confirmation.
  const copyBtn = document.querySelector('.copy-btn[data-copy]');
  if (copyBtn) {
    let timer = 0;
    const label = copyBtn.textContent;
    const flash = ok => {
      copyBtn.textContent = ok ? 'Copied' : 'Copy failed';
      copyBtn.classList.toggle('is-copied', ok);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => {
        copyBtn.textContent = label;
        copyBtn.classList.remove('is-copied');
      }, 1800);
    };
    copyBtn.addEventListener('click', async () => {
      const value = copyBtn.dataset.copy || '';
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
          flash(true);
          return;
        }
        throw new Error('clipboard unavailable');
      } catch {
        try {
          const ta = document.createElement('textarea');
          ta.value = value;
          ta.setAttribute('readonly', '');
          ta.style.position = 'fixed';
          ta.style.opacity = '0';
          document.body.appendChild(ta);
          ta.select();
          const ok = document.execCommand('copy');
          document.body.removeChild(ta);
          flash(ok);
        } catch {
          flash(false);
        }
      }
    });
  }
})();

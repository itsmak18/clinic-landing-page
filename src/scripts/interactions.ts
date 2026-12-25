interface DoctorPayload {
  id: number;
  name: string;
  specialty: string;
  avatarText: string;
  hours: string;
  days: number[];
  bio: string;
  waUrl: string;
}

interface DayLabel {
  label: string;
}

const getLocaleData = () => {
  const el = document.getElementById('clinic-runtime-data');
  if (!el || !el.textContent) return null;
  try {
    return JSON.parse(el.textContent) as {
      openText: string;
      closedText: string;
      showPrepText: string;
      hidePrepText: string;
      showCalText: string;
      hideCalText: string;
      days: DayLabel[];
      doctors: DoctorPayload[];
    };
  } catch {
    return null;
  }
};

function updateOpenStatus(openText: string, closedText: string) {
  const label = document.querySelector<HTMLElement>('[data-open-label]');
  const icon = document.querySelector<SVGElement>('[data-open-icon]');
  if (!label || !icon) return;
  // JS getDay(): 0 = Sun ... 5 = Fri, 6 = Sat. Closed on Friday.
  const isOpen = (new Date().getDay() + 1) % 7 !== 6;
  label.textContent = isOpen ? openText : closedText;
  icon.setAttribute('fill', isOpen ? '#2f7f87' : '#bf4a26');
}

function initAmbientBackground() {
  const host = document.querySelector<HTMLElement>('[data-bg]');
  if (!host) return;
  // Disable drift completely on touch devices / phones for zero GPU overhead.
  const canHover = window.matchMedia('(hover: hover) and (pointer: fine)');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!canHover.matches || reduced.matches) return;

  const cur = { tx: 0, ty: 0, sy: 0 };
  const tgt = { tx: 0, ty: 0, sy: 0 };
  let raf = 0;

  const step = () => {
    raf = 0;
    const still = reduced.matches || !canHover.matches;
    let moving = false;
    (Object.keys(cur) as Array<keyof typeof cur>).forEach((k) => {
      const goal = still ? 0 : tgt[k];
      cur[k] += (goal - cur[k]) * 0.09;
      if (Math.abs(goal - cur[k]) > 0.001) moving = true;
      else cur[k] = goal;
      host.style.setProperty(`--${k}`, cur[k].toFixed(4));
    });
    if (moving) raf = requestAnimationFrame(step);
  };

  const kick = () => {
    if (!raf) raf = requestAnimationFrame(step);
  };

  window.addEventListener(
    'pointermove',
    (e) => {
      const w = window.innerWidth || 1;
      const h = window.innerHeight || 1;
      tgt.tx = Math.max(-1, Math.min(1, (e.clientX / w) * 2 - 1));
      tgt.ty = Math.max(-1, Math.min(1, (e.clientY / h) * 2 - 1));
      kick();
    },
    { passive: true },
  );

  window.addEventListener(
    'scroll',
    () => {
      tgt.sy = Math.min(1, (window.scrollY || 0) / 1600);
      kick();
    },
    { passive: true },
  );

  reduced.addEventListener('change', kick);
  canHover.addEventListener('change', kick);
}

function initScrollReveal() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  const targets = Array.from(document.querySelectorAll<HTMLElement>('.sr, .rv'));
  if (targets.length === 0) return;

  if (reduced.matches || !('IntersectionObserver' in window)) {
    targets.forEach((el) => el.classList.add('is-visible'));
    return;
  }

  // Assign gentle per-word stagger delay on headings
  document.querySelectorAll<HTMLElement>('.sr').forEach((heading) => {
    heading.querySelectorAll<HTMLElement>('.w').forEach((word, i) => {
      word.style.setProperty('--wd', `${Math.min(i * 45, 320)}ms`);
    });
  });

  // Enable reveal transitions only after JS confirms Observer support
  document.documentElement.classList.add('js-reveal');

  const vh = window.innerHeight || document.documentElement.clientHeight || 800;
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting) return;
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      });
    },
    { threshold: 0.06, rootMargin: '0px 0px -24px 0px' },
  );

  targets.forEach((el) => {
    const r = el.getBoundingClientRect();
    if (r.top < vh * 0.96) {
      el.classList.add('is-visible');
    } else {
      observer.observe(el);
    }
  });
}

function getFocusable(container: HTMLElement): HTMLElement[] {
  return Array.from(
    container.querySelectorAll<HTMLElement>(
      'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
    ),
  ).filter((node) => !node.hasAttribute('hidden') && node.offsetParent !== null);
}

function createModalController(overlay: HTMLElement) {
  let opener: HTMLElement | null = null;
  let closeTimer: number | null = null;
  const dialog = overlay.querySelector<HTMLElement>('[role="dialog"]');
  const closeBtn = overlay.querySelector<HTMLElement>('[data-close]');
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');

  const isOpen = () =>
    !overlay.hasAttribute('hidden') && overlay.dataset.state !== 'closing';

  const finishClose = () => {
    closeTimer = null;
    overlay.setAttribute('hidden', '');
    delete overlay.dataset.state;
    document.body.style.overflow = '';
    if (opener && typeof opener.focus === 'function') {
      const target = opener;
      opener = null;
      setTimeout(() => target.focus(), 0);
    }
  };

  const close = () => {
    if (!isOpen()) return;
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    if (reduced.matches) {
      finishClose();
      return;
    }
    overlay.dataset.state = 'closing';
    closeTimer = window.setTimeout(finishClose, 200);
  };

  const open = (trigger?: HTMLElement | null) => {
    if (closeTimer !== null) {
      window.clearTimeout(closeTimer);
      closeTimer = null;
    }
    opener = trigger ?? (document.activeElement as HTMLElement | null);
    overlay.removeAttribute('hidden');
    document.body.style.overflow = 'hidden';
    if (reduced.matches) {
      overlay.dataset.state = 'open';
    } else {
      delete overlay.dataset.state;
      // Trigger reflow on next frame so opacity & scale ease in smoothly
      requestAnimationFrame(() => {
        requestAnimationFrame(() => {
          overlay.dataset.state = 'open';
        });
      });
    }
    setTimeout(() => closeBtn?.focus(), 0);
  };

  overlay.addEventListener('click', (e) => {
    if (e.target === overlay) close();
  });

  closeBtn?.addEventListener('click', close);

  overlay.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      close();
      return;
    }
    if (e.key === 'Tab' && dialog) {
      const items = getFocusable(dialog);
      if (items.length === 0) return;
      const first = items[0];
      const last = items[items.length - 1];
      if (e.shiftKey && document.activeElement === first) {
        e.preventDefault();
        last.focus();
      } else if (!e.shiftKey && document.activeElement === last) {
        e.preventDefault();
        first.focus();
      }
    }
  });

  return { open, close, isOpen };
}

function initFaqAnimations() {
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  document.querySelectorAll<HTMLDetailsElement>('.faq details').forEach((details) => {
    const summary = details.querySelector('summary');
    if (!summary) return;
    let timer: number | null = null;

    summary.addEventListener('click', (e) => {
      if (reduced.matches) return;
      e.preventDefault();

      if (timer !== null) {
        window.clearTimeout(timer);
        timer = null;
      }

      if (details.open && details.dataset.closing !== 'true') {
        details.dataset.closing = 'true';
        timer = window.setTimeout(() => {
          details.removeAttribute('open');
          delete details.dataset.closing;
          timer = null;
        }, 280);
      } else {
        delete details.dataset.closing;
        details.dataset.open = 'false';
        details.setAttribute('open', '');
        requestAnimationFrame(() => {
          requestAnimationFrame(() => {
            delete details.dataset.open;
          });
        });
      }
    });
  });
}

function initInteractions() {
  const data = getLocaleData();
  if (!data) return;

  updateOpenStatus(data.openText, data.closedText);
  initAmbientBackground();
  initScrollReveal();
  initFaqAnimations();

  // Scan prep accordions (only one open at a time, matching reference)
  const scanButtons = Array.from(
    document.querySelectorAll<HTMLButtonElement>('[data-scan-toggle]'),
  );
  const setScanOpen = (activeId: string | null) => {
    scanButtons.forEach((btn) => {
      const id = btn.dataset.scanToggle || '';
      const isOpen = activeId === id;
      const card = btn.closest<HTMLElement>('.tcard');
      const panel = card?.querySelector<HTMLElement>('[data-scan-panel]');
      const hint = btn.querySelector<HTMLElement>('[data-scan-hint]');
      btn.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      if (card) card.dataset.open = isOpen ? 'true' : 'false';
      if (panel) {
        panel.dataset.open = isOpen ? 'true' : 'false';
        panel.setAttribute('aria-hidden', isOpen ? 'false' : 'true');
      }
      if (hint) {
        hint.textContent = isOpen ? data.hidePrepText : data.showPrepText;
      }
    });
  };
  scanButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.scanToggle || '';
      const currentlyOpen = btn.getAttribute('aria-expanded') === 'true';
      setScanOpen(currentlyOpen ? null : id);
    });
  });

  // Weekly schedule toggle
  const calToggle = document.querySelector<HTMLButtonElement>('[data-cal-toggle]');
  const calPanel = document.querySelector<HTMLElement>('[data-cal-panel]');
  const calLabel = calToggle?.querySelector<HTMLElement>('[data-cal-label]');
  if (calToggle && calPanel && calLabel) {
    calToggle.addEventListener('click', () => {
      const isOpen = calToggle.getAttribute('aria-expanded') === 'true';
      const next = !isOpen;
      calToggle.setAttribute('aria-expanded', next ? 'true' : 'false');
      calPanel.dataset.open = next ? 'true' : 'false';
      calPanel.setAttribute('aria-hidden', next ? 'false' : 'true');
      calLabel.textContent = next ? data.hideCalText : data.showCalText;
    });
  }

  // Booking guide modal
  const guideOverlay = document.getElementById('guide-modal');
  if (guideOverlay) {
    const guideModal = createModalController(guideOverlay);
    document
      .querySelectorAll<HTMLElement>('[data-open-guide]')
      .forEach((trigger) => {
        trigger.addEventListener('click', () => guideModal.open(trigger));
      });
    guideOverlay
      .querySelectorAll<HTMLElement>('[data-guide-wa]')
      .forEach((link) => {
        link.addEventListener('click', () => guideModal.close());
      });
  }

  // Doctor profile modal
  const docOverlay = document.getElementById('doctor-modal');
  if (docOverlay) {
    const docModal = createModalController(docOverlay);
    const avatarEl = docOverlay.querySelector<HTMLElement>('[data-doc-avatar]');
    const nameEl = docOverlay.querySelector<HTMLElement>('[data-doc-name]');
    const specEl = docOverlay.querySelector<HTMLElement>('[data-doc-spec]');
    const specValEl = docOverlay.querySelector<HTMLElement>('[data-doc-spec-val]');
    const bioEl = docOverlay.querySelector<HTMLElement>('[data-doc-bio]');
    const hoursEl = docOverlay.querySelector<HTMLElement>('[data-doc-hours]');
    const daysEl = docOverlay.querySelector<HTMLElement>('[data-doc-days]');
    const waEl = docOverlay.querySelector<HTMLAnchorElement>('[data-doc-wa]');

    document
      .querySelectorAll<HTMLButtonElement>('[data-doctor-open]')
      .forEach((btn) => {
        btn.addEventListener('click', () => {
          const id = Number(btn.dataset.doctorOpen);
          const doc = data.doctors.find((d) => d.id === id);
          if (!doc) return;
          if (avatarEl) avatarEl.textContent = doc.avatarText;
          if (nameEl) nameEl.textContent = doc.name;
          if (specEl) specEl.textContent = doc.specialty;
          if (specValEl) specValEl.textContent = doc.specialty;
          if (bioEl) bioEl.textContent = doc.bio;
          if (hoursEl) hoursEl.textContent = doc.hours;
          if (waEl) waEl.href = doc.waUrl;
          if (daysEl) {
            daysEl.innerHTML = '';
            data.days.forEach((d, idx) => {
              const span = document.createElement('span');
              span.className = doc.days.includes(idx)
                ? 'day-chip day-chip-on'
                : 'day-chip';
              span.textContent = d.label;
              daysEl.appendChild(span);
            });
          }
          docModal.open(btn);
        });
      });
  }
}

initInteractions();

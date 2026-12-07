'use strict';

/* =================================
   MOVING BANNER & BRAND SEAL
================================= */

const ticker = document.querySelector('.ticker');
const toggle = document.querySelector('#motion-toggle');

const reduced = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

if (ticker && toggle && !reduced.matches) {

  ticker.classList.add('motion-ready');
  toggle.hidden = false;

  toggle.addEventListener('click', () => {

    const paused = ticker.classList.toggle('paused');

    toggle.textContent = paused ? 'Play' : 'Pause';

    toggle.setAttribute(
      'aria-label',
      paused ? 'Play moving banner' : 'Pause moving banner'
    );

    const seal = document.querySelector('.seal > svg');

    if (seal) {

      seal.style.animationPlayState =
        paused ? 'paused' : 'running';

    }

  });

}

/* =================================
   FORMSPREE PROJECT INQUIRY
================================= */

const form = document.querySelector('#inquiry');

if (form) {

  const status = document.querySelector('#form-status');

  const submitButton = form.querySelector(
    'button[type="submit"]'
  );

  // Preserve the original button and custom SVG arrow.

  const originalButtonHTML = submitButton.innerHTML;

  form.addEventListener('submit', async (event) => {

    event.preventDefault();

    // Prevent duplicate submissions.

    if (submitButton.disabled) return;

    submitButton.disabled = true;

    submitButton.textContent =
      'Sending your inquiry...';

    status.className = 'form-sending';

    status.textContent =
      'Sending your project details.';

    const data = new FormData(form);

    try {

      const response = await fetch(form.action, {

        method: 'POST',

        body: data,

        headers: {
          'Accept': 'application/json'
        }

      });

      /* SUCCESSFUL SUBMISSION */

      if (response.ok) {

        status.className = 'form-success';

        status.textContent =
          "Your idea is officially in my inbox! Thank you for reaching out. I'm excited to learn more about your project and will be in touch soon. — Sophie";

        form.reset();

      } else {

        /* SUBMISSION ERROR */

        status.className = 'form-error';

        if (response.status === 429) {

          status.textContent =
            'Too many submissions. Please wait a moment and try again.';

        } else {

          status.textContent =
            'Something went wrong sending your inquiry. Please try again or email hello@sophieostudio.com directly.';

        }

      }

    } catch (error) {

      /* CONNECTION ERROR */

      status.className = 'form-error';

      status.textContent =
        'Your inquiry could not be sent. Please check your internet connection and try again.';

    } finally {

      /* RESTORE ORIGINAL BUTTON */

      submitButton.disabled = false;

      submitButton.innerHTML = originalButtonHTML;

    }

  });

}
/* =================================
   SOPHIE-O — SVG ICON SIZE CORRECTION
================================= */

/* Prevent oversized SVG icons */

svg.brand-icon {
  display: inline-block !important;
  width: 1em !important;
  height: 1em !important;
  max-width: 1em;
  max-height: 1em;
  flex: none !important;
  vertical-align: middle;
  overflow: visible;
  position: static;
}

/* Navigation button */

.nav-cta {
  display: inline-flex !important;
  align-items: center;
  justify-content: center;
  gap: 8px;
  white-space: nowrap;
}

.nav-cta svg.brand-icon {
  width: 12px !important;
  height: 12px !important;
}

/* Rotating brand seal */

.seal > .seal-center svg.brand-icon {
  width: 42px !important;
  height: 42px !important;
  max-width: 42px;
  max-height: 42px;
  animation: none !important;
  transform: none !important;
}

/* Circular hero button */

.round-link span svg.brand-icon {
  width: 24px !important;
  height: 24px !important;
  max-width: 24px;
  max-height: 24px;
}

/* Moving banner */

.ticker-group svg.brand-icon {
  width: 12px !important;
  height: 12px !important;
  max-width: 12px;
  max-height: 12px;
}

/* Portfolio arrows */

.portfolio-arrow svg.brand-icon {
  width: 20px !important;
  height: 20px !important;
  max-width: 20px;
  max-height: 20px;
}

/* Footer star */

.footer-star svg.brand-icon {
  width: 28px !important;
  height: 28px !important;
  max-width: 28px;
  max-height: 28px;
}

/* Mobile adjustments */

@media (max-width: 700px) {

  .seal > .seal-center svg.brand-icon {
    width: 28px !important;
    height: 28px !important;
    max-width: 28px;
    max-height: 28px;
  }

  .round-link span svg.brand-icon {
    width: 18px !important;
    height: 18px !important;
    max-width: 18px;
    max-height: 18px;
  }

  .nav-cta svg.brand-icon {
    width: 10px !important;
    height: 10px !important;
  }

}
/* =================================
   RESTORE ORIGINAL MOVING STRIP
================================= */

.ticker {
  display: flex;
  align-items: center;
  width: 100%;
  height: 48px !important;
  overflow: hidden;
  background: var(--burgundy);
  color: var(--cream);
  padding: 0 !important;
  gap: 0;
}

.ticker-window {
  flex: 1;
  min-width: 0;
  overflow: hidden;
}

.ticker-track {
  display: flex;
  align-items: center;
  width: max-content;
  gap: 0;
  white-space: nowrap;
}

.ticker-group {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  min-width: 100vw;
  justify-content: space-around;
}

.ticker-group > span {
  display: flex;
  align-items: center;
  flex-shrink: 0;
  gap: 16px;
  padding: 0 16px 0 0;
  font-size: 12px !important;
  font-weight: 500;
  line-height: 1 !important;
  letter-spacing: 3px;
  white-space: nowrap;
}

.ticker-group svg.brand-icon {
  display: inline-block !important;
  width: 12px !important;
  height: 12px !important;
  min-width: 12px !important;
  max-width: 12px !important;
  max-height: 12px !important;
  flex: 0 0 12px !important;
  color: var(--cream);
}

.ticker #motion-toggle {
  flex-shrink: 0;
  font-size: 10px;
  padding: 5px 15px;
}

/* MOBILE MOVING STRIP */

@media (max-width: 700px) {

  .ticker {
    height: 38px !important;
  }

  .ticker-group > span {
    font-size: 10px !important;
    letter-spacing: 2px;
    gap: 12px;
  }

  .ticker-group svg.brand-icon {
    width: 10px !important;
    height: 10px !important;
    min-width: 10px !important;
    max-width: 10px !important;
    max-height: 10px !important;
    flex: 0 0 10px !important;
  }

}
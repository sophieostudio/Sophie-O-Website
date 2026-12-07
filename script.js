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


'use strict';

/* =================================
   SOPHIE-O DESIGN STUDIO
   ACCESSIBLE WEBSITE FUNCTIONALITY
   WCAG 2.2 AA TARGET
================================= */

/* =================================
   MOVING BANNER & BRAND SEAL
================================= */

const ticker = document.querySelector('.ticker');
const toggle = document.querySelector('#motion-toggle');
const seal = document.querySelector('.seal > svg');

const reduced = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
);

let manuallyPaused = false;

/* Update all decorative animations together. */

function updateMotion() {

  const paused = reduced.matches || manuallyPaused;

  document.body.classList.toggle(
    'motion-paused',
    paused
  );

  if (ticker) {

    ticker.classList.toggle(
      'motion-ready',
      !reduced.matches
    );

    ticker.classList.toggle(
      'paused',
      paused
    );

  }

  if (seal) {

    seal.style.animationPlayState =
      paused ? 'paused' : 'running';

  }

  if (toggle) {

    toggle.hidden = reduced.matches;

    toggle.textContent =
      paused ? 'Play' : 'Pause';

    toggle.setAttribute(
      'aria-label',
      paused
        ? 'Play decorative animations'
        : 'Pause decorative animations'
    );

  }

}

/* Initialize animation controls. */

if (ticker && toggle) {

  updateMotion();

  toggle.addEventListener('click', () => {

    manuallyPaused = !manuallyPaused;

    updateMotion();

  });

} else if (seal) {

  /* Avoid continuous motion without a pause control. */

  seal.style.animationPlayState = 'paused';

}

/* Respond to changes in system accessibility settings. */

function handleMotionPreference() {

  if (ticker && toggle) {

    updateMotion();

  }

}

/* Modern browser support. */

if (typeof reduced.addEventListener === 'function') {

  reduced.addEventListener(
    'change',
    handleMotionPreference
  );

} else if (typeof reduced.addListener === 'function') {

  /* Older Safari compatibility. */

  reduced.addListener(handleMotionPreference);

}

/* =================================
   PRICING PACKAGE SELECTION
================================= */

const serviceSelect = document.querySelector('#service');

const packageLinks = document.querySelectorAll(
  '.package-link'
);

const packages = [
  'The Essential — Custom website',
  'The Signature — Custom website',
  'The Elevated — Custom website'
];

if (serviceSelect) {

  packageLinks.forEach((link, index) => {

    link.addEventListener('click', () => {

      const selectedPackage =
        link.dataset.package || packages[index];

      if (!selectedPackage) return;

      const matchingOption = Array.from(
        serviceSelect.options
      ).find(option => {

        return option.value === selectedPackage;

      });

      if (matchingOption) {

        serviceSelect.value = matchingOption.value;

        serviceSelect.dispatchEvent(
          new Event('change', { bubbles: true })
        );

      }

    });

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

  if (status && submitButton) {

    /* Preserve original button and custom SVG arrow. */

    const originalButtonHTML = submitButton.innerHTML;

    let isSubmitting = false;

    /* =================================
       ACCESSIBLE STATUS ANNOUNCEMENTS
    ================================= */

    status.setAttribute('role', 'status');
    status.setAttribute('aria-live', 'polite');
    status.setAttribute('aria-atomic', 'true');

    function showStatus(type, message) {

      status.className = `form-${type}`;

      status.textContent = message;

    }

    /* =================================
       FIELD ERROR MANAGEMENT
    ================================= */

    let errorCount = 0;

    function clearFieldError(field) {

      if (!field) return;

      const errorId = field.dataset.errorId;

      if (!errorId) return;

      const error = document.getElementById(errorId);

      if (error) {

        error.remove();

      }

      /* Preserve any original field descriptions. */

      const descriptions = (
        field.getAttribute('aria-describedby') || ''
      )
        .split(/\s+/)
        .filter(Boolean)
        .filter(id => id !== errorId);

      if (descriptions.length) {

        field.setAttribute(
          'aria-describedby',
          descriptions.join(' ')
        );

      } else {

        field.removeAttribute('aria-describedby');

      }

      field.removeAttribute('aria-invalid');

      delete field.dataset.errorId;

    }

    function clearAllFieldErrors() {

      form.querySelectorAll('[data-error-id]')
        .forEach(field => {

          clearFieldError(field);

        });

    }

    function showFieldError(field, message) {

      if (!field || !field.id) return;

      clearFieldError(field);

      errorCount += 1;

      const errorId =
        `${field.id}-error-${errorCount}`;

      const error = document.createElement('p');

      error.id = errorId;
      error.className = 'field-error';
      error.textContent = message;

      field.setAttribute('aria-invalid', 'true');

      const descriptions = (
        field.getAttribute('aria-describedby') || ''
      )
        .split(/\s+/)
        .filter(Boolean);

      descriptions.push(errorId);

      field.setAttribute(
        'aria-describedby',
        descriptions.join(' ')
      );

      field.dataset.errorId = errorId;

      field.insertAdjacentElement(
        'afterend',
        error
      );

    }

    /* Remove individual errors when a user edits a field. */

    form.addEventListener('input', event => {

      const field = event.target;

      if (field.matches('input, select, textarea')) {

        clearFieldError(field);

      }

    });

    form.addEventListener('change', event => {

      const field = event.target;

      if (field.matches('input, select, textarea')) {

        clearFieldError(field);

      }

    });

    /* =================================
       SUBMIT PROJECT INQUIRY
    ================================= */

    form.addEventListener('submit', async event => {

      event.preventDefault();

      /* Prevent duplicate submissions. */

      if (isSubmitting) return;

      clearAllFieldErrors();

      /* Preserve native browser validation. */

      if (!form.reportValidity()) return;

      const data = new FormData(form);

      isSubmitting = true;

      /*
       * Keep the button focusable while submitting.
       * aria-disabled communicates its temporary state.
       */

      submitButton.setAttribute(
        'aria-disabled',
        'true'
      );

      submitButton.textContent =
        'Sending your inquiry...';

      showStatus(
        'sending',
        'Sending your project details. Please wait.'
      );

      let firstInvalidField = null;
      let submissionSucceeded = false;

      /* =================================
         SEND TO FORMSPREE
      ================================= */

      try {

        const response = await fetch(form.action, {

          method: 'POST',

          body: data,

          headers: {
            'Accept': 'application/json'
          }

        });

        /* =================================
           SUCCESSFUL SUBMISSION
        ================================= */

        if (response.ok) {

          submissionSucceeded = true;

          form.reset();

          showStatus(
            'success',
            "Your project inquiry has been sent! Thank you for reaching out. I'm excited to learn more about your project and will be in touch soon. — Sophie"
          );

        } else {

          /* =================================
             RATE LIMIT ERROR
          ================================= */

          if (response.status === 429) {

            showStatus(
              'error',
              'Too many submissions have been received. Please wait a moment and try again, or email hello@sophieostudio.com.'
            );

          } else {

            /* Attempt to retrieve specific form errors. */

            let result = null;

            try {

              result = await response.json();

            } catch {

              /* Some responses may not contain JSON. */

            }

            if (result && Array.isArray(result.errors)) {

              result.errors.forEach(error => {

                if (!error.field || !error.message) {

                  return;

                }

                const field = Array.from(
                  form.elements
                ).find(element => {

                  return (
                    element.name === error.field &&
                    element.matches(
                      'input:not([type="hidden"]):not([hidden]), select, textarea'
                    )
                  );

                });

                if (field) {

                  showFieldError(
                    field,
                    String(error.message)
                  );

                }

              });

              firstInvalidField = form.querySelector(
                '[aria-invalid="true"]'
              );

            }

            if (firstInvalidField) {

              showStatus(
                'error',
                'Your inquiry could not be submitted. Please review the indicated fields and try again.'
              );

            } else {

              showStatus(
                'error',
                'Something went wrong sending your inquiry. Your information has been preserved. Please try again or email hello@sophieostudio.com directly.'
              );

            }

          }

        }

      } catch (error) {

        /* =================================
           CONNECTION ERROR
        ================================= */

        showStatus(
          'error',
          'We could not confirm that your inquiry was sent. Please check your internet connection. Your information has been preserved.'
        );

      } finally {

        /* =================================
           RESTORE ORIGINAL BUTTON
        ================================= */

        isSubmitting = false;

        submitButton.removeAttribute('aria-disabled');

        submitButton.innerHTML = originalButtonHTML;

        /* Focus the first field requiring correction. */

        if (firstInvalidField) {

          firstInvalidField.focus();

        }

        /*
         * Successful submission is announced by the
         * live region without unexpectedly moving focus.
         */

        if (submissionSucceeded) {

          clearAllFieldErrors();

        }

      }

    });

  }

}

/* =================================
   ACCESSIBLE SKIP NAVIGATION
================================= */

const skipLink = document.querySelector('.skip');
const mainContent = document.querySelector('#main');

if (skipLink && mainContent) {

  mainContent.setAttribute('tabindex', '-1');

  skipLink.addEventListener('click', () => {

    mainContent.focus({ preventScroll: true });

  });

}

/* =================================
   END OF SOPHIE-O STUDIO SCRIPT
================================= */

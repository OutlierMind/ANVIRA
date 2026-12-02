const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.nav-links');

if (toggle && nav) {
  toggle.addEventListener('click', () => {
    const isOpen = nav.classList.toggle('open');
    toggle.setAttribute('aria-expanded', String(isOpen));
    toggle.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  nav.querySelectorAll('a').forEach(link => {
    link.addEventListener('click', () => {
      nav.classList.remove('open');
      toggle.setAttribute('aria-expanded', 'false');
      toggle.setAttribute('aria-label', 'Open navigation');
    });
  });
}

const yearEl = document.getElementById('year');
if (yearEl) {
  yearEl.textContent = String(new Date().getFullYear());
}

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      observer.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

document.querySelectorAll('.reveal').forEach(element => observer.observe(element));

const openCollabBtn = document.getElementById('openCollabForm');
const closeCollabBtn = document.getElementById('closeCollabForm');
const collabForm = document.getElementById('collabForm');
const collabStatus = document.getElementById('collabStatus');

if (openCollabBtn && collabForm) {
  const submitBtn = collabForm.querySelector('button[type="submit"]');
  const defaultSubmitText = submitBtn ? submitBtn.innerHTML : 'Send Message <span>↗</span>';

  openCollabBtn.addEventListener('click', () => {
    collabForm.hidden = false;
    openCollabBtn.style.display = 'none';
    const firstInput = collabForm.querySelector('input[name="name"]');
    if (firstInput) firstInput.focus();
  });

  if (closeCollabBtn) {
    closeCollabBtn.addEventListener('click', () => {
      collabForm.hidden = true;
      openCollabBtn.style.display = 'inline-flex';
      if (collabStatus) collabStatus.textContent = '';
    });
  }

  collabForm.addEventListener('submit', async (e) => {
    e.preventDefault();

    if (collabStatus) {
      collabStatus.textContent = 'Sending your message...';
    }
    if (submitBtn) {
      submitBtn.disabled = true;
      submitBtn.textContent = 'Sending...';
    }

    try {
      const response = await fetch('https://formsubmit.co/ajax/vikas.iitpatna@gmail.com', {
        method: 'POST',
        headers: {
          'Accept': 'application/json'
        },
        body: new FormData(collabForm)
      });

      const result = await response.json().catch(() => ({}));

      if (response.ok && result.success !== 'false') {
        if (collabStatus) {
          collabStatus.textContent = 'Thank you! Your inquiry has been sent to ANVIRA.';
        }
        collabForm.reset();
      } else if (collabStatus) {
        collabStatus.textContent = 'Could not send right now. Please try the Gmail button or try again shortly.';
      }
    } catch (error) {
      if (collabStatus) {
        collabStatus.textContent = 'Network error. Please check your connection and try again.';
      }
    } finally {
      if (submitBtn) {
        submitBtn.disabled = false;
        submitBtn.innerHTML = defaultSubmitText;
      }
    }
  });
}

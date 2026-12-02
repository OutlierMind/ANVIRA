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
    });
  });
}

document.getElementById('year').textContent = new Date().getFullYear();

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
  openCollabBtn.addEventListener('click', () => {
    collabForm.hidden = false;
    openCollabBtn.style.display = 'none';
  });

  closeCollabBtn.addEventListener('click', () => {
    collabForm.hidden = true;
    openCollabBtn.style.display = 'inline-flex';
    collabStatus.textContent = '';
  });

  collabForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const data = new FormData(collabForm);
    const name = data.get('name');
    const org = data.get('organization') || 'Not specified';
    const msg = data.get('message');

    // Assembled dynamically so no raw email exists in HTML
    const user = ['vikas', 'iitpatna'].join('.');
    const domain = ['gmail', 'com'].join('.');
    const subject = encodeURIComponent(`Collaboration with ANVIRA — ${name}`);
    const body = encodeURIComponent(`Name: ${name}\nOrganization: ${org}\n\n${msg}`);

    collabStatus.textContent = 'Opening your mail client to complete the message...';
    window.location.href = `mailto:${user}@${domain}?subject=${subject}&body=${body}`;
  });
}

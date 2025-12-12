// Designer JS: smooth navigation, form handling, toast, small niceties
document.addEventListener('DOMContentLoaded', () => {
  // set year
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // smooth scroll for nav buttons
  document.querySelectorAll('.nav-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      const id = btn.dataset.target;
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  });

  // download resume (fallback: mailto to request resume)
  const dl = document.getElementById('downloadResume');
  if (dl) {
    dl.addEventListener('click', (e) => {
      e.preventDefault();
      // if you have a resume PDF, replace the href below with the file URL
      // window.location.href = 'resume.pdf';
      showToast('Resume not attached — you can email me at saik211104@gmail.com to request a CV.');
    });
  }

  // animate skill bars on scroll into view
  const skillBars = document.querySelectorAll('.bar span');
  const obs = new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.width = entry.target.style.width || entry.target.getAttribute('data-width') || entry.target.style.width;
        // remove after animate once
        obs.unobserve(entry.target);
      }
    });
  }, { threshold: 0.25 });

  // set initial widths from inline style, but ensure they animate
  document.querySelectorAll('.bar span').forEach(el => {
    const w = el.style.width || '0%';
    el.style.width = '0%';
    el.setAttribute('data-width', w);
    obs.observe(el);
  });

  // contact form
  const form = document.getElementById('contactForm');
  const feedback = document.getElementById('formFeedback');
  const toast = document.getElementById('toast');

  function showToast(msg, ms = 3500) {
    if (!toast) return;
    toast.textContent = msg;
    toast.hidden = false;
    toast.style.opacity = '1';
    setTimeout(() => {
      toast.style.opacity = '0';
      toast.hidden = true;
    }, ms);
  }

  if (form) {
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value.trim();
      const email = document.getElementById('email').value.trim();
      const message = document.getElementById('message').value.trim();

      if (!name || !email || !message) {
        feedback.textContent = 'Please fill all fields.';
        return;
      }

      const emailRe = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
      if (!emailRe.test(email)) {
        feedback.textContent = 'Enter a valid email address.';
        return;
      }

      // Use mailto fallback — replace this with real API endpoint if available
      const subject = encodeURIComponent(`Portfolio message from ${name}`);
      const body = encodeURIComponent(`${message}\n\n---\nName: ${name}\nEmail: ${email}`);
      window.location.href = `mailto:saik211104@gmail.com?subject=${subject}&body=${body}`;
      feedback.textContent = 'Opening your email client...';
      showToast('Opening your email client...');
    });
  }

  const resetBtn = document.getElementById('resetBtn');
  if (resetBtn) {
    resetBtn.addEventListener('click', () => {
      form.reset();
      feedback.textContent = '';
      showToast('Form cleared');
    });
  }

  // keyboard accessibility: allow Enter on project chips to open
  document.querySelectorAll('.chip').forEach(chip => {
    chip.setAttribute('tabindex', '0');
    chip.addEventListener('keydown', (e) => {
      if (e.key === 'Enter') chip.click();
    });
  });

  // small accessibility: focus visible only when keyboard tabbing
  let mouseDown = false;
  document.addEventListener('mousedown', () => mouseDown = true);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Tab') mouseDown = false;
  });
});

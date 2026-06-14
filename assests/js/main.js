// Typed effect for hero
(function(){
  const words = ["Frontend Developer", "Data Analyst", "UI/UX Enthusiast"];
  const el = document.getElementById('typed');
  let idx = 0, char = 0, forward = true;

  if (!el) return;

  function tick(){
    const current = words[idx];
    if (forward) {
      char++;
      el.textContent = current.slice(0, char);
      if (char === current.length) {
        forward = false;
        setTimeout(tick, 1400);
        return;
      }
    } else {
      char--;
      el.textContent = current.slice(0, char);
      if (char === 0) {
        forward = true;
        idx = (idx + 1) % words.length;
      }
    }
    setTimeout(tick, forward ? 90 : 50);
  }
  tick();
})();

// Contact form handling (client-side only)
(function(){
  const form = document.getElementById('contactForm');
  if (!form) return;

  function showMessage(text, type) {
    const existing = document.getElementById('formMessage');
    if (existing) existing.remove();
    const div = document.createElement('div');
    div.id = 'formMessage';
    div.className = `alert alert-${type} mt-4`;
    div.role = 'alert';
    div.textContent = text;
    form.parentNode.insertBefore(div, form.nextSibling);
    setTimeout(() => div.remove(), 5000);
  }

  form.addEventListener('submit', async function(e){
    e.preventDefault();
    const formData = new FormData(form);
    const name = formData.get('fullName')?.toString().trim();
    const email = formData.get('email')?.toString().trim();

    if (!name || !email) {
      showMessage('Please enter your name and email.', 'danger');
      return;
    }

    let endpoint = form.dataset.endpoint || '';
    if (endpoint === '#') endpoint = '';

    try {
      const response = await fetch('./assests/data/site.json');
      if (response.ok) {
        const cfg = await response.json();
        endpoint = cfg.contactEndpoint || endpoint;
      }
    } catch (e) {
      console.warn('Contact config not loaded:', e);
    }

    if (!endpoint || endpoint.includes('{your-form-id}')) {
      showMessage('The contact form is not yet configured. Please provide a valid endpoint.', 'danger');
      return;
    }

    try {
      const res = await fetch(endpoint, { method: 'POST', body: formData, headers: { 'Accept': 'application/json' } });
      if (res.ok) {
        showMessage('Thanks — your message was sent. I will contact you soon.', 'success');
        form.reset();
      } else {
        showMessage('There was an error sending your message. Please try again later.', 'danger');
        console.error('Contact endpoint returned', res.status);
      }
    } catch (err) {
      showMessage('There was an error sending your message. Please try again later.', 'danger');
      console.error(err);
    }
  });
})();

// Footer year
(function(){
  const y = document.getElementById('year');
  if (y) y.textContent = new Date().getFullYear();
})();

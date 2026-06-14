const certificateData = [
  {
    title: 'Full Stack Web Development',
    issuer: 'Coursera',
    date: '2024',
    image: './assests/images/Web Develop.png',
    description: 'Complete web development fundamentals for modern applications.'
  },
  {
    title: 'Android App Development',
    issuer: 'Udemy',
    date: '2024',
    image: './assests/images/Android Develop.png',
    description: 'Mobile-first application development with Android and responsive UI design.'
  },
  {
    title: 'Blockchain Fundamentals',
    issuer: 'Online Certification',
    date: '2024',
    image: './assests/images/Blockchain-in-the-Pharma-Industry-1080x675.jpg',
    description: 'Understanding decentralized ledgers and secure supply chain solutions.'
  },
  {
    title: 'YouTube Content Strategy',
    issuer: 'Personal Growth',
    date: '2024',
    image: './assests/images/YT.jpg',
    description: 'Driven experience with AI-assisted video summarization and content workflows.'
  }
];

function renderCertificates() {
  const grid = document.getElementById('certificatesGrid');
  if (!grid) return;

  grid.innerHTML = certificateData.map((cert, index) => `
    <button type="button" class="certificate-card" data-index="${index}" aria-label="View certificate ${cert.title}">
      <img src="${cert.image}" alt="${cert.title} certificate" />
      <div class="certificate-overlay"></div>
      <div class="certificate-info">
        <strong>${cert.title}</strong>
        <p>${cert.issuer} · ${cert.date}</p>
      </div>
    </button>
  `).join('');

  grid.querySelectorAll('.certificate-card').forEach(button => {
    button.addEventListener('click', () => {
      const index = Number(button.dataset.index);
      openLightbox(index);
    });
  });
}

function openLightbox(index) {
  const cert = certificateData[index];
  if (!cert) return;

  const lightbox = document.getElementById('certificateLightbox');
  const img = document.getElementById('lightbox-img');
  const caption = document.getElementById('lightbox-caption');
  if (!lightbox || !img || !caption) return;

  img.src = cert.image;
  img.alt = cert.title;
  caption.textContent = `${cert.title} · ${cert.issuer} · ${cert.date}`;
  lightbox.setAttribute('aria-hidden', 'false');
  lightbox.classList.add('open');
}

function closeLightbox() {
  const lightbox = document.getElementById('certificateLightbox');
  if (!lightbox) return;
  lightbox.setAttribute('aria-hidden', 'true');
  lightbox.classList.remove('open');
}

function attachLightboxEvents() {
  const closeButton = document.querySelector('#certificateLightbox .close');
  const lightbox = document.getElementById('certificateLightbox');
  if (closeButton) closeButton.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', event => {
      if (event.target === lightbox) closeLightbox();
    });
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape') closeLightbox();
    });
  }
}

window.addEventListener('DOMContentLoaded', () => {
  renderCertificates();
  attachLightboxEvents();
});
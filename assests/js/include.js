// Simple client-side includes for header/footer
document.addEventListener('DOMContentLoaded', function(){
  const load = (selector, url) => {
    const el = document.querySelector(selector);
    if(!el) return Promise.resolve();
    return fetch(url).then(res => {
      if(!res.ok) throw new Error('Failed to load: '+url);
      return res.text();
    }).then(html => { el.innerHTML = html; })
    .catch(err => { console.warn(err); });
  };

  Promise.all([
    load('#site-header', './partials/header.html'),
    load('#site-footer', './partials/footer.html')
  ]).then(()=>{
    // set footer year
    const fy = document.getElementById('footer-year');
    if(fy) fy.textContent = new Date().getFullYear();

    // Highlight active nav link
    const pagePath = location.pathname.replace(/\/index\.html$/, '/');
    const links = document.querySelectorAll('.site-header a.nav-link');
    links.forEach(a => {
      try {
        const linkPath = new URL(a.href, location.href).pathname.replace(/\/index\.html$/, '/');
        if (linkPath === pagePath) {
          a.classList.add('active');
          a.setAttribute('aria-current', 'page');
        }
      } catch (e) {
        console.warn(e);
      }
    });
  });
});

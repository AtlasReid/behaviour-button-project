const navigation = document.querySelector('.showcase-nav');
const disclosure = navigation.querySelector('.nav-disclosure');
const links = [...navigation.querySelectorAll('a[href^="#"]')];
const sections = [...document.querySelector('.showcase-main').children];
const header = document.querySelector('.showcase-header');

document.querySelector('#copyright-year').textContent = new Date().getFullYear();

disclosure.addEventListener('click', event => {
  if (event.target.closest('a')) disclosure.open = false;
});

disclosure.addEventListener('keydown', event => {
  if (event.key === 'Escape' && disclosure.open) {
    disclosure.open = false;
    disclosure.querySelector('summary').focus();
  }
});

document.addEventListener('click', event => {
  if (disclosure.open && !disclosure.contains(event.target)) disclosure.open = false;
});

let updatePending = false;

function updateNavigation() {
  updatePending = false;
  const inset = header.getBoundingClientRect().bottom + 28;
  let currentId = '';

  for (const section of sections) {
    if (section.getBoundingClientRect().top > inset) break;
    currentId = section.id;
  }

  for (const link of links) {
    if (link.hash === `#${currentId}`) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}

function scheduleUpdate() {
  if (updatePending) return;
  updatePending = true;
  requestAnimationFrame(updateNavigation);
}

window.addEventListener('scroll', scheduleUpdate, { passive: true });
window.addEventListener('resize', scheduleUpdate);
window.addEventListener('hashchange', scheduleUpdate);
scheduleUpdate();

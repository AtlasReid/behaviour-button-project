const section = document.body.dataset.destination;
const developmentAnchors = new Set([
  'development-title', 'timeline', 'timeline-title', 'hub-development', 'hub-development-title',
  'the-brief', 'brief-title', 'unboxing', 'unboxing-title', 'alternatives', 'alternatives-title',
  'first-kit', 'kit-title', 'office-tests', 'office-title', 'first-pilot', 'pilot-title',
  'feedback', 'feedback-title', 'hub-concepts', 'concepts-title', 'design-4', 'design-four-title',
  'design-5', 'design-five-title', 'design-6', 'design-six-title', 'design-7', 'design-seven-title',
  'public-pilot', 'public-pilot-title', 'future-platform', 'future-platform-title'
]);

function modelDestination(hash) {
  const design = /^(?:model-)?design-([1-7])$/.exec(hash)?.[1];
  if (!design) return null;
  if (+design <= 3) return 'hub-concepts';
  return design === '7' ? 'model-design-7' : `design-${design}`;
}

if (section) {
  const hash = location.hash.slice(1);
  const target = new URL('./index.html', location.href);
  target.search = location.search;
  target.hash = section;

  if (section === 'development' && developmentAnchors.has(hash)) target.hash = hash;
  if (section === 'design') {
    target.hash = hash === 'model-detail' ? 'model-design-7' : modelDestination(hash) ?? 'design';
  }

  location.replace(target.href);
} else {
  function followOldAnchor() {
    const hash = location.hash.slice(1);
    if (/^model-design-[1-6]$/.test(hash)) location.replace(`#${modelDestination(hash)}`);
    else if (hash === 'design-timeline') location.replace('#design');
    else if (hash === 'model-detail') location.replace('#model-design-7');
  }

  window.addEventListener('hashchange', followOldAnchor);
  followOldAnchor();
}

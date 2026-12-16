const root = document.documentElement;
const language = document.getElementById('lang');
const dialog = document.querySelector('dialog');

language.addEventListener('click', () => {
  // Keep the current project or publication in view when paragraphs reflow.
  const blocks = document.querySelectorAll('section, article, .project');
  const anchor = Array.from(blocks).filter(el => el.getBoundingClientRect().top < 105).pop();
  const top = anchor?.getBoundingClientRect().top;
  const chinese = root.dataset.language === 'en';
  root.dataset.language = chinese ? 'zh' : 'en';
  root.lang = root.dataset.language;
  language.textContent = chinese ? 'English' : '中文';
  language.setAttribute('aria-label', chinese ? '切换至英文' : 'Switch to Chinese');
  if (anchor) window.scrollBy(0, anchor.getBoundingClientRect().top - top);
});

for (const button of document.querySelectorAll('.fig')) {
  button.addEventListener('click', () => {
    dialog.querySelector('img').src = button.querySelector('img').src;
    dialog.showModal();
  });
}
dialog.addEventListener('click', () => dialog.close());

// Mark the section currently passing the sticky navigation.
const links = Array.from(document.querySelectorAll('nav div a'));
const sections = links.map(link => document.querySelector(link.hash));
function markSection() {
  const current = sections.filter(section => section.getBoundingClientRect().top < 125).pop() || sections[0];
  links.forEach((link, index) => {
    if (sections[index] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', markSection, { passive: true });
window.addEventListener('resize', markSection);
markSection();

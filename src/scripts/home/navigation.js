const bar = document.querySelector('.mast'),
  toggle = bar.querySelector('.toggle'),
  links = bar.querySelector('.links');
function collapse(except) {
  for (const item of bar.querySelectorAll('details[open]')) if (item !== except) item.open = false;
  if (!except || !links.contains(except)) {
    links.classList.remove('open');
    toggle.setAttribute('aria-expanded', 'false');
  }
}
toggle.onclick = (e) => {
  const open = !links.classList.contains('open');
  collapse();
  links.classList.toggle('open', open);
  toggle.setAttribute('aria-expanded', String(open));
  if (open && e.detail === 0) links.querySelector('a').focus();
};
document.addEventListener('click', (e) => {
  const summary = e.target.closest('.mast summary');
  if (summary) collapse(summary.parentElement);
  else if (!bar.contains(e.target) || e.target.closest('a')) collapse();
});
document.addEventListener('focusin', (e) => {
  if (!bar.contains(e.target)) collapse();
});
document.addEventListener('keydown', (e) => {
  if (e.key !== 'Escape') return;
  const active = bar.querySelector('details[open]');
  if (active) {
    active.open = false;
    active.querySelector('summary').focus();
  } else if (links.classList.contains('open')) {
    collapse();
    toggle.focus();
  }
});

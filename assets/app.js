const one = selector => document.querySelector(selector);
const menu = one('#menu');
const nav = one('#nav');
function toggleNav(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => {
  toggleNav(!nav.classList.contains('open'));
  if (nav.classList.contains('open')) nav.querySelector('a').focus();
};
nav.addEventListener('focusout', e => {
  if (e.relatedTarget && !nav.contains(e.relatedTarget) && e.relatedTarget !== menu) toggleNav(false);
});
document.addEventListener('click', e => {
  if (!e.target.closest('.bar')) toggleNav(false);
});

const dialog = one('dialog');
const field = one('dialog input');
const results = [...document.querySelectorAll('[data-search]')];
field.oninput = () => {
  const word = field.value.trim().toLowerCase();
  results.forEach(link => {
    link.hidden = !(link.textContent + link.dataset.search).toLowerCase().includes(word);
  });
  one('#results p').hidden = results.some(link => !link.hidden);
};
one('#search').onclick = () => {
  toggleNav(false);
  field.value = '';
  field.oninput();
  dialog.showModal();
  field.focus();
};
one('#close').onclick = () => dialog.close();
document.addEventListener('keydown', e => {
  if (dialog.open) {
    if (e.key === 'Escape') {
      e.preventDefault();
      dialog.close();
      one('#search').focus();
    }
    return;
  }
  if (e.key === 'Escape' && nav.classList.contains('open')) {
    toggleNav(false);
    menu.focus();
  }
  const typing = e.target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName);
  if (e.key === '/' && !e.repeat && !typing && !e.ctrlKey && !e.altKey && !e.metaKey) {
    e.preventDefault();
    one('#search').click();
  }
});

if (one('#items')) {
  const boxes = [...document.querySelectorAll('#items input')];
  const update = () => {
    const count = boxes.filter(box => box.checked).length;
    one('progress').value = count;
    one('#count').textContent = '已勾选 ' + count + ' / ' + boxes.length;
    one('#reset').disabled = !count;
  };
  one('#items').onchange = update;
  one('#reset').onclick = () => {
    boxes.forEach(box => { box.checked = false; });
    update();
  };
  one('#print').onclick = () => window.print();
  window.addEventListener('pageshow', update);
  update();
}

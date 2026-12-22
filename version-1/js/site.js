const PAGE_SIZE = 12;
const FACEBOOK = 'https://www.facebook.com/profile.php?id=61594421117216';
const $ = (selector) => document.querySelector(selector);

// Makes an element. Text is always added as text, never as HTML.
function el(tag, props = {}, ...children) {
  const node = document.createElement(tag);
  Object.entries(props).forEach(([key, value]) => {
    if (key === 'class') node.className = value;
    else node.setAttribute(key, value);
  });
  node.append(...children);
  return node;
}

function photo(cat, focus = cat.focus) {
  const img = el('img', { src: cat.photo, alt: `${cat.name}, ${cat.coat.toLowerCase()} cat` });
  img.style.objectPosition = focus;
  return img;
}

const storyLink = (cat) => `cat.html?cat=${encodeURIComponent(cat.id)}`;

function card(cat, line) {
  return el('a', { class: 'card', href: storyLink(cat) }, photo(cat), el('strong', {}, cat.name), ...(line ? [el('span', {}, line)] : []));
}

function showHome() {
  $('#stars').append(...WAITING_CATS.filter((cat) => cat.star).map((cat, i) => {
    const icon = $('#star-icon').content.cloneNode(true);
    const picture = el('a', { class: 'star-photo', href: storyLink(cat), tabindex: '-1', 'aria-hidden': 'true' }, photo(cat, cat.starFocus || cat.focus));
    return el('article', { class: 'star' }, picture, el('div', { class: 'star-text' },
      el('h3', {}, cat.name, icon),
      el('p', {}, el('strong', {}, `${cat.coat}, ${cat.age}. Found in ${cat.area}.`)),
      el('p', {}, cat.short),
      el('a', { class: i % 3 === 2 ? 'btn gold' : 'btn', href: storyLink(cat) }, `Read ${cat.name}’s story`)));
  }));
  $('#latest').append(...REHOMED_CATS.slice(0, 4).map((cat) => el('a', { class: 'snap', href: storyLink(cat) },
    photo(cat), el('strong', {}, cat.name), el('span', {}, cat.home))));
}

function showList(cats, { all, labels, group, line }) {
  let picked = all;
  let limit = PAGE_SIZE;

  function draw() {
    const search = $('#find').value.trim().toLowerCase();
    const found = cats.filter((cat) => (picked === all || group(cat) === picked) && cat.name.toLowerCase().includes(search));
    $('#cats').replaceChildren(...found.slice(0, limit).map((cat) => card(cat, line(cat))));
    $('#count').textContent = found.length
      ? `Showing ${Math.min(limit, found.length)} of ${found.length} ${found.length === 1 ? 'cat' : 'cats'}`
      : 'No cats match. Try another name or filter.';
    $('#more').hidden = found.length <= limit;
    document.querySelectorAll('#chips button').forEach((button) => {
      button.setAttribute('aria-pressed', String(button.textContent === picked));
    });
  }

  $('#chips').append(...[all, ...labels].map((label) => {
    const button = el('button', { type: 'button' }, label);
    button.addEventListener('click', () => { picked = label; limit = PAGE_SIZE; draw(); });
    return button;
  }));
  $('#find').addEventListener('input', () => { limit = PAGE_SIZE; draw(); });
  $('#more').addEventListener('click', () => {
    const next = limit;
    limit += PAGE_SIZE;
    draw();
    // Keep keyboard users where they were: on the first of the new cats.
    $('#cats').children[next].focus({ preventScroll: true });
  });
  draw();
}

function showCat() {
  const id = new URLSearchParams(window.location.search).get('cat');
  const cat = [...WAITING_CATS, ...REHOMED_CATS].find((c) => c.id === id);
  if (!cat) {
    $('#missing').hidden = false;
    return;
  }
  const rehomed = REHOMED_CATS.includes(cat);
  const { name } = cat;
  document.title = `${name} | Rags to Riches Cat Rescue`;
  $('#back').textContent = rehomed ? 'Back to all rehomed cats' : 'Back to all waiting cats';
  $('#back').href = rehomed ? 'new-homes.html' : 'waiting.html';
  $('#portrait').append(photo(cat));
  $('#name').textContent = name;

  const facts = {
    Coat: cat.coat, Age: cat.age, Sex: cat.sex, 'Found in': cat.area, 'Found by': cat.by, [rehomed ? 'Rescued in' : 'With us since']: cat.since,
  };
  $('#facts').append(...Object.entries(facts).map(([label, value]) => el('div', {}, el('dt', {}, label), el('dd', {}, value))));
  $('#next-step').append(rehomed
    ? el('p', { class: 'homed' }, `${name} has found a home`)
    : el('a', { class: 'btn', href: FACEBOOK }, `Ask about adopting ${name}`));

  const story = [
    [`How we found ${name}`, cat.found],
    [`What ${name} is like`, cat.like],
    [rehomed ? 'Life now' : 'The right home', cat.next],
  ];
  $('#tale').append(...story.map(([title, text]) => el('section', {}, el('h2', {}, title), el('p', {}, text))));
  $('#know').hidden = rehomed;
  if (!rehomed) {
    $('#good').append(...GOOD_TO_KNOW.map((label, i) => el('li', {}, el('span', {}, label), el('strong', {}, cat.good[i]))));
  }
  $('#others').append(...WAITING_CATS.filter((c) => c !== cat).slice(0, 4).map((c) => card(c)));
  document.querySelectorAll('.cat-only').forEach((part) => { part.hidden = false; });
}

const pages = {
  home: showHome,
  waiting: () => showList(WAITING_CATS, { all: 'All cats', labels: COATS, group: (cat) => cat.group, line: (cat) => `${cat.coat}, ${cat.age}` }),
  rehomed: () => showList(REHOMED_CATS, { all: 'All years', labels: YEARS, group: (cat) => cat.year, line: (cat) => cat.home }),
  cat: showCat,
};
pages[document.body.dataset.page]();

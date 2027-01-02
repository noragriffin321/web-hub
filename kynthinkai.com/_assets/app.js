'use strict';
const one = selector => document.querySelector(selector);
const all = selector => Array.from(document.querySelectorAll(selector));
function read(key) {
  try { return localStorage.getItem('kynthink.' + key) || ''; }
  catch { return ''; }
}
function write(key, value) {
  try { localStorage.setItem('kynthink.' + key, value); }
  catch { /* Keep current page controls usable without storage. */ }
}
const menu = one('#menu');
const links = one('#links');
function toggleMenu(open) {
  links.hidden = !open;
  menu.setAttribute('aria-expanded', String(open));
}
menu.onclick = () => toggleMenu(links.hidden);
document.addEventListener('click', event => {
  if (!menu.contains(event.target)) toggleMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !links.hidden) {
    toggleMenu(false);
    menu.focus();
  }
});
function theme(dark) {
  document.documentElement.classList.toggle('dark', dark);
  one('#theme').setAttribute('aria-pressed', String(dark));
}
theme(read('theme') === 'dark');
one('#theme').onclick = () => {
  theme(!document.documentElement.classList.contains('dark'));
  write('theme', document.documentElement.className);
};
if (one('#journal')) {
  const params = new URLSearchParams(location.search);
  const articles = all('article');
  const saved = new Set(read('saved').split(',').filter(Boolean));
  const savedOnly = params.has('saved');
  const query = one('#query'), topic = one('#topic'), month = one('#month');
  const slides = one('#slides'), statusBox = one('#status');
  let selected = articles.find(item => item.id === params.get('story'));
  function filter() {
    const term = query.value.trim().toLowerCase();
    let count = 0;
    for (const item of articles) {
      item.hidden = Boolean((selected && item !== selected) ||
        (savedOnly && !saved.has(item.id)) ||
        (topic.value && topic.value !== item.dataset.topic) ||
        (month.value && month.value !== item.dataset.month) ||
        !item.textContent.toLowerCase().includes(term));
      if (!item.hidden) count++;
    }
    statusBox.hidden = !selected && !savedOnly && !term && !topic.value && !month.value;
    statusBox.querySelector('span').textContent = selected ? 'Reading a story' :
      savedOnly && !count && !saved.size ? 'Use the bookmark beside a story to save it here.' :
      count + (savedOnly ? ' saved' : '') + (count === 1 ? ' story' : ' stories');
    slides.hidden = !statusBox.hidden;
  }
  for (const control of [query, topic, month]) {
    control.oninput = () => { selected = null; filter(); };
  }
  if (params.has('search')) {
    one('#journal').prepend(one('#filters'));
    query.focus();
  }
  for (const item of articles) {
    const bookmark = item.querySelector('.bookmark');
    const more = item.querySelector('.more');
    const body = more.parentElement.nextElementSibling;
    function expand(open) {
      body.hidden = !open;
      more.textContent = open ? 'Less' : 'More';
      more.setAttribute('aria-expanded', String(open));
    }
    expand(item === selected);
    more.onclick = () => expand(body.hidden);
    bookmark.setAttribute('aria-pressed', String(saved.has(item.id)));
    bookmark.onclick = () => {
      if (saved.has(item.id)) saved.delete(item.id);
      else saved.add(item.id);
      write('saved', [...saved].join(','));
      bookmark.setAttribute('aria-pressed', String(saved.has(item.id)));
      filter();
    };
    item.querySelector('.tag').onclick = () => {
      selected = null;
      topic.value = item.dataset.topic;
      filter();
      statusBox.scrollIntoView();
    };
  }
  const featured = articles.slice(0, 3);
  function rotate(step) {
    if (step > 0) featured.push(featured.shift());
    if (step < 0) featured.unshift(featured.pop());
    articles[3].before(...featured);
    featured[0].querySelector('.photo').append(slides);
    if (step) slides.children[step > 0 ? 1 : 0].focus({preventScroll:true});
  }
  slides.firstElementChild.onclick = () => rotate(-1);
  slides.lastElementChild.onclick = () => rotate(1);
  rotate(0);
  filter();
}
const tabs = all('[role=tab]');
tabs.forEach((tab, i) => {
  tab.onclick = () => tabs.forEach(button => {
    button.setAttribute('aria-selected', String(button === tab));
    document.getElementById(button.getAttribute('aria-controls')).hidden = button !== tab;
  });
  tab.onkeydown = event => {
    const index = {ArrowLeft:i+tabs.length-1, ArrowRight:i+1, Home:0, End:tabs.length-1}[event.key];
    if (!Number.isInteger(index)) return;
    event.preventDefault();
    tabs[index % tabs.length].focus();
    tabs[index % tabs.length].click();
  };
});
const fields = all('#budget input');
function estimate() {
  const valid = fields.every(input => input.value && input.validity.valid);
  const total = fields.reduce((value, input) => value * input.valueAsNumber, 1);
  one('output').value = valid ? '$' + total.toFixed(2) + ' / week' : 'Enter a valid amount in each field.';
}
fields.forEach(field => field.oninput = estimate);
if (fields.length) estimate();
all('details').forEach(section => {
  section.ontoggle = () => {
    if (section.open) all('details').forEach(other => {
      if (other !== section) other.open = false;
    });
  };
});

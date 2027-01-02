const trips = [
  {
    "id": "coast",
    "title": "Big Sur Coast",
    "state": "California",
    "miles": 90,
    "type": "Coastal",
    "route": "Monterey → Big Sur → San Simeon",
    "story": "Start with coffee in Monterey, then follow the cliffs south. Leave an hour for the cypress trails at Point Lobos and split a picnic on the beach at the end of the drive.",
    "tip": "Pack lunch in Monterey. Services thin out south of Carmel."
  },
  {
    "id": "alpine",
    "title": "Going-to-the-Sun Road",
    "state": "Montana",
    "miles": 50,
    "type": "Mountains",
    "route": "West Glacier → Logan Pass → St. Mary",
    "story": "Watch the cedar canopy open into a wall of stone above Lake McDonald. Cross the divide at Logan Pass and save time for the short walk to Sun Point.",
    "tip": "Check seasonal road access before choosing your dates."
  },
  {
    "id": "desert",
    "title": "Monument Valley",
    "state": "Arizona & Utah",
    "miles": 78,
    "type": "Desert",
    "route": "Kayenta → Monument Valley → Bluff",
    "story": "Take US 163 past sandstone towers into the open country of southern Utah. Stop at the visitor center for a wide view of the Mittens and finish with dinner in Bluff.",
    "tip": "Budget separately for tribal park entry and guided tours."
  },
  {
    "id": "forest",
    "title": "Redwood Highway",
    "state": "California",
    "miles": 32,
    "type": "Forests",
    "route": "Phillipsville → Weott → Pepperwood",
    "story": "Trade the main highway for the Avenue of the Giants. Walk beneath old-growth redwoods at Founders Grove, then stretch out beside the Eel River.",
    "tip": "Bring a layer for the cooler air under the trees."
  },
  {
    "id": "hills",
    "title": "Blue Ridge Parkway",
    "state": "North Carolina",
    "miles": 86,
    "type": "Mountains",
    "route": "Asheville → Craggy Gardens → Linville Falls",
    "story": "Follow a rolling ridgeline toward the high meadows of Craggy Gardens. Give the group a long lunch break before the final stretch to the falls.",
    "tip": "Download the route before leaving Asheville and check for parkway closures."
  },
  {
    "id": "bay",
    "title": "Golden Gate Escape",
    "state": "California",
    "miles": 39,
    "type": "Coastal",
    "route": "San Francisco → Sausalito → Point Reyes Station",
    "story": "Cross the bridge early for a bakery stop in Sausalito. Follow the coast through Stinson Beach and pick up a wedge of local cheese in Point Reyes Station.",
    "tip": "Allow extra time for the winding approach to Stinson Beach."
  },
  {
    "id": "canyon",
    "title": "Red Rock Country",
    "state": "Utah",
    "miles": 124,
    "type": "Desert",
    "route": "Torrey → Boulder → Bryce Canyon",
    "story": "Climb Boulder Mountain, pause for lunch in Boulder and watch the landscape change from pale slickrock to spires of orange limestone along Scenic Byway 12.",
    "tip": "Fill up in Torrey and keep room in the schedule for overlooks."
  },
  {
    "id": "lake",
    "title": "Lake Tahoe Loop",
    "state": "California & Nevada",
    "miles": 72,
    "type": "Lakes",
    "route": "South Lake Tahoe → Emerald Bay → Incline Village → South Lake Tahoe",
    "story": "Circle the lake clockwise for a morning above Emerald Bay. Stop for sandwiches in Tahoe City and spend the afternoon exploring the granite shoreline near Sand Harbor.",
    "tip": "Plan a second beach option if the first parking lot fills."
  },
  {
    "id": "valley",
    "title": "Willamette Valley",
    "state": "Oregon",
    "miles": 68,
    "type": "Countryside",
    "route": "Portland → Newberg → McMinnville → Salem",
    "story": "Spend a slow day among farm stands and hazelnut orchards. Stop for seasonal fruit outside Newberg and browse the bookshops on Third Street in McMinnville.",
    "tip": "Keep a cooler handy for the trip back from the farm stands."
  },
  {
    "id": "pines",
    "title": "Cascade Lakes Drive",
    "state": "Oregon",
    "miles": 66,
    "type": "Lakes",
    "route": "Bend → Sparks Lake → Crescent Cutoff",
    "story": "Head west from Bend toward Mount Bachelor. Set out a breakfast spread beside Sparks Lake and follow the chain of forest lakes south through lodgepole pines.",
    "tip": "Check snow closures and bring a day pass for trailhead parking."
  }
];
const $ = selector => document.querySelector(selector);
const icon = id => `<svg aria-hidden="true" viewBox="0 0 24 24"><use href="#${id}"/></svg>`;
const art = t => `<img src="./_assets/${t.id}.svg" alt="" width="400" height="520">`;
const meta = t => `${t.state} <i>•</i> ${t.miles} mi`;
const dialog = $('dialog');
let saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('carshare-trips') || '[]');
  saved = new Set(trips.filter(t => ids.includes(t.id)).map(t => t.id));
} catch {}
function heart(t) {
  return `<button class="heart" data-save="${t.id}" aria-pressed="${saved.has(t.id)}" aria-label="Save ${t.title}">${icon('heart')}</button>`;
}
function tile(t) {
  return `<article class="tile"><button data-open="${t.id}"><span class="picture">${art(t)}</span><strong>${t.title}</strong><small>${meta(t)}</small></button>${heart(t)}</article>`;
}
function row(t) {
  return `<article class="row"><button data-open="${t.id}">${art(t)}<span><small>${meta(t)}</small><strong>${t.title}</strong><span>${t.route}</span></span></button>${heart(t)}</article>`;
}
function show(content) {
  $('#results').hidden = true;
  $('#detail').innerHTML = content;
  if (!dialog.open) dialog.showModal();
  dialog.scrollTop = 0;
  $('.close').focus();
}
function showSaved() {
  const list = trips.filter(t => saved.has(t.id));
  show('<h2 id="modalTitle" data-list>Saved trips</h2>' + (list.length ? list.map(row).join('') :
    '<p>Select a heart to keep a drive here on this device.</p><a class="primary" href="./explore.html">Explore all drives</a>'));
}
function showTrip(t) {
  show(`<div class="detail">${art(t)}${heart(t)}</div><small>${meta(t)}</small><h2 id="modalTitle">${t.title}</h2><b>${t.route}</b><p>${t.story}</p><p><b>Trip tip</b> · ${t.tip}</p><a class="primary" href="./?trip=${t.id}#cost">Calculate for ${t.miles} miles ${icon('arrow')}</a>`);
}
$('#count').textContent = saved.size;
document.addEventListener('click', e => {
  const button = e.target.closest('button');
  if (!e.target.closest('form')) $('#results').hidden = true;
  if (e.target === dialog) {
    const box = dialog.getBoundingClientRect();
    if (e.clientX < box.left || e.clientX > box.right || e.clientY < box.top || e.clientY > box.bottom) dialog.close();
  }
  if (!button) return;
  const {open, save} = button.dataset;
  if (open) showTrip(trips.find(t => t.id === open));
  if (button.matches('.close')) dialog.close();
  if (button.matches('.saved')) showSaved();
  if (save) {
    if (saved.has(save)) saved.delete(save);
    else saved.add(save);
    try { localStorage.setItem('carshare-trips', JSON.stringify([...saved])); } catch {}
    $('#count').textContent = saved.size;
    document.querySelectorAll(`[data-save="${save}"]`).forEach(el => el.setAttribute('aria-pressed', saved.has(save)));
    if (dialog.open && $('[data-list]')) showSaved();
  }
});
const input = $('input[type=search]');
const results = $('#results');
function search() {
  const words = input.value.toLowerCase().trim().split(/\s+/);
  const hits = trips.filter(t => words.every(word => [t.title,t.state,t.type,t.route].join(' ').toLowerCase().includes(word)));
  results.innerHTML = hits.map(t => `<button type="button" data-open="${t.id}">${art(t)}<span>${t.title}<small>${meta(t)}</small></span></button>`).join('') || '<p role="status">No trips found. Try Oregon or coastal.</p>';
  results.hidden = false;
}
input.addEventListener('input', search);
input.addEventListener('focus', search);
$('form').addEventListener('submit', e => {
  e.preventDefault();
  search();
  results.querySelector('button')?.focus();
});
$('form').addEventListener('keydown', e => {
  if (e.key === 'Escape') { input.focus(); results.hidden = true; }
  if (e.key === 'ArrowDown' && e.target === input) { e.preventDefault(); search(); results.querySelector('button')?.focus(); }
});
document.addEventListener('focusin', e => { if (!e.target.closest('form')) results.hidden = true; });
const params = new URLSearchParams(location.search);
if ($('#slides')) {
  let index = 0;
  function slide(to) {
    index = (to + trips.length) % trips.length;
    $('#slides').innerHTML = Array.from({length:5}, (_,i) => tile(trips[(index+i)%trips.length])).join('');
    $('#dots').querySelectorAll('button').forEach((el,i) => el.setAttribute('aria-current', i === index));
  }
  trips.forEach((t,i) => {
    const dot = document.createElement('button');
    dot.setAttribute('aria-label','Show ' + t.title);
    dot.onclick = () => slide(i);
    $('#dots').append(dot);
  });
  $('.prev').onclick = () => slide(index-1);
  $('.next').onclick = () => slide(index+1);
  slide(0);
  let start;
  $('#slides').addEventListener('touchstart', e => {start=e.touches[0].clientX;}, {passive:true});
  $('#slides').addEventListener('touchend', e => {
    const delta = start - e.changedTouches[0].clientX;
    if (Math.abs(delta)>50) slide(index+Math.sign(delta));
  });
  const tabs = $('[role=tablist]');
  const choices = [
    ['All guides','M3 4h7v6H3zM14 4h7v6h-7zM3 14h7v6H3zM14 14h7v6h-7z',t=>true],
    ['Under 60 mi','M2 17h20M6 14a6 6 0 0 1 12 0M12 3v2M3 7l2 2M21 7l-2 2',t=>t.miles<60],
    ['60+ mi','M1 19 9 5l5 8 3-5 6 11ZM6 10l3 2 3-2',t=>t.miles>=60]
  ];
  function select(i) {
    [...tabs.children].forEach((el,j) => {
      el.setAttribute('aria-selected',i===j);
      el.tabIndex = i===j ? 0 : -1;
    });
    $('#guides').setAttribute('aria-labelledby','tab'+i);
    $('#guides').innerHTML = trips.filter(choices[i][2]).map(row).join('');
  }
  choices.forEach(([label,path],i) => {
    const el = document.createElement('button');
    el.innerHTML = `<svg aria-hidden="true" viewBox="0 0 24 24"><path d="${path}"/></svg>${label}`;
    el.id='tab'+i;
    el.setAttribute('role','tab');
    el.setAttribute('aria-controls','guides');
    el.onclick = () => select(i);
    el.onkeydown = e => {
      if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
      e.preventDefault();
      const next = (i+(e.key==='ArrowRight'?1:2))%3;
      select(next);
      tabs.children[next].focus();
    };
    tabs.append(el);
  });
  select(0);
  const selected = trips.find(t=>t.id===params.get('trip'));
  if (selected) {
    $('#miles').value = selected.miles;
    $('#cost p').textContent = selected.title + ' · Estimate in US dollars';
  }
  const fields = [...document.querySelectorAll('.fields input')];
  function estimate() {
    const [distance, people, mpg, gas, fees] = fields.map(el=>el.valueAsNumber);
    const total = distance / mpg * gas + fees;
    $('output').innerHTML = fields.every(el=>el.validity.valid) && Number.isFinite(total)
      ? `<strong>$${(total/people).toFixed(2)}</strong> per person <small>$${total.toFixed(2)} total</small>`
      : 'Enter valid amounts and at least one traveler.';
  }
  $('#cost').addEventListener('input',estimate);
  estimate();
  document.querySelectorAll('details').forEach(item=>item.addEventListener('toggle',()=>{
    if(item.open) document.querySelectorAll('details[open]').forEach(other=>{if(other!==item) other.open=false;});
  }));
}
if ($('#catalog')) {
  const types = ['All',...new Set(trips.map(t=>t.type))];
  function filter(type) {
    $('#catalog').innerHTML = trips.filter(t=>type==='All'||t.type===type).map(tile).join('');
    [...$('#filters').children].forEach(el=>el.setAttribute('aria-pressed',el.textContent===type));
  }
  types.forEach(type=>{
    const button=document.createElement('button');
    button.textContent=type;
    button.onclick=()=>{
      filter(type);
      history.replaceState(null,'',type==='All'?'./explore.html':'?type='+type);
    };
    $('#filters').append(button);
  });
  filter(types.includes(params.get('type'))?params.get('type'):'All');
}

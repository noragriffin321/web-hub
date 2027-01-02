const stories = [
  [
    "Trail guides",
    "How to plan a hike worth waking up for",
    "Two backpackers on a rocky path beneath snowy peaks",
    "A short climb, a quiet ridge and breakfast with a view. Here\u2019s how to fit a mountain morning into the hours before lunch.",
    "Start with the time you need to be home. Subtract the drive both ways and give yourself half an hour for breakfast on the ridge. Use the remaining time to pick a familiar out-and-back with a clear turnaround point.",
    "Look for an east-facing opening partway up the trail. The first bench above the trees often gets the same light as the summit. Pack breakfast on top, check local access hours and set a turnaround alarm before you leave."
  ],
  [
    "Camping",
    "What to cook on your first night under canvas",
    "Friends gathered at a woodland campsite",
    "A single pot, a lemon and a tin of beans make a welcome dinner after a late arrival at camp.",
    "At home, measure a cup of quick couscous into a container with a pinch of salt and smoked paprika. Pack a small can of chickpeas, a lemon, olive oil and a handful of almonds.",
    "Once the tent is up, prepare the couscous according to the packet. Fold in the drained chickpeas, oil and lemon juice. Finish with crushed almonds, split between two bowls and pack out the empty can."
  ],
  [
    "Trail guides",
    "The case for taking the longer way home",
    "Late sunlight on a winding forest path",
    "A shaded woodland loop can turn a familiar walk into the best hour of your weekend.",
    "On a printed park map, trace the trail you usually take. Look for a signed parallel path that returns to the same entrance through a different kind of landscape.",
    "Try the new stretch first while you have plenty of daylight. At the junction, look back and photograph the sign. Leave ten minutes for the place you would usually walk right past."
  ],
  [
    "Field kitchen",
    "A better cup of coffee at the trailhead",
    "Coffee in ceramic cups on a wooden table",
    "Three small changes that keep a flask of coffee tasting fresh all morning.",
    "Warm the flask with hot water while you grind the beans. For two generous cups, start with 30 grams of medium-ground coffee and half a liter of water.",
    "Brew just before leaving. Empty the warming water and transfer the filtered coffee straight into the flask. Bring milk separately and pour only what you want to drink at each stop."
  ],
  [
    "Slow travel",
    "Leave a whole day for the lake",
    "Bow of a wooden boat on a mountain lake",
    "One stretch of shoreline, a picnic and a free afternoon make a good argument for staying put.",
    "Pick a lakeside village where the dock, a bakery and a public walking path are all within a few blocks. Check the last bus first and keep a copy of the timetable.",
    "Walk the public shore in the morning. Buy lunch on your return and settle near the dock. For the afternoon, choose a local boat tour or take a sketchbook back to your favorite bend."
  ],
  [
    "Trail guides",
    "How to read a ridgeline before you set out",
    "Layered blue mountains above a pine valley",
    "A paper map tells you more about the rhythm of a climb than a distance alone ever will.",
    "Follow the trail with a fingertip. Close contour lines mark steep ground, while wide gaps suggest gentler stretches. Check the contour interval in the legend before comparing maps.",
    "Circle every dip between high points. Each dip means a climb on the way back. Add those climbs to your estimate and mark a lower alternative for a windy day."
  ],
  [
    "Slow travel",
    "A weekend road trip with just two stops",
    "A desert road winding between sandstone cliffs",
    "Give the drive a little structure and leave room for the roadside places that catch your eye.",
    "Pick one anchor for each day, such as a small museum on Saturday and a canyon walk on Sunday. Find a place to sleep between them.",
    "Save the route offline and note fuel stops. Keep the final hour of each drive free so you can pull into a signed overlook and stay until the light changes."
  ],
  [
    "Camping",
    "Where to pitch a tent for a quieter morning",
    "Tent on a grassy hillside at sunset",
    "The best spot in a busy campground is often a few steps away from the best view.",
    "Open the campground map before booking. Trace the paths between parking, water taps and bathrooms. Sites beside those shortcuts hear every early riser.",
    "Look for a designated level pad set back from the main loop. Check the direction of morning light and point the door toward a clear opening where you can sit with a mug."
  ],
  [
    "Trail guides",
    "Can a short run double as a scouting trip?",
    "Runners silhouetted against the blue morning sky",
    "Use an easy neighborhood run to find a new starting point for your next long walk.",
    "Choose one public greenway and two possible entrances. Keep the pace easy enough to notice signs, water fountains and where the pavement ends.",
    "At each entrance, record the nearest transit stop and opening hours. On the way home, join the two entrances on a map and invite a friend to walk the link."
  ],
  [
    "Trail guides",
    "What to look for on a riverside walk",
    "Deeper green water between tall evergreens",
    "A small field exercise for noticing the bends, textures and sounds along a wooded river.",
    "Choose three viewpoints on an established path. At the first, listen for a minute and note where the water sounds loudest.",
    "From the next two, compare the inside and outside of a bend. Sketch where gravel collects and where the trees lean out. Return next season with the same page."
  ],
  [
    "Trail guides",
    "Why the last mile deserves more time",
    "Soft amber light over distant mountain ranges",
    "Build a little space into the descent for tired legs and the changing afternoon light.",
    "Work backward from your planned finish and reserve a generous block for the final mile. A rocky descent can take just as much attention as the climb.",
    "Pick a landmark near the end where you can pause and check your pace. Once home, write down how long the return actually took and use that figure next time."
  ],
  [
    "Slow travel",
    "The art of choosing a cabin for two nights",
    "A lakeside cabin beneath cloud-covered peaks",
    "Start with the walk from the front door and work back to the amenities you need.",
    "Find the cabin on a public map. Check whether a footpath actually connects the door to the lake, or if the route follows a busy road.",
    "Ask what the kitchen includes and when the nearest shop closes. Bring a first-night meal and choose one walk you can start without getting back in the car."
  ]
];
const $ = selector => document.querySelector(selector);
const all = selector => [...document.querySelectorAll(selector)];
const modal = $('dialog');
const panel = $('#panel');
const saved = new Set();
try {
  JSON.parse(localStorage.getItem('peakly-saved') || '[]').forEach(id => {
    if (Number.isInteger(id) && stories[id]) saved.add(id);
  });
} catch {}
function menu(open) {
  $('#nav').classList.toggle('open', open);
  $('#menu').setAttribute('aria-expanded', String(open));
}
$('#menu').onclick = () => menu(!$('#nav').classList.contains('open'));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape') menu(false);
});
document.addEventListener('click', event => {
  if (!event.target.closest('#menu')) menu(false);
  const link = event.target.closest('[data-story]');
  if (!link || event.metaKey || event.ctrlKey || event.shiftKey) return;
  event.preventDefault();
  showStory(Number(link.dataset.story));
});
$('#close').onclick = () => modal.close();
modal.onclick = event => {
  if (event.target === modal) modal.close();
};
function display(content) {
  panel.innerHTML = content;
  if (!modal.open) modal.showModal();
  modal.scrollTop = 0;
  $('#close').focus();
}
function photo(id) {
  return `<img src="./_assets/story-${id}.svg" alt="${stories[id][2]}">`;
}
function showStory(id) {
  const [category,title,,summary,first,second] = stories[id];
  display(`<small>${category}</small><h2 id="modal-title">${title}</h2>${photo(id)}
    <p><b>${summary}</b></p><p>${first}</p><p>${second}</p><button class="cta" id="save"></button>`);
  const button = $('#save');
  function label() {
    button.textContent = saved.has(id) ? 'Remove from saved' : 'Save story';
  }
  label();
  button.onclick = () => {
    if (saved.has(id)) saved.delete(id);
    else saved.add(id);
    try { localStorage.setItem('peakly-saved', JSON.stringify([...saved])); } catch {}
    label();
  };
}
const matches = (entry, query) => entry.join(' ').toLowerCase().includes(query.trim().toLowerCase());
function browse(onlySaved) {
  display(`<h2 id="modal-title">${onlySaved ? 'Saved stories' : 'Search stories'}</h2>
    ${onlySaved ? '' : '<input type="search" aria-label="Search stories" placeholder="Try camping or coffee">'}
    <div id="results" aria-live="polite"></div>`);
  const input = $('#panel input');
  function update() {
    $('#results').innerHTML = stories.map((entry,id) =>
      (onlySaved ? saved.has(id) : matches(entry,input.value))
      ? `<button data-story="${id}">${photo(id)}${entry[1]}</button>` : ''
    ).join('') || (onlySaved ? '<p>Open a story and choose Save story to keep it here.</p>' : '<p>No matches. Try a different keyword.</p>');
  }
  if (input) {
    input.oninput = update;
    input.focus();
  }
  update();
}
$('#search').onclick = () => browse(false);
$('#saved').onclick = () => browse(true);
if ($('.library')) {
  const input = $('.library input');
  const filters = all('.filters button');
  function filter() {
    const hash = location.hash.slice(1);
    const active = filters.find(button => button.id === hash) || filters[0];
    filters.forEach(button => button.setAttribute('aria-pressed',String(active === button)));
    let count = 0;
    all('.tile').forEach((tile,id) => {
      tile.hidden = !(matches(stories[id],input.value) && (active === filters[0] || stories[id][0] === active.textContent));
      if (!tile.hidden) count++;
    });
    $('.library [role=status]').textContent = count ? count + (count === 1 ? ' story' : ' stories') : 'No matches. Try another category or keyword.';
    const id = Number(hash.replace(/^story-/, ''));
    if (hash.startsWith('story-') && Number.isInteger(id) && stories[id] && !modal.open) showStory(id);
  }
  filters.forEach(button => button.onclick = () => {
    history.replaceState(null,'','#'+button.id);
    filter();
  });
  input.oninput = filter;
  window.addEventListener('hashchange',filter);
  filter();
}
if ($('#lead')) {
  let index = 0;
  const featured = [0,11,7];
  all('.arrows button').forEach((button,n) => button.onclick = () => {
    index = (index + (n ? 1 : -1) + featured.length) % featured.length;
    const id = featured[index];
    const [category,title,alt,summary] = stories[id];
    $('#lead img').src = './_assets/story-'+id+'.svg';
    $('#lead img').alt = alt;
    $('#lead small').textContent = category;
    $('#lead p').textContent = summary;
    const link = $('#lead a');
    link.textContent = title;
    link.dataset.story = id;
    link.href = 'explore.html#story-'+id;
  });
  const tabs = all('[role=tab]');
  const distance = $('#distance');
  const gain = $('#gain');
  let pace = 1;
  function estimate() {
    const speed = [2,2.5,3][pace];
    const minutes = Math.round(distance.value * 60 / speed + gain.value * .03);
    $('#miles').textContent = distance.value + ' mi';
    $('#feet').textContent = Number(gain.value).toLocaleString('en-US') + ' ft';
    $('#estimate strong').textContent = Math.floor(minutes/60)+'h '+minutes%60+'m';
    $('#estimate span').textContent = speed + ' mph · Excludes breaks';
  }
  function activate(i) {
    pace = i;
    tabs.forEach((tab,n) => {
      tab.tabIndex = n === i ? 0 : -1;
      tab.setAttribute('aria-selected',String(n === i));
    });
    $('#estimate').setAttribute('aria-labelledby',tabs[i].id);
    $('#estimate img').src = './_assets/'+tabs[i].textContent.toLowerCase()+'.svg';
    estimate();
  }
  tabs.forEach((tab,i) => {
    tab.onclick = () => activate(i);
    tab.onkeydown = event => {
      const next = {ArrowLeft:(i+2)%3,ArrowRight:(i+1)%3,Home:0,End:2}[event.key];
      if (next === undefined) return;
      event.preventDefault();
      tabs[next].focus();
      activate(next);
    };
  });
  distance.oninput = gain.oninput = estimate;
  activate(1);
  all('details').forEach(item => item.ontoggle = () => {
    if (item.open) all('details').forEach(other => { if (other !== item) other.open = false; });
  });
}

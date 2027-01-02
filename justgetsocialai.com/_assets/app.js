const ideas = [
  ['Coffee crawl','Food & drink',10,75,'Choose two cafés within a ten-minute walk. Split a pastry at the first and order a house specialty at the second. Compare notes on the walk back.','Want to try two coffee spots on Saturday at 10? I’ll pick a short route.'],
  ['One-color photo walk','Outdoors',0,60,'Pick a color together. Take ten phone photos of things in that shade, from shop signs to flowers. Meet on a bench and trade your favorite three.','Photo walk Sunday at 3? Bring your phone and pick a color.'],
  ['Pizza night','At home',8,90,'Set out flatbreads, sauce and cheese. Ask each friend to bring one topping. Pair up to invent a combination and name it before serving slices.','Pizza at mine Friday at 7? Bring one topping and I’ll cover the bases.'],
  ['Record shop roulette','Arts & culture',0,45,'Find a shop with free listening stations. Each person picks a record by the sleeve alone. Take turns listening and trade a favorite track.','Meet at the record shop Saturday at 2? Let’s find a new band by cover art alone.'],
  ['Park pickup game','Outdoors',0,60,'Bring a ball and water to a public court. Warm up with a passing circle, then play short games to five points. Switch teams each round.','Free for a pickup game at 5 on Sunday? I’ve got a ball.'],
  ['Paperback swap','Arts & culture',0,40,'Bring one book you can part with. Read an opening line aloud and let the group guess the genre. Trade books over a picnic table.','Book swap on Saturday at noon? Bring a paperback you’d love someone else to read.'],
  ['Sunset picnic','Food & drink',6,90,'Choose a west-facing spot with a clear path home. Divide fruit, bread, dips and a blanket among the group. Arrive half an hour before sunset.','Picnic on Thursday before sunset? I’ll bring bread and a blanket.'],
  ['Album listening party','At home',0,55,'Pick an album nobody has heard all the way through. Dim the lights and listen from start to finish. Vote on the track to play twice.','Come over Wednesday at 8 for a full album listen? You pick the record.']
].map(([title,category,cost,time,plan,invite],id)=>({title,category,cost,time,plan,invite,id}));

const $ = selector => document.querySelector(selector);
const menu = $('#menu');
function toggleMenu(open) {
  $('#links').classList.toggle('open',open);
  menu.setAttribute('aria-expanded',open);
  menu.setAttribute('aria-label',open?'Close menu':'Open menu');
}
menu.onclick=()=>toggleMenu(!$('#links').classList.contains('open'));
document.addEventListener('click',event=>{if(!menu.contains(event.target)) toggleMenu(false)});
document.addEventListener('keydown',event=>{if(event.key==='Escape') toggleMenu(false)});

const saved = new Set();
try {
  const ids = JSON.parse(localStorage.getItem('jgs.saved') || '[]');
  ideas.forEach(({id})=>{if(ids.includes(id)) saved.add(id)});
} catch {}
const heart = $('#saved svg').outerHTML;
const dialog = $('dialog');
const content = $('#content');
const price = item => item.cost ? '$'+item.cost+' / person' : 'Free';
function updateSaved(){
  $('#count').textContent=saved.size;
  document.querySelectorAll('[data-save]').forEach(button=>{
    button.setAttribute('aria-pressed',saved.has(Number(button.dataset.save)));
  });
}
function show(html){
  content.innerHTML=html;
  updateSaved();
  if(!dialog.open) dialog.showModal();
  else $('#close').focus();
  dialog.scrollTop=0;
}
function showSaved(){
  show('<h2 id="modalTitle">Saved ideas</h2>'+([...saved].map(id=>`<button class="entry" data-open="${id}">${ideas[id].title} ↗</button>`).join('') || '<p>Tap the heart on an idea to keep it here.</p><a class="btn" href="explore.html">Explore ideas ↗</a>'));
}
function openIdea(id){
  const item=ideas[id];
  show(`<small>${item.category} / ${item.time} min / ${price(item)}</small>
    <h2 id="modalTitle">${item.title}</h2><p>${item.plan}</p>
    <blockquote>${item.invite}</blockquote><div class="actions"><button class="btn" id="copy">Copy invite</button>
    <button data-save="${id}" aria-label="Save idea">${heart} Save</button></div><div role="status" id="notice"></div>`);
  $('#copy').onclick=async()=>{
    try {
      await navigator.clipboard.writeText(item.invite);
      if($('#notice')) $('#notice').textContent='Invitation copied.';
    } catch {
      const quote=$('blockquote');
      if(!quote) return;
      const range=document.createRange();
      range.selectNodeContents(quote);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      $('#notice').textContent='Select Copy to copy the highlighted invitation.';
    }
  };
}
$('#saved').onclick=showSaved;
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{
  if(e.target===dialog && (e.offsetX<0 || e.offsetX>dialog.clientWidth || e.offsetY<0 || e.offsetY>dialog.clientHeight)) dialog.close();
};
document.addEventListener('click',e=>{
  const button=e.target.closest('[data-open],[data-save]');
  if(!button) return;
  if(button.hasAttribute('data-open')) return openIdea(Number(button.dataset.open));
  const id=Number(button.dataset.save);
  if(saved.has(id)) saved.delete(id);
  else saved.add(id);
  try {localStorage.setItem('jgs.saved',JSON.stringify([...saved]))} catch {}
  updateSaved();
});
updateSaved();

if($('#search')){
  const search=$('#search');
  const cards=$('.cards');
  const filters=document.querySelectorAll('.filters button');
  let category='All';
  function render(){
    const query=search.value.trim().toLowerCase();
    const matches=ideas.filter(item=>
      (category==='All'||category===item.category||(category==='Free'&&!item.cost)) &&
      [item.title,item.category,item.plan,price(item)].join(' ').toLowerCase().includes(query)
    );
    const shown=matches.slice(0,query||category!=='All'?ideas.length:Number(cards.dataset.limit));
    $('#results').textContent=shown.length+' of '+matches.length+' ideas';
    cards.innerHTML=shown.map(({id,title,category,time})=>`
      <div class="card"><button data-open="${id}"><img src="./_assets/print${id}.svg" alt="">
      <small>${category}</small><strong>${title} ↗</strong>${time} min · ${price(ideas[id])}</button>
      <button data-save="${id}" aria-label="Save ${title}">${heart}</button></div>`).join('') ||
      '<div class="empty">No ideas found. <button id="reset">Clear filters</button></div>';
    if($('#reset')) $('#reset').onclick=()=>{search.value='';filters[0].click();search.focus()};
    updateSaved();
  }
  filters.forEach(button=>button.onclick=()=>{
    filters.forEach(b=>b.setAttribute('aria-pressed',b===button));
    category=button.textContent;
    render();
  });
  search.oninput=render;
  render();
  $('.searchLink').href='#search';
}
if($('#duo')){
  const tabs=[...document.querySelectorAll('[role=tab]')];
  const picks=[0,4,2];
  const descriptions=['A coffee cup and a vinyl record taking a stroll','A sunny day out with a basketball','A book and a pizza walking together'];
  function select(index){
    tabs.forEach((tab,i)=>{
      tab.setAttribute('aria-selected',i===index);
      tab.tabIndex=i===index?0:-1;
    });
    $('#duo').src='./_assets/duo'+index+'.svg';
    $('#duo').alt=descriptions[index];
    $('#pick').setAttribute('aria-labelledby',tabs[index].id);
    $('#suggestion').textContent=ideas[picks[index]].title+' ↗';
    $('#suggestion').dataset.open=picks[index];
  }
  tabs.forEach((tab,i)=>{
    tab.onclick=()=>select(i);
    tab.onkeydown=e=>{
      const next={ArrowRight:(i+1)%3,ArrowLeft:(i+2)%3,Home:0,End:2}[e.key];
      if(next===undefined) return;
      e.preventDefault();
      select(next);
      tabs[next].focus();
    };
  });
  select(0);
  $('#random').onclick=()=>openIdea(Math.floor(Math.random()*ideas.length));
  const total=$('#total'), people=$('#people');
  function split(){
    $('#head').textContent=people.value;
    $('output').textContent=total.value && total.validity.valid?'$'+(total.valueAsNumber/people.value).toFixed(2):'—';
    total.setAttribute('aria-invalid',!total.value||!total.validity.valid);
  }
  total.oninput=people.oninput=split;
  split();
  document.querySelectorAll('details').forEach(item=>item.ontoggle=()=>{
    if(item.open) document.querySelectorAll('details[open]').forEach(other=>{if(item!==other)other.open=false});
  });
}

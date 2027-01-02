const stories = [
  [
    "0",
    "Viaggi",
    "Cinque Terre, un weekend tra i borghi e il mare",
    "A Manarola le case seguono la pendenza della roccia. Per capire come si tiene insieme il paese, conviene guardarlo due volte, dal molo e poi dai terrazzamenti.",
    "Sabato lascia la borsa in paese e scendi verso il porto. Segui la passeggiata che risale sul versante opposto e fermati alla prima curva. Nel pomeriggio torna verso la chiesa di San Lorenzo, dove il rumore dell’acqua sotto la strada prende il posto delle voci.",
    "Domenica prendi il treno per Corniglia. Dalla stazione valuta la scalinata o la navetta e attraversa il centro fino alla terrazza di Santa Maria. Prima di scegliere un sentiero controlla le aperture del parco. Con la pioggia tieni il treno come piano principale."
  ],
  [
    "1",
    "Casa",
    "Come portare più luce in soggiorno",
    "Una mattina libera e una pianta della stanza bastano per capire dove finisce la luce della finestra.",
    "Segna sul foglio il limite dell’ombra alle nove, a mezzogiorno e alle quattro. Sposta la poltrona da lettura nella zona che resta chiara più a lungo e lascia libero il primo metro davanti al vetro.",
    "Prova a coprire il tavolo scuro con un telo écru. Se la parete si illumina, un piano chiaro o un tappeto in lana naturale possono dare lo stesso risultato. Controlla i riflessi dal divano prima di scegliere."
  ],
  [
    "2",
    "Cucina",
    "Pasta al pesto, il segreto è tutto a freddo",
    "Per due persone prepara 180 g di farfalle, una manciata di basilico, 20 g di pinoli, 30 g di parmigiano e olio extravergine.",
    "Lava e asciuga bene le foglie. Pesta i pinoli con un pizzico di sale e mezzo spicchio d’aglio. Aggiungi il basilico poco alla volta, poi il formaggio e tre cucchiai d’olio.",
    "Cuoci la pasta e tieni da parte una tazzina d’acqua di cottura. Fuori dal fuoco allunga il pesto un cucchiaio alla volta e condisci in una ciotola. Completa con pomodorini tagliati e una macinata di pepe."
  ],
  [
    "3",
    "Viaggi",
    "Dolomiti, il primo silenzio del lago di Braies",
    "Quando la luce raggiunge la rimessa delle barche, la superficie del lago cambia colore in pochi minuti.",
    "Arriva dalla Val Pusteria dopo aver verificato gli orari dei collegamenti e le regole stagionali di accesso. Parti dalla riva della rimessa e cerca un punto in cui gli abeti incorniciano l’acqua.",
    "Per una fotografia più calma lascia fuori il cielo e inquadra solo la linea dei riflessi. Se il vento li spezza, aspetta cinque minuti nello stesso punto. Porta una colazione da consumare sulle panche e riporta via tutto."
  ],
  [
    "4",
    "Vivere",
    "Il rito del caffè del sabato, senza fretta",
    "Un appuntamento ricorrente risolve una piccola fatica tra amici, trovare ogni settimana una data che vada bene a tutti.",
    "Scegli un bar vicino al mercato con un tavolo lungo e fissa una finestra di un’ora. Chi arriva prima prende il giornale, chi arriva dopo si siede anche solo per dieci minuti.",
    "Dopo un mese provate a spostare il tavolo a casa. Una moka grande, una caraffa d’acqua e pane da tostare bastano a tenere il mattino leggero anche per chi ospita."
  ],
  [
    "8",
    "Benessere",
    "Una mattina sull’acqua, al ritmo dei remi",
    "Il primo giro in barca comincia al pontile. Prima di partire prenditi il tempo per regolare il sedile e capire come rientrare.",
    "Chiedi al noleggio quali zone sono aperte, verifica il meteo e indossa il giubbotto. Scegli un breve tratto vicino alla riva con un punto di ritorno ben visibile.",
    "Lascia qualche secondo tra una remata e la successiva. Osserva la scia e ascolta il suono delle pale che si staccano dall’acqua. Al rientro annota quale tratto avresti voluto percorrere più lentamente."
  ],
  [
    "9",
    "Cucina",
    "Verdure di stagione, tre basi per la settimana",
    "Una teglia di radici, un barattolo di legumi e un condimento acido cambiano faccia a tre pranzi.",
    "Taglia carote e patate a cubetti e arrostiscile a 200 °C finché sono tenere. A parte emulsiona succo di limone, olio e senape. Scola e sciacqua i ceci.",
    "Servi la prima porzione tiepida con i ceci. Per il secondo pranzo schiaccia le verdure in una piadina e aggiungi rucola. Per il terzo frulla una porzione con brodo caldo e finisci con la salsa."
  ],
  [
    "costa",
    "Viaggi",
    "Le Cicladi a piedi, oltre le terrazze bianche",
    "Sulle isole greche la distanza sulla carta dice poco. Scale, vento e assenza di ombra cambiano il passo.",
    "Disegna un anello breve dal centro del paese alla prima chiesa sul crinale. Parti presto con acqua e scarpe comode e segna una fontana o un bar per il ritorno.",
    "Nel pomeriggio torna nella stessa via quando i muri bianchi riflettono il colore del mare. Porta una sola focale e cerca una sequenza di tre porte, ciascuna con una diversa profondità di blu."
  ],
  [
    "7",
    "Casa",
    "Uno spazio per lavorare che scompare la sera",
    "La scrivania in soggiorno ha bisogno di un gesto di chiusura, soprattutto quando resta in vista durante la cena.",
    "Misura il portatile e scegli un vassoio che contenga anche il taccuino. Fissa il cavo al bordo posteriore del piano con una clip e lascia la presa a portata di mano.",
    "A fine giornata scrivi il primo compito di domani e riponi il vassoio sullo scaffale. Ruota la lampada verso la parete. In pochi secondi il tavolo torna disponibile."
  ],
  [
    "10",
    "Benessere",
    "Camminare senza contare i passi",
    "Una strada conosciuta può diventare una passeggiata nuova quando cambi il dettaglio a cui presti attenzione.",
    "Scegli un tragitto di venti minuti lontano dal traffico. All’andata cerca il suono più distante che riesci a distinguere. Al ritorno concentrati su quello più vicino.",
    "Arrivato a casa annota tre cose che hai sentito. Ripeti il percorso a un’ora diversa e confronta gli appunti. In campagna il vento spesso cambia la mappa sonora più della distanza."
  ],
  [
    "6",
    "Vivere",
    "Fotografia urbana, imparare a guardare in alto",
    "Gli angoli di vetro e le facciate ripetute sono un buon esercizio di composizione anche con il telefono.",
    "Fermati in una piazza pedonale e attiva la griglia. Porta lo spigolo di un edificio lungo la diagonale e lascia che il cielo occupi metà dell’inquadratura.",
    "Scatta una seconda immagine spostandoti di tre passi. Confronta la distanza tra i tetti ai bordi del fotogramma. Conserva quella in cui il cielo disegna la forma più leggibile."
  ],
  [
    "5",
    "Viaggi",
    "Come disegnare un itinerario in auto con poche tappe",
    "Un viaggio su strada funziona meglio quando resta spazio per una deviazione scelta sul momento.",
    "Segna il punto di partenza e il pernottamento. Tra i due scegli una sola sosta irrinunciabile e calcola il tempo di guida includendo le pause e l’eventuale strada di ritorno.",
    "Scarica la cartina prima di partire e individua i distributori lungo il percorso. Lascia libero il pomeriggio per un punto panoramico o una strada secondaria, verificando prima le condizioni locali."
  ]
];
const $ = s => document.querySelector(s);
const all = s => [...document.querySelectorAll(s)];
const path = i => 'explore.html#storia-' + i;
const normalize = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'');
const matches = (i,q) => normalize(stories[i].slice(1).join(' ')).includes(normalize(q.trim()));
const saved = new Set();
try {
  const values = JSON.parse(localStorage.getItem('airivo.saved') || '[]');
  values.filter(i => Number.isInteger(i) && stories[i]).forEach(i => saved.add(i));
} catch {}
const count = () => $('#count').textContent = saved.size;
count();

const menu = $('#menu'), links = $('#links'), search = $('#search'), form = $('nav form');
function panels(mode) {
  links.classList.toggle('open',mode==='menu');
  menu.setAttribute('aria-expanded',mode==='menu');
  search.setAttribute('aria-expanded',mode==='search');
  form.hidden = mode!=='search';
}
panels();
menu.onclick = () => panels(links.classList.contains('open') ? null : 'menu');
const query = $('nav input');
function results(){
  const hits = stories.map((s,i)=>matches(i,query.value)?'<a href="'+path(i)+'">'+s[1]+' · '+s[2]+'</a>':'').join('');
  $('#hits').innerHTML = hits || 'Nessuna storia trovata. Prova con “casa” o “lago”.';
}
search.onclick = () => {
  panels(form.hidden?'search':null);
  if (!form.hidden) {results();query.focus();}
};
query.oninput = results;
form.onsubmit = e => {e.preventDefault();$('#hits a')?.click();};
document.addEventListener('keydown',e=>{
  if(e.key==='Escape'){
    if(!form.hidden) search.focus();
    if(links.classList.contains('open')) menu.focus();
    panels();
  }
});
document.addEventListener('click',e=>{
  if(!e.target.closest('nav') || e.target.closest('nav a')) panels();
});
function active(){
  const page = location.pathname.split('/').pop() || 'index.html';
  const category = $('#links a[href="explore.html'+ (location.hash.match(/^#[a-z]+$/)?.[0] || '#none') +'"]');
  all('#links a').forEach(a=>{
    const current = category ? a===category : (a.getAttribute('href')==='./'?'index.html':a.getAttribute('href'))===page;
    if(current) a.setAttribute('aria-current','page');
    else a.removeAttribute('aria-current');
  });
}
active();
if($('.hero')){
  const thumbs=all('[data-slide]');
  let index=0, news=3;
  function show(n){
    index=(n+thumbs.length)%thumbs.length;
    const i=Number(thumbs[index].dataset.slide);
    const [image,category,title]=stories[i];
    thumbs.forEach((b,j)=>b.setAttribute('aria-pressed',j===index));
    $('.stage a').href=path(i);
    $('.stage .photo').style.backgroundImage='url(./_assets/'+image+'.jpg)';
    $('.stage small').textContent=category;
    $('.stage h2').textContent=title;
    $('.stage a div span').lastChild.textContent=' '+['2 gennaio 2027','1 gennaio 2027','31 dicembre 2026','30 dicembre 2026','29 dicembre 2026'][Math.floor(i/2)];
  }
  thumbs.forEach((b,j)=>b.onclick=()=>show(j));
  $('#back').onclick=()=>show(index-1);
  $('#forward').onclick=()=>show(index+1);
  function ticker(step){
    news=(news+step+stories.length)%stories.length;
    $('#news').href=path(news);
    $('#news').textContent=stories[news][2];
  }
  $('#prev').onclick=()=>ticker(-1);
  $('#next').onclick=()=>ticker(1);
  const tabs=all('[role=tab]');
  const plans=[
    ['Due giorni alle Cinque Terre',$('#panel p').textContent,0],
    ['Il giro della luce','Disegna la stanza e segui le ombre dalla colazione al pomeriggio. Poi prova una nuova posizione per la poltrona.',1],
    ['Un pesto fatto a mano','Metti sul tavolo basilico, pinoli e un mortaio. Prepara la salsa mentre l’acqua per le farfalle arriva a bollore.',2]
  ];
  tabs.forEach((b,i)=>{
    b.tabIndex=i?-1:0;
    b.onclick=()=>{
      tabs.forEach(t=>{t.setAttribute('aria-selected',t===b);t.tabIndex=t===b?0:-1;});
      $('#panel').setAttribute('aria-labelledby',b.id);
      $('#panel img').src='./_assets/guide'+i+'.svg';
      $('#panel h3').textContent=plans[i][0];
      $('#panel p').textContent=plans[i][1];
      $('#panel a').href=path(plans[i][2]);
    };
    b.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight'].includes(e.key))return;
      e.preventDefault();
      const next=tabs[(i+(e.key==='ArrowRight'?1:2))%3];
      next.focus();next.click();
    };
  });
  const inputs=all('#budget input');
  const euro=n=>n.toLocaleString('it-IT',{style:'currency',currency:'EUR'});
  function calculate(){
    const out=$('output');
    if(inputs.some(el=>!el.value || !el.validity.valid)){
      out.textContent='Controlla i valori. Inserisci da 1 a 30 persone e notti.';return;
    }
    const [people,nights,room,food,travel]=inputs.map(el=>el.valueAsNumber);
    const amount=nights*room+people*((nights+1)*food+travel);
    out.textContent=euro(amount)+' in totale · '+euro(amount/people)+' a testa';
  }
  $('#budget').oninput=calculate;
  calculate();
}
if($('#archive')){
  const archive=$('#archive'), story=$('#story'), filter=$('#filter');
  function filterCards(){
    let total=0;
    const category=location.hash.slice(1);
    all('.grid a').forEach((a,i)=>{
      const valid=!category || (category==='salvati'?saved.has(i):stories[i][1].toLowerCase()===category);
      a.hidden=!(valid && matches(i,filter.value));
      if(!a.hidden) total++;
    });
    $('#total').textContent=total?total===1?'1 storia':total+' storie':category==='salvati'&&!saved.size?'Apri una storia e premi “Salva storia” per ritrovarla qui.':'Nessun risultato. Prova un’altra ricerca.';
    all('.filters a').forEach(a=>{
      if(a.hash===location.hash)a.setAttribute('aria-current','true');
      else a.removeAttribute('aria-current');
    });
  }
  filter.oninput=filterCards;
  function route(){
    active();
    const i=Number(location.hash.match(/^#storia-(\d+)$/)?.[1]);
    archive.hidden=!!stories[i];
    story.hidden=!archive.hidden;
    if(!story.hidden){
      const [image,cat,title,...copy]=stories[i];
      document.title=title+' | Airivo';
      story.innerHTML='<a href="explore.html">← Tutte le storie</a> · '+cat+'<h1>'+title+'</h1><button></button><span class="photo" style="background-image:url(./_assets/'+image+'.jpg)"></span>'+copy.map(p=>'<p>'+p+'</p>').join('')+'<a href="'+path((i+1)%stories.length)+'">Continua a leggere → '+stories[(i+1)%stories.length][2]+'</a>';
      const save=$('#story button');
      function label(){
        save.textContent=saved.has(i)?'Rimuovi dai salvati':'Salva storia';
        save.setAttribute('aria-pressed',saved.has(i));count();
      }
      label();
      save.onclick=()=>{
        if(saved.has(i))saved.delete(i);else saved.add(i);
        try{localStorage.setItem('airivo.saved',JSON.stringify([...saved]));}
        catch{save.textContent='Memoria non disponibile';saved.has(i)?saved.delete(i):saved.add(i);return;}
        label();
      };
    }else{
      document.title='Esplora le storie | Airivo';
      filter.value='';filterCards();
    }
    window.scrollTo(0,0);
  }
  window.addEventListener('hashchange',route);
  route();
}

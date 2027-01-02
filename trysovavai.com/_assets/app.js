'use strict';
const $ = s => document.querySelector(s);
const menu = $('#menu');
function closeMenu() { menu.setAttribute('aria-expanded','false'); }
menu.onclick = () => menu.setAttribute('aria-expanded',menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click',e => { if (!menu.contains(e.target)) closeMenu(); });
document.addEventListener('keydown',e => { if (e.key === 'Escape') closeMenu(); });

const countPages = $('#pages');
if (countPages) {
  countPages.oninput = () => {
    $('output[for=pages]').textContent = countPages.value && countPages.validity.valid
      ? '400 字詰めで ' + Math.ceil(countPages.valueAsNumber / 400).toLocaleString('ja-JP') + ' 枚'
      : '0 ～ 99,999,999 の整数を入力してください。';
  };
  countPages.oninput();
}

const format = n => n.toLocaleString('ja-JP',{maximumFractionDigits:8});
const dateString = ms => new Date(ms).toISOString().slice(0,10);
const today = Date.now()+32400000;
const textField = ['文章','textarea',''];
const tools = {
  count: [[textField], s => '文字数　'+[...s].length+'\n空白を除く　'+[...s.replace(/\s/g,'')].length+'\n行数　'+(s?s.split('\n').length:0)],
  date: [[['開始日','date',dateString(today)],['終了日','date',dateString(today+604800000)]],(a,b)=>{
    const days = Math.abs(Date.parse(b)-Date.parse(a))/86400000;
    return '日付の差　'+days+' 日\n両端を含む日数　'+(days+1)+' 日';
  }],
  percent: [[['元の値','number',2500],['割合（%）','number',20]],(a,b)=>{
    const x = a*b/100;
    if (![x,+a+x,a-x].every(Number.isFinite)) throw Error();
    return '割合にあたる値　'+format(x)+'\n増加後　'+format(+a+x)+'\n減少後　'+format(a-x);
  }],
  ratio: [[['元の幅（px）','number',1920],['元の高さ（px）','number',1080],['変更後の幅（px）','number',800]],(w,h,n)=>{
    const height = Math.round(n*h/w);
    if (![w,h,n,height].every(x=>Number.isSafeInteger(+x)&&x>0)) return '1 px 以上の整数になるように指定してください。';
    return '変更後の高さ　'+height+' px（四捨五入）';
  }],
  radix: [[['10 進数（整数）','text','255']], s=>{
    if (!/^[+-]?\d{1,1000}$/.test(s.trim())) return '1,000 桁以内の整数を入力してください。';
    return [2,8,16].map(n=>n+' 進数　'+BigInt(s.trim()).toString(n).toUpperCase()).join('\n');
  }],
  unix: [[['Unix 時刻（秒）','number',Math.floor(Date.now()/1000)]],s=>{
    if (!Number.isInteger(+s)) return '秒単位の整数を入力してください。';
    const stamp = offset => new Date(s*1000+offset).toISOString().replace('T',' ').split('.')[0];
    return '日本標準時　'+stamp(32400000)+'\n協定世界時　'+stamp(0);
  }],
  lines: [[textField],s=>[...new Set(s.split('\n'))].join('\n')],
  width: [[['変換先',['半角','全角']],textField],(mode,s)=>mode==='全角'
    ? s.replace(/[!-~]/g,c=>String.fromCharCode(c.charCodeAt(0)+65248)).replace(/ /g,'　')
    : s.replace(/[！-～]/g,c=>String.fromCharCode(c.charCodeAt(0)-65248)).replace(/　/g,' ')],
  url: [[['操作',['変換','復元']],textField],(mode,s)=>mode==='変換'?encodeURIComponent(s):decodeURIComponent(s)],
  base64: [[['操作',['変換','復元']],textField],(mode,s)=>{
    if (mode==='復元') return new TextDecoder('utf-8',{fatal:true,ignoreBOM:true}).decode(Uint8Array.from(atob(s),c=>c.charCodeAt(0)));
    let bytes='';
    for (const n of new TextEncoder().encode(s)) bytes+=String.fromCharCode(n);
    return btoa(bytes);
  }]
};

function openTool(panel,card) {
  const [fields,calculate] = tools[card.dataset.id];
  panel.hidden = false;
  panel.innerHTML = '<a href="#tools">← ツール一覧</a><h1></h1><p></p><div></div><output aria-label="結果"></output><button class="action">結果をコピー</button>';
  panel.querySelector('h1').textContent = card.querySelector('h2').textContent;
  panel.querySelector('p').textContent = card.querySelector('p').textContent;
  const inputs = fields.map(([caption,type,value])=>{
    const label = document.createElement('label');
    label.textContent = caption;
    const field = document.createElement(Array.isArray(type)?'select':type==='textarea'?type:'input');
    if (Array.isArray(type)) type.forEach(option=>field.add(new Option(option,option)));
    else {
      if (type!=='textarea') field.type=type;
      if (type==='number') field.step='any';
      field.value=value;
    }
    label.append(field);
    panel.querySelector('div').append(label);
    return field;
  });
  const result = panel.querySelector('output'), copy = panel.querySelector('button');
  function update() {
    copy.textContent='結果をコピー';
    copy.hidden=true;
    try {
      if (inputs.some(f=>!f.value && f.tagName!=='TEXTAREA')) throw Error();
      const answer=calculate(...inputs.map(f=>f.value));
      result.textContent=answer || '文章を入力してください。';
      copy.hidden=!answer;
    } catch {
      result.textContent='入力内容の形式や範囲を確認してください。';
    }
  }
  panel.oninput=update;
  copy.onclick=async()=>{
    try {
      await navigator.clipboard.writeText(result.textContent);
      copy.textContent='コピーしました';
    } catch {
      const range=document.createRange();
      range.selectNodeContents(result);
      window.getSelection().removeAllRanges();
      window.getSelection().addRange(range);
      copy.textContent='選択した結果を手動でコピーしてください';
    }
  };
  update();
  panel.scrollIntoView();
}

if ($('.directory')) {
  const cards=[...document.querySelectorAll('article')], filters=[...document.querySelectorAll('[data-cat]')];
  const search=$('input[type=search]'), panel=$('#workspace');
  let category='0', saved=new Set();
  try { saved=new Set(JSON.parse(localStorage.getItem('sovav-stars')||'[]')); } catch {}
  const normalize=s=>s.normalize('NFKC').toLowerCase().replace(/\s/g,'');
  function filter() {
    const favorites=location.hash==='#favorites';
    $('.fav').classList.toggle('active',favorites);
    filters.forEach(btn=>btn.setAttribute('aria-pressed',btn.dataset.cat===category));
    let total=0;
    for (const card of cards) {
      const selected=saved.has(card.dataset.id);
      card.querySelector('.star').setAttribute('aria-pressed',selected);
      card.hidden=(favorites&&!selected)||(category!=='0'&&category!==card.dataset.type)||
        !normalize(card.textContent+card.dataset.tags+filters[+card.dataset.type].textContent).includes(normalize(search.value));
      if (!card.hidden) total++;
    }
    $('.filters small').textContent=(favorites?'お気に入り ':'')+total+' 件';
    $('#empty').hidden=total>0;
    $('#empty p').textContent=favorites?'該当するお気に入りがありません。星印で登録できます。':'該当するツールがありません。検索語を変えてみてください。';
  }
  cards.forEach(card=>card.querySelector('.star').onclick=()=>{
    const id=card.dataset.id;
    if (saved.has(id)) saved.delete(id); else saved.add(id);
    try { localStorage.setItem('sovav-stars',JSON.stringify([...saved])); } catch {}
    filter();
  });
  filters.forEach(btn=>btn.onclick=()=>{ category=btn.dataset.cat; filter(); });
  search.oninput=filter;
  $('#empty button').onclick=()=>{
    history.replaceState(null,'',location.pathname);
    category='0'; search.value=''; filter();
  };
  function route() {
    const card=cards.find(c=>'#'+c.dataset.id===location.hash);
    if (panel) {
      panel.hidden=!card;
      $('.intro h1').hidden=!!card;
      if (card) openTool(panel,card);
    }
    category='0'; search.value=''; filter();
    if (['#tools','#favorites'].includes(location.hash)) $('#tools').scrollIntoView();
  }
  window.addEventListener('hashchange',route);
  route();
}

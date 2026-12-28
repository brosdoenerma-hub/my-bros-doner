const params = new URLSearchParams(location.search);
const board = document.querySelector('#board');
const money = value => value.toLocaleString('de-DE',{minimumFractionDigits:2,maximumFractionDigits:2})+' €';
const escapeText = text => String(text).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const available = products.filter(p=>p.active!==false && !['offer','menu'].includes(p.category));
const item = id=>available.find(p=>p.id===id);
const image = p=>p.image ? '<img src="assets/products/'+escapeText(p.image)+'" alt="'+escapeText(p.name)+'">' : '';
const price = p=>money(p.price+(p.deposit||0));
const list = p=>p.sizes?.length ? p.sizes.map(([size,value])=>'<div class="line">'+escapeText(size)+'<b>'+money(value)+'</b></div>').join('') : '<div class="line">'+(p.deposit?'inkl. '+money(p.deposit)+' Pfand':'')+'<b>'+price(p)+'</b></div>';
const card = (id,title,detail='')=>{
 const p=item(id);
 return p?'<article>'+image(p)+'<div class="copy"><h2>'+title+'</h2>'+list(p)+'<p>'+detail+'</p></div></article>':'';
};
const group = (category,heading,ids)=>'<article class="prices"><h2>'+heading+'</h2>'+ids.map(item).filter(p=>p&&p.category===category).map(p=>'<div class="line">'+escapeText(p.name)+(p.deposit?' · inkl. Pfand':'')+'<b>'+price(p)+'</b></div>').join('')+'</article>';
const hero = (id,title,wrap)=>{
 const p=item(id),d=item(wrap);
 if(!p)return '';
 const difference=d?d.price-p.price:0;
 const alternative=d?'<p>Auch als Dürüm <b>+'+money(difference)+'</b></p>':'';
 return '<article class="feature">'+image(p)+'<div class="star"><strong>'+price(p)+'</strong></div><div class="copy"><h2>'+title+'</h2>'+alternative+'</div></article>';
};
const slides = [
 '<img src="assets/order-qr-tv.svg" alt="QR-Code zur Bestellung"><h2>mybros-doner.de</h2><p>Scannen und bestellen</p>',
 '<div class="shine"><img class="brand-slide" src="assets/logo-premium-clean.png" alt="my BRO’S"></div><h2>Maybachstraße 18</h2><p>Mannheim</p>'
];
const notices = typeof shopNotice==='undefined'?[]:[shopNotice,...(shopNotice.additional||[])];
for(const n of [...notices,...(window.BROS_TV_NOTICES?.slides||[])]){
 if(!n.enabled||!n.title||n.id==='tortilla-launch'||n.id==='lahmacun'||n.type==='logo')continue;
 const photo=n.image&&n.image.startsWith('assets/')?'<img class="notice-photo" src="'+escapeText(n.image)+'" alt="">':'';
 slides.push(photo+'<h2>'+escapeText(n.title)+'</h2><p>'+escapeText(n.message||'')+'</p>');
}
slides.push('<div class="finale"><span>Qualität</span> ist kein Zufall</div>');
const photoStrip=ids=>'<div class="food-photos">'+ids.map(item).filter(p=>p?.image).map(image).join('')+'</div>';
const pair=(title,ids)=>'<article class="prices"><h2>'+title+'</h2>'+ids.map(item).filter(Boolean).map(p=>'<div class="line">'+escapeText(p.name.replace('Rinderdrehspieß','Steak'))+'<b>'+price(p)+'</b></div>').join('')+photoStrip(ids)+'</article>';
const food=()=>pair('Bowls · Pommes & Salat',['bowl-chicken','bowl-steak'])+pair('Boxen · mit Pommes',['box-chicken','box-steak'])+pair('Dürüm',['dueruem-chicken','dueruem-steak'])+'<article class="prices snacks"><h2>Snacks</h2>'+['pommes','suesskartoffeln'].map(item).filter(Boolean).map(p=>'<div class="line">'+escapeText(p.name)+'<b>'+price(p)+'</b></div>').join('')+(item('nuggets')?'<div class="line">Nuggets · 6 / 9 / 12 Stück</div><div class="line nugget-prices">'+item('nuggets').sizes.map(s=>'<b>'+money(s[1])+'</b>').join('')+'</div>':'')+photoStrip(['nuggets','pommes','suesskartoffeln'])+'</article>';
const drinks=()=>group('drink','Getränke',['softdrink','softdrink-1l','wasser','ayran','redbull','artikel-b303302c','fruchtsaft','kaffee'])+group('extra','Extras',['extra-meat','extra-cheese','extra-pepper','extra-jalapeno','extra-sauce','extra-ketchup','extra-mayo','extra-mustard']);
const panels=[
 ['Tortilla Döner & Bestellung',()=>card('tortilla-doener','Tortilla Döner','Mit Avocado-Soße')+'<article class="qr">'+slides[0]+'</article>'],
 ['Bowls, Boxen, Dürüm & Snacks',food],
 ['Getränke & Extras',drinks],
 ['Döner im knusprigen Brot',()=>hero('chicken','Hackfleisch Döner','dueruem-chicken')+hero('steak','Steak Döner','dueruem-steak')]
];
const mapped=[0,1,1,2,2,3];
let timer;
function showBoard(index){
 clearInterval(timer);
 const [title,render]=panels[mapped[index]];
 board.innerHTML='<div class="mast"><h1>'+title+'</h1><img src="assets/logo-premium-clean.png" alt="my BRO’S"></div><div class="cards panel-'+mapped[index]+'">'+render()+'</div><div class="base"><span>Maybachstraße 18 · Mannheim</span><span>Alle Preise inkl. MwSt. · Abbildungen ähnlich</span><span>Allergene auf Anfrage</span></div>';
 if(index===0){
  let current=0;
  timer=setInterval(()=>{document.querySelector('.qr').innerHTML=slides[++current%slides.length];},10000);
 }
 document.querySelectorAll('[data-board]').forEach(b=>b.classList.toggle('active',Number(b.dataset.board)===index));
 history.replaceState(null,'','#'+(index+1));
}
function resize(){board.style.transform='scale('+document.querySelector('#stage').clientWidth/1920+')'}
window.addEventListener('resize',resize);
document.querySelectorAll('[data-board]').forEach(b=>b.onclick=()=>showBoard(Number(b.dataset.board)));
const initial=Math.min(5,Math.max(0,(Number(location.hash.slice(1))||1)-1));
const player=params.get('playlist');
const target=params.get('loop')==='order'||player==='tv-order'?0:params.get('loop')==='sunday'||player==='tv-deals'?3:params.get('tv')==='2'?1:initial;
if(params.has('export')||params.has('loop')||params.has('tv')||player)document.body.classList.add('export');
showBoard(target);
resize();

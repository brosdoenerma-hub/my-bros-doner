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
const panels=[
 ['Tortilla Döner & Bestellung',()=>card('tortilla-doener','Tortilla Döner','Mit Avocado-Soße')+'<article class="qr"><img src="assets/order-qr-tv.svg" alt="QR-Code zur Bestellung"><h2>mybros-doner.de</h2><p>Scannen und bestellen</p></article>'],
 ['Bowls & Boxen',()=>card('bowl-chicken','Hackfleisch-Bowl','Pommes & Salat')+card('bowl-steak','Steak-Bowl','Pommes & Salat')+card('box-chicken','Hackfleisch-Box','Mit Pommes')+card('box-steak','Steak-Box','Mit Pommes')],
 ['Dürüm & Snacks',()=>card('dueruem-chicken','Hackfleisch-Dürüm')+card('dueruem-steak','Steak-Dürüm')+card('nuggets','Nuggets')+card('pommes','Pommes')+card('suesskartoffeln','Süßkartoffeln')],
 ['Getränke',()=>group('drink','Erfrischungen',['softdrink','softdrink-1l','wasser','salgam','ayran'])+group('drink','Weitere Getränke',['redbull','artikel-b303302c','fruchtsaft','kaffee'])],
 ['Extras',()=>group('extra','Zum Döner',['extra-meat','extra-cheese','extra-pepper','extra-jalapeno'])+group('extra','Soßen & Dips',['extra-sauce','extra-ketchup','extra-mayo','extra-mustard'])],
 ['Döner im knusprigen Brot',()=>hero('chicken','Hackfleisch Döner','dueruem-chicken')+hero('steak','Steak Döner','dueruem-steak')]
];
function showBoard(index){
 const [title,render]=panels[index];
 board.innerHTML='<div class="mast"><h1>'+title+'</h1><img src="assets/logo-premium-clean.png" alt="my BRO’S"></div><div class="cards panel-'+index+'">'+render()+'</div><div class="base"><span>Maybachstraße 18 · Mannheim</span><span>Alle Preise inkl. MwSt. · Abbildungen ähnlich</span><span>Allergene auf Anfrage</span></div>';
 document.querySelectorAll('[data-board]').forEach(b=>b.classList.toggle('active',Number(b.dataset.board)===index));
 history.replaceState(null,'','#'+(index+1));
}
function resize(){board.style.transform='scale('+document.querySelector('#stage').clientWidth/1920+')'}
window.addEventListener('resize',resize);
document.querySelectorAll('[data-board]').forEach(b=>b.onclick=()=>showBoard(Number(b.dataset.board)));
const initial=Math.min(5,Math.max(0,(Number(location.hash.slice(1))||1)-1));
const sequence=params.get('loop')==='order'?[0,2]:params.get('loop')==='sunday'?[3]:params.get('tv')==='2'?[1]:null;
if(sequence||params.has('export')||params.has('playlist'))document.body.classList.add('export');
let position=0;
showBoard(sequence?sequence[0]:initial);
resize();
if(sequence?.length>1)setInterval(()=>showBoard(sequence[++position%sequence.length]),10000);

(()=>{
 'use strict';
 const region=document.createElement('section');region.className='tortilla-launch';region.id='neu-bei-uns';region.dataset.noTranslate='';region.setAttribute('aria-labelledby','tortillaLaunchTitle');document.querySelector('.menu')?.before(region);
 const words={de:['Neu bei uns','Mexiko trifft Türkei!','Sei einer der Ersten, der ihn genießen kann.','Avocado-Soße innen inklusive · Extra Dip-Schälchen +2 €','Jetzt Tortilla konfigurieren'],tr:['Yeni ürünümüz','Meksika Türkiye ile buluşuyor!','Bu lezzeti ilk deneyenlerden biri ol.','İçindeki avokado sos dahil · Ekstra sos kabı +2 €','Tortillanı hazırla'],en:['New on our menu','Mexico meets Türkiye!','Be one of the first to enjoy it.','Avocado sauce inside included · Extra dip cup +€2','Build your tortilla'],fr:['Nouveau chez nous','Le Mexique rencontre la Turquie !','Soyez parmi les premiers à le déguster.','Sauce à l’avocat incluse · Pot de dip en plus +2 €','Composer ma tortilla']};
 const el=(tag,cls,text)=>{const n=document.createElement(tag);if(cls)n.className=cls;if(text)n.textContent=text;return n;};
 function draw(){const p=typeof products!=='undefined'&&products.find(p=>p.id==='tortilla-doener');region.replaceChildren();region.hidden=!p||p.active===false||p.disabled;if(region.hidden)return;
 const lang=document.documentElement.lang?.slice(0,2)||'de',w=words[lang]||words.de;
 const photo=el('div','tortilla-launch-photo'),img=el('img');img.src=productImageSource(p);img.alt=p.name+' · Avocado-Dip';img.width=1536;img.height=1024;img.loading='lazy';photo.append(img);
 const copy=el('div','tortilla-launch-copy'),heading=el('h2','',p.translations?.[lang]?.name||p.name);heading.id='tortillaLaunchTitle';copy.append(el('span','tortilla-launch-badge',w[0]),heading,el('h3','',w[1]),el('p','',w[2]),el('p','tortilla-launch-description',p.translations?.[lang]?.description||p.desc),el('p','tortilla-launch-detail',w[3]));
 const action=el('div','tortilla-launch-action'),price=el('strong','tortilla-launch-price',euro(itemBasePrice(p))),button=el('button','primary',w[4]);button.type='button';button.dataset.product=p.id;action.append(price,button);copy.append(action);region.append(photo,copy);}
 draw();window.addEventListener('bros:catalog-sync',draw);document.getElementById('languageSelect')?.addEventListener('change',()=>setTimeout(draw,0));
})();

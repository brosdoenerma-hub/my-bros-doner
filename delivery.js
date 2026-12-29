const zones = [
 [30,2,'Neckarstadt','Luzenberg'],
 [30,3,'Stadtmitte','Waldhof'],
 [40,4,'Schönau','Feudenheim','Käfertal'],
 [50,5,'Sandhofen','Vogelstang','Wallstadt','Neckarau'],
 [60,5,'Seckenheim','Rheinau']
];
const normalize = s=>s.toLowerCase().replaceAll('ß','ss').replace(/[ .-]/g,'').replace(/str$/,'strasse');
const addressFields=['customerAddress','customerPostcode','customerCity'].map(id=>document.getElementById(id));
const district=document.getElementById('district');
let accepted=null;
function deliveryQuote(value){
 const base={total:value,fee:0,extra:0,missing:0,eligible:mode!=='Lieferung',choices:[]};
 if(base.eligible)return base;
 const [street,zip,city]=addressFields.map(field=>field.value.trim());
 if(/^670/.test(zip)||/ludwigshafen/i.test(city))return {...base,info:'Wir liefern nicht nach Ludwigshafen. Bitte Abholung wählen.'};
 const match=street.match(/^(.+?)\s+\d+\s*[a-z]?$/i);
 if(!match||!city||zip.length<5)return {...base,info:'Bitte Straße, Hausnummer, PLZ und Ort eingeben.'};
 const invalid='Adresse außerhalb der Lieferzonen oder unbekannt. Bitte Adresse prüfen oder Abholung wählen.';
 if(!/^68[123]\d{2}$/.test(zip)||!/^mannheim(?:$|[ -])/i.test(city))return {...base,info:invalid};
 const keyStreet=normalize(match[1]);
 const choices=[...new Set(streets.filter(([name])=>normalize(name)===keyStreet).map(([,area])=>area==='Innenstadt'?'Stadtmitte':area))];
 if(/^[a-u]\s*\d+,?$/.test(match[1].toLowerCase())&&/^681(59|61)$/.test(zip))choices.push('Stadtmitte');
 const zone=choices.length===1?choices[0]:choices.find(area=>area===district.value);
 const rule=zones.find(row=>row.slice(2).includes(zone));
 if(!rule)return {...base,choices,info:choices.length>1&&!zone?'Bitte Stadtteil auswählen.':invalid};
 const [minimum,fee]=rule;
 const missing=Math.max(0,minimum*100-Math.round(value*100));
 const key=JSON.stringify([street,zip,city,zone,cart,value]);
 const extra=missing<=500&&accepted===key?missing/100:0;
 return {...base,choices,zone,minimum,fee,missing,key,extra,eligible:!missing||extra>0,total:Math.round((value+fee+extra)*100)/100};
}
function renderZone(a){
 if(accepted!==a.key)accepted=null;
 const options=['',...a.choices];
 if(JSON.stringify(options)!==JSON.stringify(Array.from(district.options,o=>o.value))){
  district.replaceChildren(...options.map(v=>new Option(v||'Stadtteil auswählen',v)));
 }
 district.hidden=a.choices.length<2;
 document.getElementById('zoneText').textContent=a.zone?a.zone+' · Mindestbestellwert '+euro(a.minimum)+' · Lieferung '+euro(a.fee)+' · Gesamt '+euro(a.total):a.info||'';
 document.getElementById('extraFee').textContent=a.extra?' · Aufschlag: '+euro(a.extra):'';
}
function deliveryLines(a){
 return a.zone?'\nLieferzone: '+a.zone+'\nLiefergebühr: '+euro(a.fee)+(a.extra?'\nAufschlag: '+euro(a.extra):''):'';
}
for(const field of [...addressFields,district])field.addEventListener('input',()=>{
 accepted=null;
 if(field!==district)district.value='';
 updateCart();
});

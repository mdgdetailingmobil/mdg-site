/* MDG coș + calendar */
(function(){
var CAL="<section id=\"disponibilitate\" style=\"max-width: 1120px; margin: 0 auto; padding: 48px 20px 24px; scroll-margin-top: 80px\">\n<h2 style=\"margin: 0 0 8px; font-family: 'Barlow Condensed', sans-serif; font-weight: 700; font-size: 44px; line-height: 1.05; text-transform: uppercase\">Disponibilitate</h2>\n<p style=\"margin: 0 0 20px; max-width: 640px; color: #4A5A73\">Verde înseamnă liber, roșu înseamnă ocupat. Apasă pe o zi ca să vezi orele libere și să te programezi.</p>\n<div class=\"cal\">\n<div class=\"cal-head\"><button type=\"button\" class=\"cal-nav\" id=\"cal-prev\" aria-label=\"Luna anterioară\">‹</button><strong id=\"cal-title\" aria-live=\"polite\"></strong><button type=\"button\" class=\"cal-nav\" id=\"cal-next\" aria-label=\"Luna următoare\">›</button></div>\n<div class=\"cal-grid\" id=\"cal-wd\"></div>\n<div class=\"cal-grid\" id=\"cal-grid\" style=\"margin-top:5px\"></div>\n<div class=\"cal-legend\"><span><i style=\"background:#2FA36B\"></i>Liber</span><span><i style=\"background:#E5484D\"></i>Ocupat</span><span><i style=\"background:#E4E8EE\"></i>Indisponibil</span><span><i class=\"past\"></i>Zile trecute</span></div>\n<div class=\"cal-detail\" id=\"cal-detail\" hidden></div>\n</div>\n</section>";
var MODAL="<div class=\"cart-ov\" id=\"cart-ov\" hidden>\n<div class=\"cart-panel\" role=\"dialog\" aria-modal=\"true\" aria-labelledby=\"cart-h\">\n<div class=\"cart-top\"><h2 id=\"cart-h\">Coșul tău</h2><button type=\"button\" class=\"cart-x\" id=\"cart-x\" aria-label=\"Închide coșul\">×</button></div>\n\n<div class=\"cart-sec\"><h3>1. Tipul mașinii</h3>\n<div class=\"chips\" id=\"c-car\"></div>\n<p class=\"cart-note\">Pentru sedanurile mari de lux (BMW Seria 7, Mercedes S Class, Audi A8) alege SUV.</p>\n<p class=\"cart-note\"><strong>Tipul mașinii se verifică la fața locului.</strong> Dacă nu corespunde, prețul se ajustează.</p></div>\n\n<div class=\"cart-sec\"><h3>2. Serviciul principal</h3><div id=\"c-main\"></div></div>\n\n<div class=\"cart-sec\"><h3>3. Servicii opționale</h3>\n<p class=\"cart-note cart-promo\">Alegi Detailing Interior Complet + unul sau mai multe dintre primele 3 servicii de mai jos și ai −10% la detailing și la aceste servicii.</p>\n<div id=\"c-opt\"></div></div>\n\n<div class=\"cart-sec\"><h3>4. Păr de animale <span style=\"font-weight:400\">(cantitativ)</span></h3><div id=\"c-pet\"></div>\n<p class=\"cart-note\">Suplimentul nu are reducere. Se confirmă după pozele trimise pe WhatsApp.</p></div>\n\n<div class=\"cart-sec\"><h3>5. Detalii programare</h3>\n<label class=\"fld\" id=\"f-name\">Prenume<input id=\"i-name\" autocomplete=\"given-name\" maxlength=\"40\"><span class=\"err\" hidden>Scrie prenumele.</span></label>\n<label class=\"fld\" id=\"f-model\">Marca și modelul mașinii<input id=\"i-model\" placeholder=\"ex. Skoda Kamiq\" maxlength=\"60\"><span class=\"err\" hidden>Scrie marca și modelul.</span></label>\n<label class=\"fld\" id=\"f-zone\">Zona<select id=\"i-zone\"><option value=\"Cluj-Napoca\">Cluj-Napoca</option><option value=\"Florești\">Florești (+25 lei deplasare)</option><option value=\"Apahida\">Apahida (+25 lei deplasare)</option><option value=\"Baciu\">Baciu (+25 lei deplasare)</option><option value=\"Feleacu\">Feleacu (+25 lei deplasare)</option></select></label>\n<div class=\"fld\" id=\"f-date\">Data<div class=\"cal-pick\"><span id=\"c-date\">Nicio zi aleasă</span><a href=\"#disponibilitate\" id=\"c-pickday\">Alege din calendar</a></div><span class=\"err\" hidden>Alege o zi din calendar.</span></div>\n<label class=\"fld\" id=\"f-time\">Ora de început<select id=\"i-time\"><option value=\"\">Alege întâi ziua</option></select><span class=\"err\" hidden>Alege ora.</span></label>\n<label class=\"fld\" id=\"f-park\">Unde e parcată mașina<select id=\"i-park\"><option value=\"\">Alege</option><option>Parcare subterană</option><option>Parcarea blocului</option><option>Curte</option><option>Parcarea de la birou</option><option>Parcare publică cu plată</option><option>Altundeva</option></select><span class=\"err\" hidden>Alege unde e parcată mașina.</span><small id=\"park-hint\" style=\"display:none;font-weight:400;color:#4A5A73;font-size:13px;margin-top:4px\">Taxa de parcare pentru mașina mea, pe durata serviciului, se adaugă la preț.</small><small id=\"park-hint4\" style=\"display:none;font-weight:400;color:#4A5A73;font-size:13px;margin-top:4px\">Te rog să-mi asiguri accesul în curte (poarta deschisă când ajung).</small><small id=\"park-hint3\" style=\"display:none;font-weight:400;color:#4A5A73;font-size:13px;margin-top:4px\">Dacă parcarea are barieră, ușă de garaj sau acces cu telecomandă / cartelă, te rog să-mi asiguri intrarea.</small><small id=\"park-hint2\" style=\"display:none;font-weight:400;color:#4A5A73;font-size:13px;margin-top:4px\">Dacă parcarea are barieră sau acces cu cartelă, te rog să-mi asiguri intrarea. Dacă este cu plată, taxa de parcare pentru mașina mea, pe durata serviciului, se adaugă la preț.</small></label>\n<label class=\"fld\">Observații (opțional)<textarea id=\"i-obs\" maxlength=\"400\" placeholder=\"ex. pată de cafea pe scaunul șoferului\"></textarea></label>\n</div>\n\n<div class=\"sum\" id=\"c-sum\"></div>\n<a class=\"send\" id=\"c-send\" role=\"button\" tabindex=\"0\" style=\"cursor:pointer\">Trimite rezervarea pe WhatsApp</a>\n<p class=\"send-err\" id=\"c-senderr\" hidden></p>\n<p class=\"cart-note\" style=\"margin-top:10px\">Prețul final se confirmă pe WhatsApp. Reducerea pentru client fidel (−15%) se aplică după verificare. Se aplică o singură reducere pe mașină.</p>\n</div>\n</div>";
var BTN="<button type=\"button\" class=\"cart-btn\" id=\"cart-btn\" aria-label=\"Deschide coșul\"><svg aria-hidden=\"true\" width=\"26\" height=\"26\" viewBox=\"0 0 24 24\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"2.2\" stroke-linecap=\"round\" stroke-linejoin=\"round\"><path d=\"M3 4h2.2l2.3 11.2a1.6 1.6 0 0 0 1.6 1.3h8.6a1.6 1.6 0 0 0 1.6-1.2L21 8H6.1\"></path><circle cx=\"9.5\" cy=\"20\" r=\"1.3\"></circle><circle cx=\"17.5\" cy=\"20\" r=\"1.3\"></circle></svg><span class=\"cart-badge\" id=\"cart-badge\" hidden>0</span></button>";
function frag(h){var t=document.createElement('template');t.innerHTML=h;return t.content;}
var brand=document.querySelector('header a[href="#sus"]');
if(brand){var sp=brand.querySelector(':scope > span');if(sp)sp.classList.add('brand-txt');var lg=brand.querySelector('svg');if(lg)lg.classList.add('brand-logo');brand.parentNode.insertBefore(frag(BTN),brand.nextSibling);}
var pr=document.getElementById('pregatire');if(pr)pr.parentNode.insertBefore(frag(CAL),pr);
var mi=document.querySelector('#menu a[href="#intretinere"]');
if(mi){var a=mi.cloneNode(false);a.setAttribute('href','#disponibilitate');a.textContent='Disponibilitate și programare';a.style.color='#1E7A46';a.style.fontWeight='700';mi.parentNode.insertBefore(a,mi.nextSibling);}
document.body.appendChild(frag(MODAL));
})();
(function(){
/* ===== DATE: vin din date-site.js (window.MDG); valorile de mai jos sunt doar rezervă ===== */
var C=window.MDG||{};
function g(k,d){return C[k]!=null?C[k]:d;}
var START=g('PRIMA_ZI_DE_LUCRU','2026-12-12');var END=g('ULTIMA_ZI_DE_LUCRU','');
var DAY_FROM=g('ORA_INCEPUT','09:00'), DAY_TO=g('ORA_SFARSIT','22:00');
var AZI_OCUPAT=g('AZI_OCUPAT_DE_LA','18:00');
var PAUZA=g('PAUZA_INTRE_PROGRAMARI_MIN',20), PAUZA_AFARA=g('PAUZA_AFARA_CLUJ_MIN',30);
var timeLost=false;
var ZN={duminica:0,luni:1,marti:2,miercuri:3,joi:4,vineri:5,sambata:6};
var WEEKLY={},FAC=g('FACULTATE',{marti:[['08:30','11:45']],miercuri:[['13:45','17:00']],vineri:[['08:30','13:30']]});
Object.keys(FAC).forEach(function(z){var n=ZN[String(z).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'')];if(n!=null)WEEKLY[n]=FAC[z];});
var FULL=g('OCUPAT_TOATA_ZIUA',[]);
var FREE=g('LIBER_TOATA_ZIUA',[]);
var BOOK=g('REZERVARI',{});
var OFF=g('INDISPONIBIL',[]);

/* ===== PREȚURI ===== */
var CARS=['Compactă / Sedan','Break / CUV','SUV','Mașină 7 locuri','Mașină 9 locuri'];
var DET=g('DETAILING_COMPLET',[350,380,400,450,550]), DETH=g('DETAILING_DURATA_MIN',[210,240,270,300,360]);
var INT=g('PACHET_INTRETINERE',[225,235,255,275,325]);var INTH=g('INTRETINERE_DURATA_MIN',[120,135,150,165,180]);
function five(v){return [v,v,v,v,v];}
var OPT_DEF=[
 {cod:'piele',nume:'Curățare scaune din piele',pret:[195,205,225,245,275],durata_min:[90,90,105,120,150],cu_reducere:true},
 {cod:'pachet',nume:'Pachet tratament hidrofob (parbriz + laterale + lunetă)',pret:[160,165,170,175,195],durata_min:[60,60,75,75,90],cu_reducere:true},
 {cod:'ceara',nume:'Ceară ceramică pentru caroserie',pret:[195,205,225,245,275],durata_min:[60,60,75,75,90],cu_reducere:true,nota:'doar pentru mașina spălată la exterior în ziua respectivă sau în ziua anterioară'},
 {cod:'centuri',nume:'Curățare centuri de siguranță',pret_pe_bucata:15,durata_min:[10,10]},
 {cod:'anvelope',nume:'Luciu pentru anvelope',pret:40,durata_min:[15,15],nota:'doar pentru mașina spălată la exterior'},
 {cod:'parbriz',nume:'Tratament hidrofob parbriz',pret:[95,95,100,105,120],durata_min:[30,30,35,35,40]},
 {cod:'laterale',nume:'Tratament hidrofob: geamuri laterale + lunetă',pret:[100,105,110,120,140],durata_min:[30,30,40,40,50]}
];
var OPT=g('SERVICII_OPTIONALE',OPT_DEF).map(function(x){var d=x.durata_min||[0,0];if(typeof d==='number')d=[d,d];var dc=null;if(d.length===5){dc=d;d=[Math.min.apply(null,d),Math.max.apply(null,d)];}
 var o={k:String(x.cod),n:x.nume,d:d};if(x.cu_reducere)o.disc=1;if(x.nota)o.note=x.nota;if(x.durata_max_9_locuri)o.d9=x.durata_max_9_locuri;if(dc)o.dc=dc;
 if(x.pret_pe_bucata!=null){o.unit=x.pret_pe_bucata;o.qty=1;o.d=[d[0],d[0]];}else o.p=(typeof x.pret==='number')?five(x.pret):x.pret;return o;});
function optP(k){for(var i=0;i<OPT.length;i++)if(OPT[i].k===k)return OPT[i];return null;}
var PA=g('PAR_ANIMALE',[25,50,75]);
var PET=[['nu','Nu',0,0],['putin','Păr puțin',PA[0],15],['mediu','Păr mediu',PA[1],30],['mult','Păr mult',PA[2],45]];
var ZONE_FEE=g('TAXA_DEPLASARE',25), ONLY_OPT_FEE=g('TAXA_DOAR_OPTIONALE',50);
[].forEach.call(document.querySelectorAll('#i-zone option'),function(o){if(o.value!=='Cluj-Napoca')o.textContent=o.value+' (+'+ZONE_FEE+' lei deplasare)';});
var WA=g('WHATSAPP','40748584521');

/* ===== prețurile din pagină, completate din date-site.js ===== */
(function(){var M={det:DET,int:INT,par:[0].concat(PA)};
var S={degresare:g('DEGRESARE_PARBRIZ',90),'taxa-opt':ONLY_OPT_FEE,deplasare:ZONE_FEE,portbagaj:g('SUPLIMENT_PORTBAGAJ',50)};
OPT.forEach(function(o){if(o.qty)S[o.k]=o.unit;else{M[o.k]=o.p;S[o.k]=o.p[0];}});
document.querySelectorAll('[data-mdg]').forEach(function(e){var k=e.getAttribute('data-mdg'),m=k.match(/^(.+)-(\d+)$/),v;
 if(m&&M[m[1]])v=M[m[1]][+m[2]];else if(S[k]!=null)v=S[k];if(v!=null)e.textContent=v;});})();
var MONTHS=['ianuarie','februarie','martie','aprilie','mai','iunie','iulie','august','septembrie','octombrie','noiembrie','decembrie'];
var WDN=['duminică','luni','marți','miercuri','joi','vineri','sâmbătă'];

/* ===== helpers ===== */
function $(id){return document.getElementById(id);}
function pad(n){return (n<10?'0':'')+n;}
function key(d){return d.getFullYear()+'-'+pad(d.getMonth()+1)+'-'+pad(d.getDate());}
function parse(k){var a=k.split('-');return new Date(+a[0],+a[1]-1,+a[2]);}
function mins(t){var a=t.split(':');return +a[0]*60+ +a[1];}
function hm(m){return pad(Math.floor(m/60))+':'+pad(m%60);}
function money(v){v=Math.round(v*100)/100;return (v%1?v.toFixed(2).replace('.',','):String(v));}
function longDate(k){var d=parse(k);return WDN[d.getDay()]+', '+d.getDate()+' '+MONTHS[d.getMonth()]+' '+d.getFullYear();}
function el(tag,cls,txt){var e=document.createElement(tag);if(cls)e.className=cls;if(txt!=null)e.textContent=txt;return e;}
var today=key(new Date());
var F0g=mins(DAY_FROM),F0=F0g,F1=mins(DAY_TO);

/* ===== disponibilitate ===== */
function inFull(k){for(var i=0;i<FULL.length;i++)if(k>=FULL[i][0]&&k<=FULL[i][1])return true;return false;}
function dayInfo(k,f0){var F0=f0||F0g;
 if(k<START||k<today)return {off:true,past:true};
 if(END&&k>END)return {off:true};
 if(OFF.indexOf(k)>=0)return {off:true};
 if(inFull(k))return {busy:[[F0,F1]],full:true,free:[]};
 var b=[];
 if(FREE.indexOf(k)<0){var w=WEEKLY[parse(k).getDay()]||[];w.forEach(function(x){b.push([mins(x[0]),mins(x[1])]);});}
 (BOOK[k]||[]).forEach(function(x){b.push([mins(x[0]),mins(x[1])]);});
 var c0=F0;if(k===today){var nw=new Date(),now=nw.getHours()*60+nw.getMinutes();if(now>=F1)return {off:true,past:true};if(now>=mins(AZI_OCUPAT))return {busy:[[F0,F1]],full:true,free:[]};c0=Math.max(F0,Math.ceil((now+60)/30)*30);}
 b.sort(function(a,c){return a[0]-c[0];});
 var free=[],cur=c0;
 b.forEach(function(x){var s=Math.max(x[0],c0),e=Math.min(x[1],F1);if(s>cur)free.push([cur,s]);if(e>cur)cur=e;});
 if(cur<F1)free.push([cur,F1]);
 return {busy:b,free:free,full:!free.length,start:c0};
}
function grad(info){
 if(info.full)return '#E5484D';
 var R='#E5484D',G='#2FA36B',st=[],tot=F1-F0;
 info.busy.forEach(function(x){var s=(Math.max(x[0],F0)-F0)/tot*100,e=(Math.min(x[1],F1)-F0)/tot*100;if(e>s)st.push([s,e]);});
 if(!st.length)return G;
 var parts=[],p=0;
 st.forEach(function(x){if(x[0]>p)parts.push(G+' '+p+'%',G+' '+x[0]+'%');parts.push(R+' '+Math.max(x[0],p)+'%',R+' '+x[1]+'%');p=Math.max(p,x[1]);});
 if(p<100)parts.push(G+' '+p+'%',G+' 100%');
 return 'linear-gradient(to right,'+parts.join(',')+')';
}

/* ===== stare coș ===== */
var S={fidel:false,two:false,c2:{car:null,main:'det',opt:{},cent:0,pet:'nu'},car:null,main:'det',opt:{},cent:0,pet:'nu',date:'',time:''};
try{var sv=JSON.parse(localStorage.getItem('mdg-cart')||'null');if(sv&&typeof sv==='object'){for(var x in S)if(sv[x]!==undefined)S[x]=sv[x];}}catch(e){}
if(S.date&&(dayInfo(S.date).off)){S.date='';S.time='';}
if(!S.c2||typeof S.c2!=='object')S.c2={car:null,main:'det',opt:{},cent:0,pet:'nu'};if(!S.c2.opt)S.c2.opt={};
function isLux(t){
 var n=(t||'').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g,'').replace(/[\s\-_.]/g,'');
 return /seria7|series7|7series|bmw7er|bmwi7|bmw7[3-6]\d/.test(n)||/sclass|clasas|sklasse|maybach|mercedess(350|400|450|500|560|580|600|63|65)/.test(n)||/audi[as]8/.test(n);
}
function luxNow(){return luxOf(S);}
function save(){try{localStorage.setItem('mdg-cart',JSON.stringify(S));}catch(e){}}

/* ===== calendar ===== */
var view=parse(START>today?START:today);view.setDate(1);
var minView=new Date(view), maxView=END?parse(END):new Date(view.getFullYear(),view.getMonth()+3,1);maxView.setDate(1);if(maxView<minView)maxView=new Date(minView);
var selDay=S.date||'';
function drawCal(){
 var grid=$('cal-grid');if(!grid)return;
 $('cal-title').textContent=MONTHS[view.getMonth()]+' '+view.getFullYear();
 $('cal-prev').disabled=view<=minView;$('cal-next').disabled=view>=maxView;
 grid.textContent='';
 var first=new Date(view),off=(first.getDay()+6)%7,n=new Date(view.getFullYear(),view.getMonth()+1,0).getDate();
 for(var i=0;i<off;i++)grid.appendChild(el('div'));
 for(var d=1;d<=n;d++){
  var k=key(new Date(view.getFullYear(),view.getMonth(),d)),info=dayInfo(k);
  var b=el('button','cal-day');b.type='button';b.dataset.k=k;
  b.appendChild(el('span',null,String(d)));
  if(info.off){b.classList.add('off');if(info.past)b.classList.add('past');b.disabled=true;b.setAttribute('aria-label',d+' '+MONTHS[view.getMonth()]+(info.past?': zi trecută':': indisponibil'));}
  else{b.style.background=grad(info);b.setAttribute('aria-label',d+' '+MONTHS[view.getMonth()]+': '+(info.full?'ocupat':(info.busy.length?'parțial liber':'liber')));}
  if(k===selDay)b.classList.add('sel');
  grid.appendChild(b);
 }
}
function drawDetail(){
 var box=$('cal-detail');if(!box)return;
 if(!selDay){box.hidden=true;return;}
 var info=dayInfo(selDay);box.hidden=false;box.textContent='';
 box.appendChild(el('strong',null,longDate(selDay)));
 var ul=el('ul');
 if(info.full)ul.appendChild(el('li','busy','● Ocupat toată ziua'));
 else{
  var rows=[];
  info.busy.forEach(function(x){rows.push([Math.max(x[0],0),'busy','● Ocupat '+hm(x[0])+'–'+hm(x[1])]);});
  info.free.forEach(function(x){rows.push([x[0],'free','● Liber '+hm(x[0])+'–'+hm(x[1])]);});
  rows.sort(function(a,c){return a[0]-c[0];}).forEach(function(r){ul.appendChild(el('li',r[1],r[2]));});
 }
 box.appendChild(ul);
 if(!info.full){var a=el('button','add-cart on','Programează-te în această zi');a.type='button';a.addEventListener('click',function(){pickDay(selDay);openCart();});box.appendChild(a);}
}
var viewM=null,miniOpen=false;
function buildMini(){
 var f=$('f-date');if(!f||$('mc-grid'))return;
 var old=$('c-pickday');if(old){var nb=el('button',null,'Alege din calendar');nb.type='button';nb.id='c-pickday';nb.style.cssText='background:none;border:0;padding:0;font:inherit;font-weight:700;color:#8A3500;text-decoration:underline;cursor:pointer';old.parentNode.replaceChild(nb,old);
  nb.addEventListener('click',function(){miniOpen=!miniOpen;renderCart();if(miniOpen){var g=$('mc-box');if(g&&g.scrollIntoView)g.scrollIntoView({block:'nearest'});}});}
 var box=el('div','cal');box.id='mc-box';box.style.cssText='padding:10px;max-width:none;margin-top:8px';
 var hd=el('div','cal-head');var pv=el('button','cal-nav','‹'),nx=el('button','cal-nav','›'),tt=el('strong');pv.type=nx.type='button';pv.id='mc-prev';nx.id='mc-next';tt.id='mc-title';tt.style.fontSize='22px';
 pv.setAttribute('aria-label','Luna anterioară');nx.setAttribute('aria-label','Luna următoare');
 hd.appendChild(pv);hd.appendChild(tt);hd.appendChild(nx);box.appendChild(hd);
 var wd=el('div','cal-grid');['L','Ma','Mi','J','V','S','D'].forEach(function(x){wd.appendChild(el('div','cal-wd',x));});box.appendChild(wd);
 var g=el('div','cal-grid');g.id='mc-grid';g.style.marginTop='5px';box.appendChild(g);
 var lg=el('div','cal-legend');lg.innerHTML='<span><i style="background:#2FA36B"></i>Liber</span><span><i style="background:#E5484D"></i>Ocupat</span><span><i style="background:#E4E8EE"></i>Indisponibil</span><span><i class="past"></i>Zile trecute</span>';box.appendChild(lg);
 var err=f.querySelector('.err');f.insertBefore(box,err);
 var inf=el('div');inf.id='mc-info';inf.style.cssText='margin-top:6px;font-size:15px;font-weight:400';f.insertBefore(inf,err);
 pv.addEventListener('click',function(){viewM=new Date(viewM.getFullYear(),viewM.getMonth()-1,1);drawMini();});
 nx.addEventListener('click',function(){viewM=new Date(viewM.getFullYear(),viewM.getMonth()+1,1);drawMini();});
 g.addEventListener('click',function(e){var b=e.target.closest('.cal-day');if(!b||b.disabled)return;selDay=b.dataset.k;miniOpen=false;pickDay(b.dataset.k);});
}
function drawMini(){
 var g=$('mc-grid');if(!g)return;
 $('mc-box').style.display=miniOpen?'':'none';var pb=$('c-pickday');if(pb)pb.textContent=miniOpen?'Închide calendarul':(S.date?'Schimbă ziua':'Alege din calendar');
 if(!viewM){viewM=new Date(view);if(S.date){var d0=parse(S.date);viewM=new Date(d0.getFullYear(),d0.getMonth(),1);}}
 if(viewM<minView)viewM=new Date(minView);if(viewM>maxView)viewM=new Date(maxView);
 $('mc-title').textContent=MONTHS[viewM.getMonth()]+' '+viewM.getFullYear();
 $('mc-prev').disabled=viewM<=minView;$('mc-next').disabled=viewM>=maxView;
 g.textContent='';
 var off=(viewM.getDay()+6)%7,n=new Date(viewM.getFullYear(),viewM.getMonth()+1,0).getDate();
 for(var i=0;i<off;i++)g.appendChild(el('div'));
 for(var d=1;d<=n;d++){
  var k=key(new Date(viewM.getFullYear(),viewM.getMonth(),d)),info=dayInfo(k);
  var b=el('button','cal-day');b.type='button';b.dataset.k=k;b.appendChild(el('span',null,String(d)));
  if(info.off){b.classList.add('off');if(info.past)b.classList.add('past');b.disabled=true;}else b.style.background=grad(info);
  if(info.full&&!info.off)b.disabled=true;
  if(k===S.date)b.classList.add('sel');
  g.appendChild(b);
 }
 var inf=$('mc-info');inf.textContent='';
 if(S.date){var di=dayInfo(S.date);
  di.free.forEach(function(x){var p=el('div','',' ● Liber '+hm(x[0])+'–'+hm(x[1]));p.style.cssText='color:#1E7A46;font-weight:700';inf.appendChild(p);});}
 else if(miniOpen)inf.appendChild(el('span',null,'Apasă pe o zi verde ca s-o alegi.'));
}
function pickDay(k){if(S.date!==k){S.date=k;S.time='';timeLost=false;}save();render();}

/* ===== coș ===== */
function luxOf(st){var i=$(st===S?'i-model':'i-model2');return !!(i&&isLux(i.value));}
function calcCar(st){
 var c=st.car;if(c==null)return null;
 var r={st:st,c:c,lines:[],base:0,q:false,hasOpt:false,hasMain:false,dmin:0,dmax:0,disc:0,rate:0,petFee:0};
 if(st.main==='det'){r.lines.push(['Detailing Interior Complet',DET[c]]);r.dmin+=DETH[c];r.dmax+=DETH[c];r.hasMain=true;}
 if(st.main==='int'){r.lines.push(['Pachet întreținere interior',INT[c]]);r.dmin+=INTH[c];r.dmax+=INTH[c];r.hasMain=true;}
 OPT.forEach(function(o){
  if(o.qty){if(st.cent>0){r.hasOpt=true;r.lines.push([o.n.replace(' de siguranță','')+' ×'+st.cent,o.unit*st.cent]);r.dmin+=o.d[0]*st.cent;r.dmax+=o.d[0]*st.cent;}return;}
  if(st.opt[o.k]){r.hasOpt=true;r.lines.push([o.n,o.p[c]]);if(o.dc){r.dmin+=o.dc[c];r.dmax+=o.dc[c];}else{r.dmin+=o.d[0];r.dmax+=(c===4&&o.d9)?o.d9:o.d[1];}if(o.disc){r.q=true;r.base+=o.p[c];}}
 });
 r.q=r.q&&st.main==='det';if(r.q)r.base+=DET[c];
 r.pet=PET.filter(function(p){return p[0]===st.pet;})[0]||PET[0];
 if(r.pet[2]){r.petFee=r.pet[2];r.dmin+=r.pet[3];r.dmax+=r.pet[3];}
 r.empty=!r.lines.length;return r;
}
function compute(){
 var r1=calcCar(S);if(!r1)return null;
 var cars=[r1];if(S.two){var r2=calcCar(S.c2);if(r2)cars.push(r2);}
 if(cars.length===2&&cars[0].q&&cars[1].q){
  var hi=cars[0].base>=cars[1].base?cars[0]:cars[1],lo=hi===cars[0]?cars[1]:cars[0];
  hi.rate=0.10;lo.rate=0.15;hi.lbl='Reducere −10% (2 mașini)';lo.lbl='Reducere −15% (2 mașini, mașina mai ieftină)';
 }else cars.forEach(function(r){if(r.q){r.rate=S.fidel?0.15:0.10;r.lbl=S.fidel?'Reducere −15% (client fidel)':'Reducere −10%';}});
 var tot=0,dmax=0,empty=true,anyMain=false,anyOpt=false;
 cars.forEach(function(r){r.disc=r.rate?Math.round(r.base*r.rate*100)/100:0;r.lines.forEach(function(l){tot+=l[1];});tot+=r.petFee-r.disc;dmax+=r.dmax;if(!r.empty)empty=false;if(r.hasMain)anyMain=true;if(r.hasOpt)anyOpt=true;});
 var fees=[],zone=$('i-zone')?$('i-zone').value:'Cluj-Napoca';
 if(!anyMain&&anyOpt)fees.push(['Taxă (doar servicii opționale)',ONLY_OPT_FEE]);
 if(zone!=='Cluj-Napoca'&&!empty)fees.push(['Taxă deplasare ('+zone+')',ZONE_FEE]);
 fees.forEach(function(f){tot+=f[1];});
 return {cars:cars,fees:fees,total:tot,dmax:dmax,empty:empty,zone:zone,two:cars.length===2};
}
function dur(m){var h=Math.floor(m/60),r=m%60;return h+' h'+(r?' '+r+' min':'');}
function count1(st){if(st.car==null)return 0;var n=(st.main!=='none'?1:0)+st.cent;for(var k in st.opt)if(st.opt[k])n++;return n;}
function count(){return count1(S)+(S.two?count1(S.c2):0);}

function radio(name,val,label,price,checked,onch){
 var l=el('label','opt'),i=el('input');i.type='radio';i.name=name;i.value=val;i.checked=checked;
 i.addEventListener('change',onch);l.appendChild(i);l.appendChild(el('span','nm',label));if(price!=null)l.appendChild(el('span','pr',price));return l;
}
function upd(){save();render();renderCart();}
function cfgUI(st,ids,nm){
 var c=st.car,lux=luxOf(st);
 var car=$(ids[0]);car.textContent='';
 var ln=$(ids[0]+'-lux');if(!ln){ln=el('p','cart-note');ln.id=ids[0]+'-lux';ln.style.cssText='color:#B84700;font-weight:700';ln.textContent='Sedan mare de lux: se aplică automat prețurile pentru SUV.';car.parentNode.insertBefore(ln,car.nextSibling);}
 ln.hidden=!lux;
 CARS.forEach(function(n,i){car.appendChild(radio(nm+'car',i,n,null,c===i,function(){st.car=(luxOf(st)&&i<2)?2:i;upd();}));});
 var m=$(ids[1]);m.textContent='';
 var p=function(arr){return c==null?'':arr[c]+' lei';};
 m.appendChild(radio(nm+'main','det','Detailing Interior Complet',p(DET),st.main==='det',function(){st.main='det';upd();}));
 var li=radio(nm+'main','int','Pachet întreținere interior',p(INT),st.main==='int',function(){st.main='int';upd();});
 var sm0=el('small',null,'(doar dacă ai făcut Detailing Complet în ultimele 4 luni; fără reduceri)');sm0.style.cssText='display:block;font-weight:400;color:#4A5A73;font-size:13px';li.querySelector('.nm').appendChild(sm0);
 m.appendChild(li);
 m.appendChild(radio(nm+'main','none','Doar servicii opționale',st===S?'+50 lei taxă':'',st.main==='none',function(){st.main='none';upd();}));
 var o=$(ids[2]);o.textContent='';
 OPT.forEach(function(x){
  var l=el('label','opt');
  if(x.qty){
   l.classList.add('qrow');
   var cb=el('input');cb.type='checkbox';cb.checked=st.cent>0;cb.addEventListener('change',function(){st.cent=cb.checked?Math.max(1,st.cent):0;upd();});
   l.appendChild(cb);l.appendChild(el('span','nm',x.n));
   var qd=el('span','qty');var mi=el('button',null,'−'),pl=el('button',null,'+'),bb=el('b',null,String(st.cent));mi.type=pl.type='button';
   mi.setAttribute('aria-label','Mai puține centuri');pl.setAttribute('aria-label','Mai multe centuri');
   mi.addEventListener('click',function(e){e.preventDefault();st.cent=Math.max(0,st.cent-1);upd();});
   pl.addEventListener('click',function(e){e.preventDefault();st.cent=Math.min(9,st.cent+1);upd();});
   qd.appendChild(mi);qd.appendChild(bb);qd.appendChild(pl);l.appendChild(qd);l.appendChild(el('span','pr','15 lei / centură.'));
   if(st.cent>0){var hc=el('small',null,'');hc.innerHTML='Opțional: scrie la <b>Observații</b> ce centuri vrei curățate (ex. cele din față sau din spate).';hc.style.cssText='flex:1 1 100%;margin-left:30px;font-weight:400;color:#4A5A73;font-size:13px;line-height:1.35';l.appendChild(hc);}
  }else{
   var cb2=el('input');cb2.type='checkbox';cb2.checked=!!st.opt[x.k];cb2.addEventListener('change',function(){st.opt[x.k]=cb2.checked;upd();});
   l.appendChild(cb2);var nm2=el('span','nm',x.n);
   if(x.note){var sm=el('small',null,x.note);sm.style.cssText='display:block;font-weight:400;color:#4A5A73;font-size:13px';nm2.appendChild(sm);}
   l.appendChild(nm2);l.appendChild(el('span','pr',c==null?'':'+'+x.p[c]+' lei'));
  }
  o.appendChild(l);
  var nx=OPT[OPT.indexOf(x)+1];if(x.disc&&nx&&!nx.disc){var sep=el('div');sep.style.cssText='border-top:3px solid #FF7A1A;margin:6px 0 2px;padding-top:6px;font-size:13px;font-weight:700;color:#B84700';sep.textContent='La serviciile de mai jos nu se aplică reducerea';o.appendChild(sep);}
 });
 var pe=$(ids[3]);pe.textContent='';
 PET.forEach(function(x){pe.appendChild(radio(nm+'pet',x[0],x[1],x[2]?'+'+x[2]+' lei':'',st.pet===x[0],function(){st.pet=x[0];upd();}));});
}
function twoBlock(){
 var b=$('c-two');if(b)return b;
 b=el('div','cart-sec');b.id='c-two';
 var add=el('button','add-cart','+ Adaugă a doua mașină');add.type='button';add.id='c-two-add';
 var ex=el('p','cart-note','2 mașini în aceeași zi, la aceeași adresă, fiecare cu Detailing Interior Complet + piele / pachet hidrofob / ceară: −10% la prima mașină și −15% la a doua (cea mai ieftină).');
 var box=el('div');box.id='c-two-box';box.style.cssText='display:flex;flex-direction:column;gap:8px;border:2px solid #FF7A1A;border-radius:12px;padding:14px';
 box.appendChild(el('h3',null,'Mașina 2'));
 var lab=el('label','fld');lab.id='f-model2';lab.appendChild(document.createTextNode('Marca și modelul mașinii 2'));
 var inp=el('input');inp.id='i-model2';inp.maxLength=60;inp.placeholder='ex. Dacia Duster';lab.appendChild(inp);var er=el('span','err','Scrie marca și modelul.');er.hidden=true;lab.appendChild(er);box.appendChild(lab);
 [['c2-car','Tipul mașinii'],['c2-main','Serviciul principal'],['c2-opt','Servicii opționale'],['c2-pet','Păr de animale']].forEach(function(z){(function(){var sg=el('strong',null,z[1]);if(z[0]==='c2-pet'){var cs=el('span',null,' (cantitativ)');cs.style.fontWeight='400';sg.appendChild(cs);}box.appendChild(sg);})();var d=el('div');d.id=z[0];d.style.cssText='display:flex;flex-direction:column;gap:8px';if(z[0]==='c2-car'){d.className='chips';d.style.cssText='';}box.appendChild(d);});
 var rm=el('button','add-cart','Elimină a doua mașină');rm.type='button';box.appendChild(rm);
 b.appendChild(add);b.appendChild(ex);b.appendChild(box);
 var pet=$('c-pet').closest('.cart-sec');pet.parentNode.insertBefore(b,pet.nextSibling);
 add.addEventListener('click',function(){S.two=true;upd();});
 rm.addEventListener('click',function(){S.two=false;upd();});
 inp.addEventListener('input',function(){if(luxOf(S.c2)&&(S.c2.car==null||S.c2.car<2)){S.c2.car=2;upd();}else{var l=$('c2-car-lux');if(l)l.hidden=!luxOf(S.c2);refreshSend();}});
 return b;
}
function renderCart(){
 var cs=$('c-cli');
 if(!cs){cs=el('div','cart-sec');cs.id='c-cli';var fs=document.querySelector('.cart-panel .cart-sec');fs.parentNode.insertBefore(cs,fs);}
 cs.textContent='';cs.appendChild(el('h3',null,'Tip client'));
 cs.appendChild(radio('cli','nou','Client nou','−10%',!S.fidel,function(){S.fidel=false;upd();}));
 var fl=radio('cli','fidel','Client fidel','−15%',S.fidel,function(){S.fidel=true;upd();});
 var fs2=el('small',null,'Se verifică după cardul de fidelitate sau după programările anterioare.');fs2.style.cssText='display:block;font-weight:400;color:#4A5A73;font-size:13px';fl.querySelector('.nm').appendChild(fs2);cs.appendChild(fl);
 var on=$('c-opt');if(on&&on.previousElementSibling)on.previousElementSibling.textContent='Alegi Detailing Interior Complet + unul sau mai multe dintre primele 3 servicii de mai jos și ai '+(S.fidel?'−15%':'−10%')+' la detailing și la aceste servicii.';
 cfgUI(S,['c-car','c-main','c-opt','c-pet'],'');
 twoBlock();$('c-two-add').style.display=S.two?'none':'';$('c-two-box').hidden=!S.two;$('c-two-box').style.display=S.two?'flex':'none';
 if(S.two)cfgUI(S.c2,['c2-car','c2-main','c2-opt','c2-pet'],'m2');
 // data / ora
 buildMini();drawMini();
 $('c-date').textContent=S.date?longDate(S.date):'Nicio zi aleasă';
 var ts=$('i-time');ts.textContent='';
 var o0=el('option',null,S.date?'Alege ora':'Alege întâi ziua');o0.value='';ts.appendChild(o0);
 var rr=compute(),early=!!(rr&&rr.two&&rr.dmax>13*60);
 var need=(rr&&!rr.empty)?rr.dmax:0,anyT=false,selOk=false,tmsg='';
 var zv=$('i-zone')?$('i-zone').value:'Cluj-Napoca',P=(zv&&zv!=='Cluj-Napoca')?PAUZA_AFARA:PAUZA;
 if(S.date){var inf=dayInfo(S.date,early?mins('08:00'):0);(inf.free||[]).forEach(function(f){
  var a=f[0]+(f[0]>inf.start?P:0),z=f[1]-(f[1]<F1?P:0);if(a>=z)return;
  var t=a;var slots=[t];var nx=Math.ceil((t+1)/30)*30;for(;nx<z;nx+=30)slots.push(nx);
  slots.forEach(function(s){if(s+need>z)return;anyT=true;var op=el('option',null,hm(s));op.value=hm(s);if(S.time===hm(s)){op.selected=true;selOk=true;}ts.appendChild(op);});
 });
  if(S.time&&!selOk){S.time='';save();timeLost=true;}
  if(timeLost&&!S.time&&anyT)tmsg='Serviciile alese nu mai încap la ora aleasă. Alege altă oră.';
  if(!anyT){o0.textContent='Nicio oră disponibilă';tmsg=need?'În această zi nu e suficient timp liber pentru serviciile alese ('+dur(need)+'). Alege altă zi.':'În această zi nu mai sunt ore libere. Alege altă zi.';}
 }
 var tm=$('c-timemsg');if(!tm){tm=el('div');tm.id='c-timemsg';tm.style.cssText='margin-top:6px;font-size:14px;font-weight:700;color:#B84700';ts.parentNode.appendChild(tm);}
 tm.textContent=tmsg;tm.style.display=tmsg?'':'none';
 // sumar
 var r=compute(),sum=$('c-sum');sum.textContent='';
 function ln(a,b,cls){var d=el('div','ln'+(cls?' '+cls:''));d.appendChild(el('span',null,a));d.appendChild(el('span',null,b));sum.appendChild(d);}
 if(!r){sum.appendChild(el('div','ln','Alege tipul mașinii ca să vezi prețul.'));}
 else if(r.empty){sum.appendChild(el('div','ln','Alege cel puțin un serviciu.'));}
 else{
  r.cars.forEach(function(cr,i){
   if(r.two){var h=el('div','ln');h.style.cssText='font-weight:700;color:#FFFFFF;margin-top:'+(i?'8px':'0');h.textContent='Mașina '+(i+1)+' · '+CARS[cr.c];sum.appendChild(h);}
   cr.lines.forEach(function(l){ln(l[0],money(l[1])+' lei');});
   if(cr.disc)ln(cr.lbl,'−'+money(cr.disc)+' lei','disc');
   if(cr.petFee)ln('Supliment păr de animale ('+cr.pet[1].toLowerCase()+')','+'+money(cr.petFee)+' lei');
  });
  r.fees.forEach(function(f){ln(f[0],'+'+money(f[1])+' lei');});
  var t=el('div','tot');t.appendChild(el('span',null,'Total'));t.appendChild(el('b',null,money(r.total)+' lei'));sum.appendChild(t);
  sum.appendChild(el('div','ln','Durată maximă estimată: '+dur(r.dmax)));
  if(r.two&&r.dmax>13*60){var w2=el('div');w2.style.cssText='margin-top:6px;padding:10px 12px;border-radius:10px;background:#FFFFFF;color:#B84700;font-weight:700';w2.textContent='Pentru 2 mașini, lucrul poate începe de la 08:00, ca să terminăm până la 22:00.';sum.appendChild(w2);}
 }
 refreshSend();
}
function waLink(r){
 var L=['Bună ziua! Doresc o programare (rezervare de pe site).',''];
 L.push('Client: '+(S.fidel?'fidel (de verificat)':'nou'));
 L.push('Prenume: '+(($('i-name')||{}).value||'').trim());
 function carTxt(st,id){return (($(id)||{}).value||'').trim()+(st.car!=null?' ('+CARS[st.car]+(luxOf(st)&&st.car===2?' – sedan mare de lux, preț SUV':'')+')':'');}
 L.push((S.two?'Mașina 1: ':'Mașina: ')+carTxt(S,'i-model'));
 if(S.two)L.push('Mașina 2: '+carTxt(S.c2,'i-model2'));
 if(r)L.push('Zona: '+r.zone);
 if(S.date)L.push('Data: '+longDate(S.date)+(S.time?', de la '+S.time:''));
 if(r&&!r.empty){
  r.cars.forEach(function(cr,i){
   L.push('');L.push(r.two?'Servicii mașina '+(i+1)+':':'Servicii:');
   cr.lines.forEach(function(l){L.push('- '+l[0]+': '+money(l[1])+' lei');});
   if(cr.disc)L.push(cr.lbl.replace('−','-')+': -'+money(cr.disc)+' lei');
   if(cr.petFee)L.push('- Supliment păr de animale ('+cr.pet[1].toLowerCase()+'): +'+money(cr.petFee)+' lei');
   L.push(cr.st.pet==='nu'?'Păr de animale: nu':'Animale în mașină: da ('+cr.pet[1].toLowerCase()+')');
  });
  L.push('');
  r.fees.forEach(function(f){L.push('- '+f[0]+': +'+money(f[1])+' lei');});
  L.push('TOTAL: '+money(r.total)+' lei');
  L.push('Durată maximă estimată: '+dur(r.dmax));
  if(r.two&&r.dmax>13*60)L.push('Început posibil de la 08:00 (2 mașini).');
 }
 var pk=($('i-park')||{}).value;if(pk)L.push('Parcare: '+pk);
 var ob=(($('i-obs')||{}).value||'').trim();if(ob)L.push('Observații: '+ob);
 var petAny=S.pet!=='nu'||(S.two&&S.c2.pet!=='nu');
 var pete=/(^|[^a-zăâîșțş])(p[aă]t[aăe]|pete|petel|pătat|patat)/i.test(ob);
 if(petAny||pete){L.push('');L.push('Vă trimit și câteva poze cu interiorul mașinii ('+(petAny&&pete?'păr de animale / pete':petAny?'păr de animale':'pete')+').');}
 return 'https://wa.me/'+WA+'?text='+encodeURIComponent(L.join('\n'));
}
function isValid(){
 var r=compute();if(!r||r.empty)return false;
 if(!$('i-name').value.trim()||!$('i-model').value.trim())return false;
 if(!S.date||!S.time)return false;
 if(!$('i-park').value)return false;
 if(S.two&&(!$('i-model2')||!$('i-model2').value.trim()||S.c2.car==null||!count1(S.c2)))return false;
 return true;
}
function refreshSend(){var a=$('c-send');if(!a)return;if(isValid()){a.href=waLink(compute());var e=$('c-senderr');if(e)e.hidden=true;}else a.removeAttribute('href');}
function validate(){
 var ok=true,msg=[];
 function mark(id,bad){var f=$(id);if(!f)return;f.classList.toggle('bad',bad);var e=f.querySelector('.err');if(e)e.hidden=!bad;if(bad)ok=false;}
 mark('f-name',!$('i-name').value.trim());mark('f-model',!$('i-model').value.trim());
 mark('f-model2',S.two&&!$('i-model2').value.trim());
 mark('f-park',!$('i-park').value);
 mark('f-date',!S.date);mark('f-time',!!S.date&&!S.time);if(!S.date)mark('f-time',false);
 var r=compute();if(!r){msg.push('Alege tipul mașinii.');ok=false;}else if(r.empty){msg.push('Alege cel puțin un serviciu.');ok=false;}
 if(S.two){if(S.c2.car==null){msg.push('Alege tipul mașinii 2.');ok=false;}else if(!count1(S.c2)){msg.push('Alege un serviciu pentru mașina 2.');ok=false;}}
 if(!S.date)msg.push('Alege ziua din calendar.');
 var e=$('c-senderr');e.hidden=ok;e.textContent=ok?'':(msg.length?msg.join(' '):'Completează câmpurile marcate cu roșu.');
 return ok;
}

/* ===== badge, butoane, deschidere ===== */
function render(){
 var b=$('cart-badge');if(b){var n=count();b.textContent=String(n);b.hidden=!n;}
 document.querySelectorAll('[data-add]').forEach(function(btn){
  var a=btn.getAttribute('data-add'),on=false;
  if(a.indexOf('det')===0)on=S.main==='det'&&S.car===+a.slice(3);
  else if(a==='int')on=S.main==='int'&&S.car!=null;
  else if(a==='centuri')on=S.cent>0;else on=!!S.opt[a];
  btn.classList.toggle('on',on);btn.textContent=on?'✓ În coș':'Adaugă în coș';
 });
 if(!$('cart-ov').hidden)renderCart();
 drawCal();drawDetail();
}
var lastFocus=null;
function openCart(){lastFocus=document.activeElement;$('cart-ov').hidden=false;document.body.style.overflow='hidden';renderCart();$('cart-x').focus();}
function closeCart(){$('cart-ov').hidden=true;document.body.style.overflow='';if(lastFocus&&lastFocus.focus)lastFocus.focus();}

function addButtons(){
 var pc=document.querySelectorAll('#preturi > div:last-child > div');
 pc.forEach(function(card,i){var b=el('button','add-cart','Adaugă în coș');b.type='button';b.setAttribute('data-add','det'+i);
  b.addEventListener('click',function(){S.car=i;S.main='det';save();render();openCart();});card.appendChild(b);});
 document.querySelectorAll('#optionale article[data-cod]').forEach(function(a){
  var k=a.getAttribute('data-cod'),o=optP(k);if(!o)return;var b=el('button','add-cart','Adaugă în coș');b.type='button';b.setAttribute('data-add',k);
  b.addEventListener('click',function(){if(o.qty)S.cent=S.cent>0?0:1;else S.opt[k]=!S.opt[k];save();render();});a.appendChild(b);});
 var it=document.querySelector('#intretinere article:last-child');
 if(it){var b2=el('button','add-cart','Adaugă în coș');b2.type='button';b2.setAttribute('data-add','int');
  b2.addEventListener('click',function(){S.main='int';save();render();openCart();});it.appendChild(b2);}
}

function wireCTAs(){
 function toCart(a,txt){if(!a)return;a.textContent=txt;a.removeAttribute('href');a.setAttribute('role','button');a.tabIndex=0;a.style.cursor='pointer';
  a.addEventListener('click',function(e){e.preventDefault();openCart();});a.addEventListener('keydown',function(e){if(e.key==='Enter'||e.key===' '){e.preventDefault();openCart();}});}
 var hero=[].filter.call(document.querySelectorAll('#sus a'),function(x){return /Programeaz/.test(x.textContent);})[0];
 toCart(hero,'Programează-te');
 var ct=[].filter.call(document.querySelectorAll('#contact a'),function(x){return /WhatsApp/.test(x.textContent);})[0];
 if(ct){toCart(ct,'Fă o rezervare');
  var q=document.createElement('a');q.href='https://wa.me/'+WA+'?text='+encodeURIComponent('Bună ziua! Am o întrebare despre detailingul interior.');
  q.textContent='Ai o întrebare? Scrie-mi pe WhatsApp';q.style.cssText='color:#FFB37A;font-weight:600;font-size:17px';ct.parentNode.insertBefore(q,ct.nextSibling);}
}
function symShield(){
 var fix={MDG:'241.4',INTERIOR:'241.1',MOBIL:'242'};
 document.querySelectorAll('svg text').forEach(function(t){var v=fix[t.textContent.trim()];if(v&&t.getAttribute('text-anchor')==='middle')t.setAttribute('x',v);});
}
function init(){
 var wd=$('cal-wd');if(wd)['L','Ma','Mi','J','V','S','D'].forEach(function(x){wd.appendChild(el('div','cal-wd',x));});
 $('cal-prev').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()-1,1);drawCal();});
 $('cal-next').addEventListener('click',function(){view=new Date(view.getFullYear(),view.getMonth()+1,1);drawCal();});
 $('cal-grid').addEventListener('click',function(e){var b=e.target.closest('.cal-day');if(!b||b.disabled)return;selDay=b.dataset.k;drawCal();drawDetail();});
 if(S.date){var d=parse(S.date);view=new Date(d.getFullYear(),d.getMonth(),1);if(view<minView)view=new Date(minView);if(view>maxView)view=new Date(maxView);}
 $('cart-btn').addEventListener('click',function(e){e.stopPropagation();openCart();});
 $('cart-x').addEventListener('click',closeCart);
 $('cart-ov').addEventListener('click',function(e){if(e.target===this)closeCart();});
 document.addEventListener('keydown',function(e){if(e.key==='Escape'&&!$('cart-ov').hidden)closeCart();});
 $('c-pickday').addEventListener('click',function(){closeCart();});
 $('i-time').addEventListener('change',function(){S.time=this.value;timeLost=false;save();renderCart();});
 $('i-model').addEventListener('input',function(){if(luxNow()&&(S.car==null||S.car<2)){S.car=2;save();render();renderCart();}else{var ln=$('c-car-lux');if(ln)ln.hidden=!luxNow();refreshSend();}});
 ['i-name','i-model','i-park','i-obs'].forEach(function(id){$(id).addEventListener('input',function(){refreshSend();});});
 function parkHint(){var h=$('park-hint'),v=($('i-park')||{}).value;if(h)h.style.display=(v==='Parcare publică cu plată')?'block':'none';var h2=$('park-hint2');if(h2)h2.style.display=(v==='Parcarea de la birou')?'block':'none';var h3=$('park-hint3');if(h3)h3.style.display=(v==='Parcare subterană')?'block':'none';var h4=$('park-hint4');if(h4)h4.style.display=(v==='Curte')?'block':'none';}
 $('i-park').addEventListener('change',parkHint);$('i-park').addEventListener('input',parkHint);parkHint();
 $('i-zone').addEventListener('change',function(){renderCart();});
 $('c-send').addEventListener('click',function(e){if(!this.getAttribute('href')){e.preventDefault();validate();}});
 symShield();addButtons();wireCTAs();render();
}
init();
})();

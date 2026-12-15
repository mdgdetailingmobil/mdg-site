/* Numără anonim vizitele și interesul (fără cookie-uri, fără date personale). */
(function(){
  try{ if(localStorage.getItem('mdg_eu')==='1') return; }catch(e){}
  function ss(k){try{if(sessionStorage.getItem(k))return true;sessionStorage.setItem(k,'1');}catch(e){}return false;}
  function t(ev,once){ if(once&&ss('mdg_'+ev)) return;
    var u='/api/e?ev='+ev;
    try{ if(navigator.sendBeacon&&navigator.sendBeacon(u)) return; }catch(e){}
    try{ fetch(u,{method:'POST',keepalive:true}); }catch(e){} }
  t('vizita',true);
  document.addEventListener('click',function(e){
    var a=e.target.closest&&e.target.closest('a'); if(!a) return;
    var h=a.getAttribute('href')||'';
    if(a.id==='c-send'){ if(h) t('rezervare'); return; }
    if(h.indexOf('https://wa.me/')===0) t('whatsapp',true);
    else if(h.indexOf('tel:')===0) t('telefon',true);
  },true);
  function watch(){ var o=document.getElementById('cart-ov'); if(!o) return setTimeout(watch,500);
    new MutationObserver(function(){ if(!o.hidden) t('cos',true); }).observe(o,{attributes:true,attributeFilter:['hidden']}); }
  watch();
})();

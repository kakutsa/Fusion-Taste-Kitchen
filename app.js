'use strict';
const PHONE = '918867256096';
const DEFAULT_MENU = [
  {
    "id": "puri",
    "name": "ಪೂರಿ",
    "price": 50,
    "description": "ಗರಿಗರಿಯಾದ ಪೂರಿ."
  },
  {
    "id": "idli",
    "name": "ಇಡ್ಲಿ",
    "price": 50,
    "description": "ಮೃದುವಾದ ಹಬೆಯಲ್ಲಿ ಬೇಯಿಸಿದ ಇಡ್ಲಿ."
  },
  {
    "id": "pohe",
    "name": "ಅವಲಕ್ಕಿ",
    "price": 50,
    "description": "ರುಚಿಯಾದ ಅವಲಕ್ಕಿ ಉಪಾಹಾರ."
  },
  {
    "id": "uppittu",
    "name": "ಉಪ್ಪಿಟ್ಟು",
    "price": 50,
    "description": "ರವೆಯಿಂದ ತಯಾರಿಸಿದ ರುಚಿಕರ ಉಪ್ಪಿಟ್ಟು."
  },
  {
    "id": "shira",
    "name": "ಶಿರಾ (ಕೇಸರಿಬಾತ್)",
    "price": 50,
    "description": "ಸಿಹಿಯಾದ ರವೆಯ ತಿಂಡಿ."
  },
  {
    "id": "rice-bath",
    "name": "ರೈಸ್ ಬಾತ್",
    "price": 50,
    "description": "ರುಚಿಕರವಾದ ಅನ್ನದ ಉಪಾಹಾರ."
  }
];
const LEGACY_MENU = [{"id":"puri","name":"Puri","price":50,"description":"Golden puris."},{"id":"idli","name":"Idli","price":50,"description":"Soft steamed idlis."},{"id":"pohe","name":"Pohe (Avalakki)","price":50,"description":"A comforting flattened rice breakfast."},{"id":"uppittu","name":"Uppittu","price":50,"description":"Traditional savoury semolina breakfast."},{"id":"shira","name":"Shira","price":50,"description":"Sweet semolina dish."},{"id":"rice-bath","name":"Rice Bath","price":50,"description":"Flavourful morning rice dish."}];
const menuKey = 'fusion-taste-menu-preview-v2';
let publishedMenu = DEFAULT_MENU;
let MENU = DEFAULT_MENU.map(m=>({...m}));
function validMenu(data) {
  return Array.isArray(data)&&data.length>0&&data.every(m=>m&&typeof m.id==='string'&&/^[a-z0-9-]+$/.test(m.id)&&typeof m.name==='string'&&m.name.trim()&&m.name.length<=80&&typeof m.description==='string'&&m.description.length<=200&&typeof m.price==='number'&&Number.isFinite(m.price)&&m.price>=1&&m.price<=99999)&&new Set(data.map(m=>m.id)).size===data.length;
}
function localizeLegacy(data){return data.map(m=>{const old=LEGACY_MENU.find(x=>x.id===m.id);const kn=DEFAULT_MENU.find(x=>x.id===m.id);return old&&kn?{...m,name:m.name===old.name?kn.name:m.name,description:m.description===old.description?kn.description:m.description}:m;});}
function localMenu(){try{const local=JSON.parse(localStorage.getItem(menuKey)||'null');return validMenu(local)?localizeLegacy(local):null;}catch{return null;}}
MENU=localMenu()||MENU;
const money=n=>'₹'+Number(n).toLocaleString('en-IN',{maximumFractionDigits:2});
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const total=chosen=>Math.round(chosen.reduce((sum,m)=>sum+Math.round(m.price*100)*cart[m.id],0))/100;
const storageKey = 'fusion-taste-order-v1';
let cart = {};
try {
  const saved=JSON.parse(localStorage.getItem(storageKey)||'{}');
  for(const [id,q] of Object.entries(saved)){if(/^[a-z0-9-]+$/.test(id)&&Number.isInteger(q)&&q>0&&q<=99)cart[id]=q;}
} catch {}

const $=id=>document.getElementById(id);
const dialog=$('cart-dialog');
function cropImage(el, [x,y,w]){
  const img=document.createElement('img');
  img.src='./menu-poster.jpg';
  img.alt='';
  img.decoding='async';
  img.style.width=(1024/w*100)+'%';
  img.style.left=(-x/w*100)+'%';
  img.style.transform='translateY('+(-y/1536*100)+'%)';
  el.append(img);
}
document.querySelectorAll('[data-crop]').forEach(el=>cropImage(el,el.dataset.crop.split(',').map(Number)));
function control(id){
  const q=cart[id]||0;
  if(!q)return '<button class="add-button" type="button" data-change="1" data-id="'+id+'">ಸೇರಿಸಿ +</button>';
  return '<div class="stepper"><button type="button" class="quantity-button" data-id="'+id+'" data-change="-1" aria-label="ಪ್ರಮಾಣ ಕಡಿಮೆ ಮಾಡಿ">−</button><span>'+q+'</span><button type="button" class="quantity-button" data-id="'+id+'" data-change="1" aria-label="ಪ್ರಮಾಣ ಹೆಚ್ಚಿಸಿ" '+(q>=99?'disabled':'')+'>+</button></div>';
}
function renderFilters(){ $('filters').innerHTML=''; }
function renderMenu(){
  $('menu-count').textContent=MENU.length+' '+'ತಿಂಡಿಗಳು';
  $('menu-grid').innerHTML=MENU.map(m=>'<article class="item-card"><div class="item-body"><div class="item-category">ಸಸ್ಯಾಹಾರಿ · ಬೆಳಗಿನ ತಿಂಡಿ</div><h3 class="item-name">'+esc(m.name)+'</h3><p class="item-desc">'+esc(m.description)+'</p><div class="item-bottom"><span class="price">'+money(m.price)+' <small>ಪೂರ್ಣ ಪ್ಲೇಟ್</small></span><div data-controls="'+m.id+'">'+control(m.id)+'</div></div></div></article>').join('');
}
function renderCart(){
  const chosen=MENU.filter(m=>cart[m.id]);
  const count=chosen.reduce((sum,m)=>sum+cart[m.id],0);
  $('cart-count').textContent=count;
  $('mobile-total').textContent=money(total(chosen));
  $('cart-total').hidden=!count;
  $('cart-total').textContent='ತಿಂಡಿಯ ಒಟ್ಟು ದರ: '+money(total(chosen));
  $('mobile-count').textContent=count+' '+'ತಿಂಡಿಗಳು';
  $('mobile-cart').hidden=count===0;
  $('cart-items').innerHTML=chosen.length?chosen.map(m=>'<div class="cart-item"><div><strong>'+esc(m.name)+'</strong><small>'+money(m.price)+' × '+cart[m.id]+' = '+money(m.price*cart[m.id])+'</small></div>'+control(m.id)+'</div>').join(''):'<div class="empty-cart"><strong>ನಿಮ್ಮ ಆರ್ಡರ್ ಖಾಲಿಯಾಗಿದೆ.</strong><p>ತಿಂಡಿಗಳ ಪಟ್ಟಿಯಿಂದ ನಿಮಗೆ ಬೇಕಾದ ತಿಂಡಿ ಸೇರಿಸಿ.</p></div>';
  $('order-form').hidden=chosen.length===0;
  document.querySelectorAll('[data-controls]').forEach(el=>el.innerHTML=control(el.dataset.controls));
}
function change(id,delta){
  const item=MENU.find(m=>m.id===id);
  if(!item)return;
  const q=Math.max(0,Math.min(99,(cart[id]||0)+delta));
  if(q)cart[id]=q;else delete cart[id];
  try{localStorage.setItem(storageKey,JSON.stringify(cart));}catch{}
  renderCart();$('announcement').textContent=item.name+': '+q+' ಆಯ್ಕೆ ಮಾಡಲಾಗಿದೆ';
}
document.addEventListener('click',event=>{
  const b=event.target.closest('button[data-change]');
  if(b){const id=b.dataset.id,delta=Number(b.dataset.change);change(id,delta);return;}

});
function openCart(){if(!dialog.open){dialog.showModal();document.body.style.overflow='hidden';$('close-cart').focus();}}
$('open-cart').addEventListener('click',openCart);
$('mobile-open').addEventListener('click',openCart);
$('close-cart').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>{document.body.style.overflow='';});
dialog.addEventListener('click',e=>{if(e.target===dialog){const r=dialog.getBoundingClientRect();if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom) dialog.close();}});
$('fulfilment').addEventListener('change',()=>{
  const delivery=$('fulfilment').value==='Delivery';
  $('area-label').hidden=!delivery;
  $('area').required=delivery;
});
$('order-form').addEventListener('submit',e=>{
  e.preventDefault();
  const chosen=MENU.filter(m=>cart[m.id]);
  if(!chosen.length)return;
  const name=$('customer-name').value.trim();
  if(!name){$('customer-name').focus();return;}
  const fulfilment=$('fulfilment').value;
  const area=$('area').value.trim();
  if(fulfilment==='Delivery'&&!area){$('area').focus();return;}
  const lines=['ನಮಸ್ಕಾರ Fusion Taste! ನಾನು ಕೆಳಗಿನ ತಿಂಡಿಗಳನ್ನು ಆರ್ಡರ್ ಮಾಡಲು ಬಯಸುತ್ತೇನೆ.','','*ಆರ್ಡರ್ ವಿವರಗಳು:*',...chosen.map(m=>'- '+m.name+' x '+cart[m.id]+' ಪೂರ್ಣ ಪ್ಲೇಟ್ @ '+money(m.price)+' = '+money(m.price*cart[m.id])),'','ತಿಂಡಿಯ ಒಟ್ಟು ದರ: '+money(total(chosen)),'','ಹೆಸರು: '+name,'ಪಡೆಯುವ ವಿಧಾನ: '+({'Delivery':'ಮನೆಗೆ ವಿತರಣೆ','Pickup':'ನೀವೇ ಬಂದು ಪಡೆಯುವುದು','Discuss with kitchen':'ಅಡುಗೆಮನೆಯೊಂದಿಗೆ ಚರ್ಚಿಸಿ'}[fulfilment]||fulfilment)];
  if(fulfilment==='Delivery')lines.push('ವಿತರಣೆಯ ಪ್ರದೇಶ/ವಿಳಾಸ: '+area);
  const notes=$('notes').value.trim();if(notes)lines.push('ಸೂಚನೆಗಳು: '+notes);
  lines.push('','ದಯವಿಟ್ಟು ಲಭ್ಯತೆ, ದರ, ವಿತರಣೆ ಮತ್ತು ಒಟ್ಟು ಮೊತ್ತವನ್ನು ಖಚಿತಪಡಿಸಿ. ಧನ್ಯವಾದಗಳು!');
  const url='https://wa.me/'+PHONE+'?text='+encodeURIComponent(lines.join('\n'));
  window.open(url,'_blank','noopener,noreferrer');
  $('announcement').textContent='WhatsApp ನಲ್ಲಿ ನಿಮ್ಮ ಆರ್ಡರ್ ಸಿದ್ಧವಾಗಿದೆ. ದೃಢೀಕರಣಕ್ಕಾಗಿ ಸಂದೇಶ ಕಳುಹಿಸಿ.';
});
let editingId=null;
function refresh(){renderMenu();renderCart();renderAdmin();}
function renderAdmin(){
  $('admin-items').innerHTML=MENU.map(m=>'<div class="admin-row"><div><strong>'+esc(m.name)+'</strong><small>'+money(m.price)+' / ಪೂರ್ಣ ಪ್ಲೇಟ್</small></div><button class="button button-outline" type="button" data-edit="'+m.id+'">ತಿದ್ದುಪಡಿ</button></div>').join('');
}
function resetForm(){
  editingId=null;$('item-name').value='';$('item-price').value='50';$('item-description').value='';$('item-form-title').textContent='ಹೊಸ ತಿಂಡಿ ಸೇರಿಸಿ';$('save-item').textContent='ತಿಂಡಿ ಸೇರಿಸಿ';$('cancel-edit').hidden=true;
}
function editItem(id){
  const m=MENU.find(x=>x.id===id);if(!m)return;
  editingId=id;$('item-name').value=m.name;$('item-price').value=m.price;$('item-description').value=m.description;$('item-form-title').textContent='ತಿಂಡಿ / ದರ ತಿದ್ದುಪಡಿ';$('save-item').textContent='ಬದಲಾವಣೆ ಉಳಿಸಿ';$('cancel-edit').hidden=false;$('item-name').focus();
}
function saveMenu(next){
  if(!validMenu(next))return false;
  try{localStorage.setItem(menuKey,JSON.stringify(next));}catch{$('admin-status').textContent='ಉಳಿಸಲು ಸಾಧ್ಯವಾಗುತ್ತಿಲ್ಲ. ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆ ಲಭ್ಯವಿಲ್ಲ.';return false;}
  MENU=next;
  refresh();return true;
}
$('item-form').addEventListener('submit',e=>{
  e.preventDefault();
  const name=$('item-name').value.trim(), price=Math.round(Number($('item-price').value)*100)/100, description=$('item-description').value.trim();
  if(!name||!Number.isFinite(price)||price<1||price>99999){$('admin-status').textContent='ಹೆಸರು ಮತ್ತು ಸರಿಯಾದ ದರ ನಮೂದಿಸಿ.';return;}
  const id=editingId||'item-'+Date.now().toString(36)+'-'+Math.random().toString(36).slice(2,8);
  const item={id,name,price,description};
  if(saveMenu(editingId?MENU.map(m=>m.id===id?item:m):[...MENU,item])){resetForm();$('admin-status').textContent='ಈ ಬ್ರೌಸರ್‌ನಲ್ಲಿ ಉಳಿಸಲಾಗಿದೆ. ಪ್ರಕಟಿಸಲು ರಫ್ತು ಮಾಡಿ.';}
});
document.addEventListener('click',e=>{const b=e.target.closest('button[data-edit]');if(b)editItem(b.dataset.edit);});
$('open-admin').addEventListener('click',()=>{renderAdmin();$('admin-dialog').showModal();});
$('close-admin').addEventListener('click',()=>$('admin-dialog').close());
$('cancel-edit').addEventListener('click',resetForm);
$('reset-menu').addEventListener('click',()=>{
  if(!window.confirm('ಸ್ಥಳೀಯ ಬದಲಾವಣೆಗಳನ್ನು ರದ್ದುಮಾಡಿ ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಬೇಕೇ?'))return;
  try{localStorage.removeItem(menuKey);MENU=publishedMenu.map(m=>({...m}));resetForm();refresh();$('admin-status').textContent='ಪ್ರಕಟಿತ ಪಟ್ಟಿಯನ್ನು ಮರುಸ್ಥಾಪಿಸಲಾಗಿದೆ.';}catch{$('admin-status').textContent='ಬ್ರೌಸರ್ ಸಂಗ್ರಹಣೆಯನ್ನು ಮರುಹೊಂದಿಸಲು ಸಾಧ್ಯವಾಗಲಿಲ್ಲ.';}
});
$('export-menu').addEventListener('click',()=>{
  const url=URL.createObjectURL(new Blob([JSON.stringify(MENU,null,2)+'\n'],{type:'application/json'}));
  const a=document.createElement('a');a.href=url;a.download='menu.json';a.click();setTimeout(()=>URL.revokeObjectURL(url),1000);
});
renderFilters();refresh();
if(typeof fetch==='function')fetch('./menu.json',{cache:'no-store'}).then(r=>{if(!r.ok)throw Error('Menu unavailable');return r.json();}).then(data=>{if(validMenu(data)){publishedMenu=localizeLegacy(data);if(!localMenu()){MENU=publishedMenu;refresh();}}}).catch(()=>{});


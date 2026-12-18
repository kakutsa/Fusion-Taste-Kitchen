const assert = require('node:assert/strict');
const fs = require('node:fs');
const vm = require('node:vm');
const path = require('node:path');
const files = ['index.html','styles.css','app.js','menu-poster.jpg','menu.json'];
for (const f of files) assert(fs.existsSync(path.join(__dirname,f)), f+' missing');
const store = {};
const elements = new Map();
function element(id) {
  if (!elements.has(id)) elements.set(id, {
    textContent:'', innerHTML:'', hidden:false, value:'', dataset:{}, style:{},
    handlers:{}, addEventListener(k,v){this.handlers[k]=v;}, append(){}, focus(){},
    showModal(){this.open=true;}, close(){this.open=false;}, open:false
  });
  return elements.get(id);
}
let orderUrl='';
const doc={getElementById:element,querySelectorAll:()=>[],createElement:()=>({style:{}}),addEventListener(){},body:{style:{}}};
const context=vm.createContext({document:doc,window:{open(url){orderUrl=url;}},
  localStorage:{getItem:k=>store[k],setItem:(k,v)=>store[k]=v}});
vm.runInContext(fs.readFileSync(path.join(__dirname,'app.js'),'utf8'),context);
const run=code=>vm.runInContext(code,context);
assert.equal(run('MENU.length'),23);
assert.equal(run('MENU[0].name'),'ಪೂರಿ');
assert.equal(run('localizeLegacy([{...LEGACY_MENU[0],price:60}])[0].price'),60);
assert.equal(run('localizeLegacy([{...LEGACY_MENU[0],price:60}])[0].name'),'ಪೂರಿ');
assert.equal(element('cart-count').textContent,0);
run("change('puri',1);change('puri',1);change('idli',1)");
assert.equal(element('cart-count').textContent,3);
assert.equal(JSON.parse(store['fusion-taste-order-v1']).puri,2);
element('customer-name').value='Test customer';
element('customer-phone').value='9999999999';
element('fulfilment').value='Delivery';
element('area').value='Test area';
element('notes').value='Test notes';
element('order-form').handlers.submit({preventDefault(){}});
assert(orderUrl.startsWith('https://wa.me/918867256096?text='));
const msg=new URL(orderUrl).searchParams.get('text');
assert(msg.includes('ಪೂರಿ x 2'));
assert(msg.includes('ಮೊಬೈಲ್ ಸಂಖ್ಯೆ: 9999999999'));
assert(msg.includes('ಇಡ್ಲಿ x 1'));
assert(msg.includes('ವಿತರಣೆಯ ಪ್ರದೇಶ/ವಿಳಾಸ: Test area'));
assert(msg.includes('ಸೂಚನೆಗಳು: Test notes'));
run("change('puri',-1);change('puri',-1);change('idli',-1)");
assert.equal(element('cart-count').textContent,0);
assert.equal(element('order-form').hidden,true);
assert(msg.includes('ತಿಂಡಿಯ ಒಟ್ಟು ದರ: ₹150'));
assert.equal(run("MENU.filter(m=>m.category==='breakfast').every(m=>m.price===50)"),true);
element('item-name').value='ದೋಸೆ';
element('item-price').value='65';
element('item-description').value='ಗರಿಗರಿಯಾದ ದೋಸೆ';
element('item-form').handlers.submit({preventDefault(){}});
assert.equal(run('MENU.length'),24);
assert.equal(run("MENU.find(m=>m.name==='ದೋಸೆ').price"),65);
run("editItem('puri')");
element('item-price').value='55';
element('item-form').handlers.submit({preventDefault(){}});
assert.equal(run("MENU.find(m=>m.id==='puri').price"),55);
assert.equal(JSON.parse(store['fusion-taste-menu-preview-v2']).length,24);
assert(element('menu-grid').innerHTML.includes('₹55'));
run("change('puri',2)");
assert.equal(element('cart-total').textContent,'ತಿಂಡಿಯ ಒಟ್ಟು ದರ: ₹110');
assert.equal(element('menu-count').textContent,'24 ತಿಂಡಿಗಳು');
assert.equal(run("validMenu([{id:'x',name:'Bad',price:-5,description:''}])"),false);

console.log('PASS: source files, menu data, admin add and edit, price totals, cart storage, checkout WhatsApp message and empty-cart state. No order sent.');

element('language-toggle').handlers.click();
assert.equal(run('language'),'en');
assert.equal(store['fusion-taste-language'],'en');
assert.equal(element('cart-count').textContent,2);
assert.equal(element('cart-total').textContent,'Food subtotal: ₹110');
assert(element('menu-grid').innerHTML.includes('Pohe (Avalakki)'));
assert(element('menu-grid').innerHTML.includes('Full plate'));
element('order-form').handlers.submit({preventDefault(){}});
const enMsg=new URL(orderUrl).searchParams.get('text');
assert(enMsg.includes('Puri x 2'));
assert(enMsg.includes('Food subtotal: ₹110'));
assert(enMsg.includes('Delivery area/address: Test area'));
element('language-toggle').handlers.click();
assert.equal(run('language'),'kn');
assert.equal(element('cart-count').textContent,2);
assert(element('menu-grid').innerHTML.includes('ಅವಲಕ್ಕಿ'));
element('item-name').value='ದೋಸೆ';
element('item-name-en').value='Dosa';
element('item-description').value='ಗರಿಗರಿಯಾದ ದೋಸೆ';
element('item-description-en').value='Crispy dosa';
element('item-price').value='50';
element('item-form').handlers.submit({preventDefault(){}});
run("setLanguage('en')");
assert(element('menu-grid').innerHTML.includes('Crispy dosa'));
console.log('PASS: Kannada/English menu, stored language, unchanged cart, both checkout languages and bilingual custom items. No order sent.');

for(const id of new Set(JSON.parse(fs.readFileSync(path.join(__dirname,'menu.json'),'utf8')).map(m=>m.photo))){
  assert(fs.existsSync(path.join(__dirname,'food-'+id+'.jpg')));
  assert(element('menu-grid').innerHTML.includes('food-'+id+'.jpg'));
}
console.log('PASS: all menu photographs included in menu.');

const published=JSON.parse(fs.readFileSync(path.join(__dirname,'menu.json'),'utf8'));
assert.equal(published.length,23);
assert.deepEqual(['breakfast','lunch','snacks','combos','dinner'].map(cat=>published.filter(m=>m.category===cat).length),[6,3,6,5,3]);
assert(published.filter(m=>['lunch','dinner'].includes(m.category)).every(m=>m.price===120&&m.unit==='meal'));
assert.equal(published.find(m=>m.id==='mirchi-bajji').price,20);
assert.equal(published.find(m=>m.id==='kanda-bajji').unit,'four');
assert.deepEqual(published.filter(m=>m.category==='combos').map(m=>m.price).sort(),[50,60,60,60,60]);
assert.equal(run('mergePublished([{...DEFAULT_MENU[0],price:65}]).length'),23);
run("change('puri',-2);change('lunch-jolada-rotti',1);change('dinner-jolada-rotti',1);change('mirchi-bajji',1);change('bajji-girmit-kanda',1);");
assert.equal(element('cart-total').textContent,'Food subtotal: ₹320');
element('order-form').handlers.submit({preventDefault(){}});
const multi=new URL(orderUrl).searchParams.get('text');
assert(multi.includes('Afternoon meals')&&multi.includes('Night meals')&&multi.includes('4 pieces')&&multi.includes('One combo'));
element('subscription-enquiry').handlers.click();
assert(new URL(orderUrl).searchParams.get('text').includes('monthly breakfast, lunch and dinner subscriptions with free home delivery'));
run("setLanguage('kn')");
element('subscription-enquiry').handlers.click();
assert(new URL(orderUrl).searchParams.get('text').includes('ಉಚಿತ ಮನೆ ವಿತರಣೆ'));
const html=fs.readFileSync(path.join(__dirname,'index.html'),'utf8');
assert(html.includes('tel:+918867256096'));
assert(html.includes('ಉಚಿತ ಮನೆ ವಿತರಣೆ'));
assert.equal((html.match(/<figure class="subscription-meal /g)||[]).length,3);
console.log('PASS: full-day menu, price, units, distinct lunch/dinner orders, combos, and subscription enquiry.');



run("searchQuery='girmit';renderMenu()");
assert(run('matchingMenu().length')>=1);
assert(element('menu-grid').innerHTML.includes('food-girmit.jpg'));
run("searchQuery='ಅವಲಕ್ಕಿ';renderMenu()");
assert.equal(run('matchingMenu().length'),1);
run("searchQuery='impossible-no-item';renderMenu()");
assert.equal(element('search-empty').hidden,false);
run("searchQuery='';selectedCategory='lunch';renderMenu()");
assert.equal(run('matchingMenu().length'),3);
run("selectedCategory='all';renderMenu()");
assert.equal(run('matchingMenu().length'),25);
assert(!element('best-grid').innerHTML.includes('best-badge'));
element('customer-phone').value='123';orderUrl='';
element('order-form').handlers.submit({preventDefault(){}});
assert.equal(orderUrl,'');assert.equal(element('phone-error').hidden,false);
console.log('PASS: bilingual search, category filtering, honest kitchen picks and mobile validation.');

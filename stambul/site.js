'use strict';
const byId = id => document.getElementById(id);
const form = byId('request');
const dates = byId('dates');
const guests = byId('guests');
const contact = byId('contact');
const confirmation = byId('confirmation');
const dateKey = new Date();
dates.min = new Date(dateKey.getTime() - dateKey.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
const fields = [ [dates, 'date-error'], [guests, 'guest-error'], [contact, 'contact-error'] ];
function fieldError(input, errorId, message) {
  input.toggleAttribute('aria-invalid', Boolean(message));
  if (message) input.setAttribute('aria-invalid', 'true');
  byId(errorId).textContent = message;
}
for (const [input, id] of fields) input.addEventListener('input', () => fieldError(input, id, ''));
form.addEventListener('submit', event => {
  event.preventDefault();
  const cleaned = contact.value.trim();
  const phone = /^[+\d ()-]+$/.test(cleaned) && cleaned.replace(/\D/g,'').length >= 10 && cleaned.replace(/\D/g,'').length <= 15;
  const messages = [
    !dates.value || dates.value < dates.min ? 'Выберите сегодняшнюю или будущую дату.' : '',
    !guests.value ? 'Укажите число туристов.' : '',
    !(phone || /^@[A-Za-z0-9_]{5,32}$/.test(cleaned)) ? 'Например, @demo_tourist или вымышленный номер.' : ''
  ];
  fields.forEach(([input, id], index) => fieldError(input, id, messages[index]));
  const first = messages.findIndex(Boolean);
  if (first >= 0) { fields[first][0].focus(); return; }
  const prettyDate = Intl.DateTimeFormat('ru', { dateStyle: 'long', timeZone: 'UTC' }).format(new Date(dates.value));
  byId('request-summary').textContent = 'Тюмень → Стамбул · ' + prettyDate + ' · ' + guests.selectedOptions[0].textContent + '.';
  form.reset();
  form.hidden = true;
  confirmation.hidden = false;
  byId('confirm-title').focus();
});
byId('reset').addEventListener('click', () => {
  confirmation.hidden = true;
  form.hidden = false;
  byId('request-summary').textContent = '';
  dates.focus();
});
function revealSearch(){byId('self-search').hidden=false;byId('self-link').setAttribute('aria-expanded','true');}
byId('self-link').setAttribute('aria-controls','self-search');
byId('self-link').setAttribute('aria-expanded','false');
byId('self-link').addEventListener('click',event=>{
  event.preventDefault();
  revealSearch();
  byId('search-title').focus();
  byId('self-search').scrollIntoView({block:'nearest'});
});
if(location.hash==='#self-search')revealSearch();
byId('show-examples').addEventListener('click',()=>{
  const results=byId('style').value==='water'
    ? ['Паром по Босфору и прогулка у Каракёя','Рынок Кадыкёя и набережная Мода']
    : ['Султанахмет и прогулка по старому городу','Галата, Каракёй и улица Истикляль'];
  const list=document.createElement('ul');
  for(const name of results){
    const row=document.createElement('li');
    row.textContent=name;list.append(row);
  }
  byId('examples').replaceChildren(list);
});
const places={
  bos:['Босфор','Посмотрите на панораму города с воды. Паром связывает европейский и азиатский берега Стамбула.'],
  sul:['Султанахмет','По историческому центру удобно гулять пешком: начните с площади между Айя-Софией и Голубой мечетью.'],
  gal:['Галата','Поднимитесь по улочкам от Каракёя к Галатской башне и посмотрите на крыши района сверху.']
};
const dialog=byId('place-dialog');
for(const button of document.querySelectorAll('[data-place]')) button.addEventListener('click',()=>{
  const [title,copy]=places[button.dataset.place];
  byId('place-title').textContent=title;
  byId('place-copy').textContent=copy;
  dialog.showModal();
});
byId('close').addEventListener('click',()=>dialog.close());
byId('back-to-ticket').addEventListener('click',()=>{
  dialog.close();
  byId('ticket').scrollIntoView();
  if(form.hidden)byId('confirm-title').focus({preventScroll:true});else dates.focus({preventScroll:true});
});

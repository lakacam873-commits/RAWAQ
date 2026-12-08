const tabs=document.getElementById('categoryTabs'),grid=document.getElementById('itemsGrid'),title=document.getElementById('categoryTitle'),count=document.getElementById('categoryCount'),num=document.getElementById('categoryNumber'),search=document.getElementById('search');let active=0,query='';
const total=MENU.reduce((n,c)=>n+c.items.length,0);document.getElementById('totalCount').textContent=total;
const icons=['☕','✦','◉','▣','❋','◌','●','◇','▤','♨','☕','◍','✧','❄','◉','♧','▱','▰'];
function renderTabs(){tabs.innerHTML=MENU.map((c,i)=>`<button class="cat-tab ${i===active?'active':''}" data-i="${i}">${c.cat}</button>`).join('');tabs.querySelectorAll('button').forEach(b=>b.onclick=()=>{active=+b.dataset.i;renderTabs();renderItems();});}
function renderItems(){const cat=MENU[active];title.textContent=cat.cat;num.textContent=String(active+1).padStart(2,'0');let items=cat.items.filter(x=>x[0].includes(query));count.textContent=`${items.length} صنف`;grid.innerHTML=items.length?items.map((x,i)=>`<article class="item"><span class="item-name">${x[0]}</span><span class="item-price">${x[1]} <small>EGP</small></span></article>`).join(''):'<div class="item">مفيش نتائج مطابقة للبحث.</div>';}
search.addEventListener('input',()=>{query=search.value.trim();if(query){const found=MENU.findIndex(c=>c.items.some(x=>x[0].includes(query)));if(found>=0&&found!==active){active=found;renderTabs();}}renderItems();});
document.getElementById('menuToggle').onclick=()=>document.getElementById('nav').classList.toggle('open');
document.querySelectorAll('.nav a').forEach(a=>a.addEventListener('click',()=>document.getElementById('nav').classList.remove('open')));
renderTabs();renderItems();

const products=[
{id:1,name:'Haven Signature Latte',cat:'coffee',price:269,rating:4.9,badge:'Signature',img:'https://images.unsplash.com/photo-1570968915860-54d5c301fa9f?auto=format&fit=crop&w=800&q=80',desc:'Velvety espresso, vanilla bean and caramel cream.'},
{id:2,name:'Midnight Mocha',cat:'coffee',price:289,rating:4.8,badge:'Bestseller',img:'https://images.unsplash.com/photo-1578374173705-969cbe6f2d6b?auto=format&fit=crop&w=800&q=80',desc:'Dark chocolate, double espresso and cocoa cloud.'},
{id:3,name:'Golden Caramel Brew',cat:'cold',price:279,rating:4.8,badge:'Bestseller',img:'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=800&q=80',desc:'18-hour cold brew with salted caramel cream.'},
{id:4,name:'Haven Cold Cloud',cat:'cold',price:259,rating:4.7,badge:'New',img:'https://images.unsplash.com/photo-1517701604599-bb29b565090c?auto=format&fit=crop&w=800&q=80',desc:'Smooth cold coffee crowned with vanilla cold foam.'},
{id:5,name:'Hazelnut Cappuccino',cat:'coffee',price:249,rating:4.7,badge:'Veg',img:'https://images.unsplash.com/photo-1572442388796-11668a67e53d?auto=format&fit=crop&w=800&q=80',desc:'Espresso, steamed milk and roasted hazelnut.'},
{id:6,name:'Berry Iced Tea',cat:'cold',price:199,rating:4.6,badge:'Refreshing',img:'https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=800&q=80',desc:'Black tea, mixed berries, citrus and ice.'},
{id:7,name:'Pesto Grilled Sandwich',cat:'bites',price:279,rating:4.7,badge:'Veg',img:'https://images.unsplash.com/photo-1528735602780-2552fd46c7af?auto=format&fit=crop&w=800&q=80',desc:'Pesto, grilled vegetables and melted cheese.'},
{id:8,name:'Creamy Alfredo Pasta',cat:'bites',price:349,rating:4.8,badge:'Popular',img:'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=800&q=80',desc:'Creamy parmesan sauce, herbs and garlic.'},
{id:9,name:'Avocado Croissant',cat:'breakfast',price:299,rating:4.6,badge:'Fresh',img:'https://images.unsplash.com/photo-1555507036-ab1f4038808a?auto=format&fit=crop&w=800&q=80',desc:'Flaky croissant, avocado, greens and feta.'},
{id:10,name:'Classic Tiramisu',cat:'dessert',price:299,rating:4.9,badge:'Bestseller',img:'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=800&q=80',desc:'Espresso-soaked layers, mascarpone and cocoa.'},
{id:11,name:'Biscoff Cheesecake',cat:'dessert',price:319,rating:4.8,badge:'Signature',img:'https://images.unsplash.com/photo-1565958011703-44f9829ba187?auto=format&fit=crop&w=800&q=80',desc:'Creamy cheesecake with caramel biscuit crunch.'},
{id:12,name:'Chocolate Croissant',cat:'breakfast',price:189,rating:4.6,badge:'Fresh',img:'https://images.unsplash.com/photo-1623334044303-241021148842?auto=format&fit=crop&w=800&q=80',desc:'Buttery pastry filled with dark chocolate.'}
];
let cart=JSON.parse(localStorage.getItem('brewHavenCart')||'[]');
const money=n=>'₹'+n.toLocaleString('en-IN');
function nav(){document.querySelector('.mobile-toggle')?.addEventListener('click',()=>document.querySelector('.links')?.classList.toggle('open'));document.querySelectorAll('.cart-open').forEach(b=>b.addEventListener('click',e=>{e.preventDefault();document.querySelector('.cart-drawer')?.classList.add('open');document.querySelector('.overlay')?.classList.add('show')}));document.querySelectorAll('.cart-close,.overlay').forEach(b=>b.addEventListener('click',()=>{document.querySelector('.cart-drawer')?.classList.remove('open');document.querySelector('.overlay')?.classList.remove('show')}))}
function save(){localStorage.setItem('brewHavenCart',JSON.stringify(cart));renderCart()}
function add(id){const item=cart.find(x=>x.id===id);item?item.qty++:cart.push({id,qty:1});save();document.querySelector('.cart-drawer')?.classList.add('open');document.querySelector('.overlay')?.classList.add('show')}
function change(id,d){const i=cart.find(x=>x.id===id);if(!i)return;i.qty+=d;if(i.qty<=0)cart=cart.filter(x=>x.id!==id);save()}
function renderCart(){const count=cart.reduce((a,b)=>a+b.qty,0);document.querySelectorAll('.cart-count').forEach(x=>x.textContent=count);const box=document.querySelector('.cart-items');if(!box)return;if(!cart.length)box.innerHTML='<p class="lead">Your cart is waiting for something delicious.</p>';else box.innerHTML=cart.map(c=>{const p=products.find(x=>x.id===c.id);return `<div class="cart-item"><div><b>${p.name}</b><div class="price">${money(p.price*c.qty)}</div></div><div class="qty"><button onclick="change(${p.id},-1)">−</button><span>${c.qty}</span><button onclick="change(${p.id},1)">+</button></div></div>`}).join('');const sub=cart.reduce((s,c)=>s+products.find(p=>p.id===c.id).price*c.qty,0),tax=Math.round(sub*.05);document.querySelector('.subtotal').textContent=money(sub);document.querySelector('.tax').textContent=money(tax);document.querySelector('.grand-total').textContent=money(sub+tax)}
function productCard(p){return `<article class="card product" data-cat="${p.cat}" data-name="${p.name.toLowerCase()}"><img src="${p.img}" alt="${p.name}"><div class="pad"><div class="product-top"><span class="badge">${p.badge}</span><span>★ ${p.rating}</span></div><h3>${p.name}</h3><p class="lead">${p.desc}</p><div class="product-actions"><span class="price">${money(p.price)}</span><button class="small-btn" onclick="add(${p.id})">+ Add to cart</button></div></div></article>`}
function menu(){const grid=document.querySelector('.menu-products');if(!grid)return;grid.innerHTML=products.map(productCard).join('');const search=document.querySelector('#menuSearch');const filters=document.querySelectorAll('.filter');let cat='all';function apply(){const q=(search.value||'').toLowerCase();document.querySelectorAll('.product').forEach(el=>el.style.display=((cat==='all'||el.dataset.cat===cat)&&el.dataset.name.includes(q))?'block':'none')}search.addEventListener('input',apply);filters.forEach(f=>f.addEventListener('click',()=>{filters.forEach(x=>x.classList.remove('active'));f.classList.add('active');cat=f.dataset.cat;apply()}))}
function forms(){const r=document.querySelector('#reservationForm');if(r){const d=r.querySelector('[type=date]');d.min=new Date().toISOString().split('T')[0];r.addEventListener('submit',e=>{e.preventDefault();const n=r.querySelector('.notice');const id='BH'+Math.floor(1000+Math.random()*9000);n.style.display='block';n.innerHTML=`<b>✓ Table reserved!</b><br>Reservation ${id} • ${r.date.value} at ${r.time.value} • ${r.guests.value}`;r.reset()})}const c=document.querySelector('#contactForm');if(c)c.addEventListener('submit',e=>{e.preventDefault();const n=c.querySelector('.notice');n.style.display='block';n.textContent='✓ Thanks! Your message has been received by Brew Haven.';c.reset()})}
function quiz(){let mood='',milk='';document.querySelectorAll('[data-quiz=mood]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-quiz=mood]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');mood=b.dataset.value}));document.querySelectorAll('[data-quiz=milk]').forEach(b=>b.addEventListener('click',()=>{document.querySelectorAll('[data-quiz=milk]').forEach(x=>x.classList.remove('selected'));b.classList.add('selected');milk=b.dataset.value}));document.querySelector('#findBrew')?.addEventListener('click',()=>{const r=document.querySelector('.quiz-result');if(!mood||!milk){r.style.display='block';r.textContent='Choose one flavour style and one milk preference first.';return}const pick=mood==='strong'?products[1]:mood==='sweet'?products[2]:mood==='cold'?products[3]:products[0];r.style.display='block';r.innerHTML=`<span class="eyebrow">Your Brew Haven match</span><h3>${pick.name}</h3><p>${pick.desc} ${milk==='none'?'Best enjoyed without milk.':`Try it with ${milk} milk.`}</p><b class="price">${money(pick.price)}</b>`})}
function effects(){const obs=new IntersectionObserver(es=>es.forEach(e=>e.isIntersecting&&e.target.classList.add('visible')),{threshold:.12});document.querySelectorAll('.reveal').forEach(x=>obs.observe(x));document.querySelectorAll('.gallery img').forEach(img=>img.addEventListener('click',()=>{const l=document.querySelector('.lightbox');l.querySelector('img').src=img.src;l.classList.add('show')}));document.querySelector('.lightbox')?.addEventListener('click',e=>e.currentTarget.classList.remove('show'))}
document.addEventListener('DOMContentLoaded',()=>{nav();renderCart();menu();forms();quiz();effects();cafeAI()});


// Browser-based semantic AI recommendation using Transformers.js + MiniLM embeddings.
// The model runs client-side; no API key or backend is required.
let cafeAIExtractor=null, cafeAIProductVectors=null;
const aiProfiles={
1:'hot creamy coffee, smooth espresso, vanilla, caramel, sweet, comforting, milky latte',
2:'hot strong coffee, double espresso, dark chocolate, cocoa, bold, rich, intense mocha, bittersweet',
3:'cold strong coffee, cold brew, salted caramel, smooth, bold, chilled, slightly sweet',
4:'cold creamy coffee, vanilla cold foam, smooth, chilled, light sweetness, refreshing',
5:'hot creamy coffee, espresso, steamed milk, hazelnut, nutty, cappuccino, balanced sweetness',
6:'cold non-coffee drink, black tea, berries, citrus, fruity, light, refreshing, iced tea, not creamy',
7:'savory vegetarian food, grilled sandwich, pesto, vegetables, cheese, filling snack',
8:'savory vegetarian food, creamy pasta, parmesan, garlic, herbs, rich, filling meal',
9:'savory vegetarian breakfast, flaky croissant, avocado, greens, feta, fresh, light meal',
10:'sweet coffee dessert, tiramisu, espresso, mascarpone, cocoa, creamy, rich dessert',
11:'sweet dessert, cheesecake, caramel biscuit, biscoff, creamy, crunchy, rich, no coffee required',
12:'sweet breakfast pastry, croissant, dark chocolate, buttery, baked, dessert-like snack'
};
function dot(a,b){let n=0;for(let i=0;i<a.length;i++)n+=a[i]*b[i];return n}
function aiReason(query,p){
 const q=query.toLowerCase();const hits=[];
 const tests=[['cold|iced|chilled','served cold'],['strong|bold|intense|espresso','a bolder coffee profile'],['sweet|dessert|caramel|chocolate','a sweeter flavour profile'],['creamy|milk|smooth|comfort','a creamy, smooth character'],['fruit|fruity|berry|refresh','a light, refreshing profile'],['tea|without coffee|no coffee','a non-coffee direction'],['savory|food|snack|hungry|meal','a savoury food profile']];
 tests.forEach(([pat,label])=>{if(new RegExp(pat).test(q)&&new RegExp(pat).test((aiProfiles[p.id]+' '+p.desc).toLowerCase()))hits.push(label)});
 return hits.length?`It aligns with your request through ${hits.slice(0,3).join(', ')}.`:`Its overall flavour meaning is the closest semantic match to the preference you described.`;
}
async function loadCafeAI(){
 if(cafeAIExtractor)return cafeAIExtractor;
 const status=document.querySelector('#aiStatus'),tech=status?.closest('.ai-tech');
 if(status)status.textContent='Loading semantic AI model… first use may take a moment.';tech?.classList.add('loading');
 try{
  const mod=await import('https://cdn.jsdelivr.net/npm/@xenova/transformers@2.17.2/+esm');
  mod.env.allowLocalModels=false; mod.env.useBrowserCache=true;
  cafeAIExtractor=await mod.pipeline('feature-extraction','Xenova/all-MiniLM-L6-v2',{quantized:true});
  cafeAIProductVectors=[];
  for(const p of products){const out=await cafeAIExtractor(`${p.name}. ${p.desc}. ${aiProfiles[p.id]}`,{pooling:'mean',normalize:true});cafeAIProductVectors.push(Array.from(out.data))}
  tech?.classList.remove('loading');tech?.classList.add('ready');if(status)status.textContent='AI model ready • semantic matching is running in your browser.';
  return cafeAIExtractor;
 }catch(err){
  tech?.classList.remove('loading');tech?.classList.add('error');if(status)status.textContent='AI model could not load. Check your internet connection and try again.';throw err;
 }
}
function cafeAI(){
 const input=document.querySelector('#aiPreference'),btn=document.querySelector('#askCafeAI'),result=document.querySelector('#aiResult');if(!input||!btn||!result)return;
 document.querySelectorAll('[data-ai-sample]').forEach(b=>b.addEventListener('click',()=>{input.value=b.dataset.aiSample;input.focus()}));
 btn.addEventListener('click',async()=>{
  const query=input.value.trim();
  if(query.length<5){result.classList.add('show');result.innerHTML='<b>Tell me a little more.</b><p class="lead">Describe a flavour, temperature or mood — but please do not enter personal information.</p>';return}
  btn.disabled=true;result.classList.add('show');result.innerHTML='<span class="ai-loader"></span>Understanding your preference and comparing it with the menu…';
  try{
   const extractor=await loadCafeAI();const out=await extractor(query,{pooling:'mean',normalize:true});const qv=Array.from(out.data);
   let best=0,score=-Infinity;for(let i=0;i<cafeAIProductVectors.length;i++){const s=dot(qv,cafeAIProductVectors[i]);if(s>score){score=s;best=i}}
   const p=products[best],confidence=Math.max(62,Math.min(96,Math.round(55+score*45)));
   result.innerHTML=`<span class="eyebrow">AI semantic match • ${confidence}% fit</span><h3>${p.name}</h3><p>${p.desc}</p><p class="match">Why this match?</p><p class="lead">${aiReason(query,p)}</p><div class="ai-result-actions"><b class="price">${money(p.price)}</b><button class="small-btn" onclick="add(${p.id})">+ Add recommendation to cart</button></div>`;
  }catch(e){result.innerHTML='<b>AI is temporarily unavailable.</b><p class="lead">The browser model could not load. Please check your internet connection and try again.</p>'}
  finally{btn.disabled=false}
 });
}

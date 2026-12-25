const WA="https://wa.me/916304507153?text=",HELLO="Hello VIYAN, I am interested in your personalised gifts. Please share the details.";
const wa=m=>WA+encodeURIComponent(m),$=s=>document.querySelector(s),price=p=>p.price?"₹"+p.price:"Contact for Price";
const get=()=>{try{return JSON.parse(localStorage.cart)||[]}catch{return[]}},save=c=>{try{localStorage.cart=JSON.stringify(c)}catch{}};
const pic=p=>p.image?`<img class="pic" src="${p.image}" alt="${p.name}" loading="lazy">`:`<div class="pic mono"><span>V</span><small>Photo on request</small></div>`;
const ask=n=>wa(`Hello VIYAN, I would like to enquire about ${n}. Please share the details.`);
const card=p=>`<article class="card"><a href="product.html?id=${p.id}">${pic(p)}</a><h3>${p.name}</h3><p>${p.desc}</p><b>${price(p)}</b><div><a class="btn" href="product.html?id=${p.id}">Customise</a><a class="btn line" href="${ask(p.name)}">Enquire</a></div></article>`;
const nav=[["index","Home"],["shop","Shop"],["corporate","Corporate Gifts"],["occasions","Occasions"],["about","About"],["contact","Contact"],["cart","Cart"]];
document.body.insertAdjacentHTML("afterbegin",`<div class="top">New Year 2027 and Sankranti gifting: bulk enquiries open on WhatsApp 6304507153</div><header><a class="logo" href="index.html">VIYAN<small>Personalised Gifts</small></a>${nav.map(([u,n])=>`<a href="${u}.html">${n}${u=="cart"?` (${get().length})`:""}</a>`).join("")}</header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><div><h3>VIYAN</h3><p>Personalised Gifts<br>Make Every Moment Special.</p></div><div><h4>Explore</h4>${nav.map(([u,n])=>`<a href="${u}.html">${n}</a>`).join("")}</div><div><h4>Connect</h4><a href="tel:+916304507153">6304507153</a><a href="${wa(HELLO)}">WhatsApp</a><a href="https://instagram.com/viya_n009">Instagram @viya_n009</a></div></footer><div class="float"><a href="${wa(HELLO)}">Chat</a><a href="${wa("Hello VIYAN, I would like to place an order.")}">Order</a></div>`);
if($("#cats"))$("#cats").innerHTML=CATS.map(c=>`<a href="shop.html?cat=${encodeURIComponent(c)}">${c}</a>`).join("");
if($("#featured"))$("#featured").innerHTML=PRODUCTS.filter(p=>p.featured).map(card).join("");
const q=new URLSearchParams(location.search);
if($("#list")){$("#cat").innerHTML="<option value=''>All categories</option>"+CATS.map(c=>`<option>${c}</option>`).join("");$("#cat").value=q.get("cat")||"";
const show=()=>{const s=$("#search").value.toLowerCase(),c=$("#cat").value;$("#list").innerHTML=PRODUCTS.filter(p=>(!c||p.category==c)&&(p.name+p.desc+p.category).toLowerCase().includes(s)).map(card).join("")||"<p>No match. Try another word or message us on WhatsApp.</p>"};
$("#search").oninput=$("#cat").onchange=show;show()}
if($("#detail")){const p=PRODUCTS.find(x=>x.id==q.get("id"))||PRODUCTS[0];document.title=p.name+" | VIYAN Personalised Gifts";
$("#detail").innerHTML=`${pic(p)}<h1>${p.name}</h1><p>${p.desc}</p><h3>${price(p)}</h3><form id="add"><input name="nm" placeholder="Name to print"><input name="colour" placeholder="Colour"><textarea name="msg" placeholder="Message"></textarea><label><input type="checkbox" name="logo" style="width:auto"> Add my logo (I will send it on WhatsApp)</label><label>Quantity<input name="qty" type="number" min="1" value="1" required></label><button class="btn">Add to cart</button></form>`;
$("#add").onsubmit=e=>{e.preventDefault();const f=Object.fromEntries(new FormData(e.target));save([...get(),{id:p.id,...f}]);location.href="cart.html"};
const l=document.createElement("script");l.type="application/ld+json";l.text=JSON.stringify({"@context":"https://schema.org","@type":"Product",name:p.name,description:p.desc,brand:{"@type":"Brand",name:"VIYAN"},...(p.price&&{offers:{"@type":"Offer",price:p.price,priceCurrency:"INR"}})});document.head.append(l)}
if($("#cart")){const items=get().filter(i=>PRODUCTS.some(p=>p.id==i.id));
const line=i=>{const p=PRODUCTS.find(x=>x.id==i.id);return`${p.name} x ${i.qty} (${price(p)})`+[["Name",i.nm],["Colour",i.colour],["Message",i.msg],["Logo",i.logo&&"will send"]].filter(x=>x[1]).map(x=>`, ${x[0]}: ${x[1]}`).join("")};
const esc=s=>s.replace(/</g,"&lt;");
$("#cart").innerHTML=items.length?items.map((i,n)=>`<p>${esc(line(i))} <button class="btn" data-n="${n}">Remove</button></p>`).join("")+`<a class="btn" href="${wa("Hello VIYAN, I would like to order:\n"+items.map(line).join("\n"))}">Order on WhatsApp</a>`:`<p>Your cart is empty. <a href="shop.html">Browse gifts</a></p>`;
$("#cart").onclick=e=>{if(e.target.dataset.n){items.splice(e.target.dataset.n,1);save(items);location.reload()}}}
document.querySelectorAll("form[data-wa]").forEach(f=>f.onsubmit=e=>{e.preventDefault();location.href=wa(f.dataset.wa+"\n"+[...new FormData(f)].map(([k,v])=>k+": "+v).join("\n"))});
if($("#collections"))$("#collections").innerHTML=CATS.map(c=>{const p=PRODUCTS.find(x=>x.category==c&&x.image)||PRODUCTS.find(x=>x.category==c);return`<a class="tile" href="shop.html?cat=${encodeURIComponent(c)}">${pic({...p,name:c})}<b>${c}</b></a>`}).join("");
if($("#reviews")&&TESTIMONIALS.length)$("#reviews").innerHTML="<h2>From our customers</h2><div class='grid'>"+TESTIMONIALS.map(t=>`<blockquote>${t.text}<br><b>${t.name}</b></blockquote>`).join("")+"</div>";
if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches){const o=new IntersectionObserver(es=>es.forEach(e=>{if(e.isIntersecting){e.target.classList.add("in");o.unobserve(e.target)}}),{threshold:.05});document.querySelectorAll("main section").forEach(s=>{s.classList.add("reveal");o.observe(s)})}

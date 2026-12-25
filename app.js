const WA="https://wa.me/916304507153?text=",HELLO="Hello VIYAN, I am interested in your personalised gifts. Please share the details.";
const wa=m=>WA+encodeURIComponent(m),$=s=>document.querySelector(s),price=p=>p.price?"₹"+p.price:"Contact for Price";
const get=()=>{try{return JSON.parse(localStorage.cart)||[]}catch{return[]}},save=c=>{try{localStorage.cart=JSON.stringify(c)}catch{}};
const pic=p=>p.image?`<img class="pic" src="${p.image}" alt="${p.name}" loading="lazy">`:`<div class="pic">${p.icon}</div>`;
const card=p=>`<article class="card">${pic(p)}<h3>${p.name}</h3><p>${price(p)}</p><a class="btn" href="product.html?id=${p.id}">Customise</a></article>`;
const nav=[["index","Home"],["shop","Shop"],["corporate","Corporate"],["occasions","Occasions"],["about","About"],["contact","Contact"],["cart","Cart"]];
document.body.insertAdjacentHTML("afterbegin",`<div class="top">New Year 2027 and Sankranti gifting: bulk enquiries open on WhatsApp 6304507153</div><header><a class="logo" href="index.html">VIYAN</a>${nav.map(([u,n])=>`<a href="${u}.html">${n}${u=="cart"?` (${get().length})`:""}</a>`).join("")}</header>`);
document.body.insertAdjacentHTML("beforeend",`<footer><p>VIYAN – Personalised Gifts. Make Every Moment Special.</p><p>Phone / WhatsApp: <a href="tel:+916304507153">6304507153</a></p><p>Instagram: <a href="https://instagram.com/viya_n009">@viya_n009</a></p></footer><a class="btn float" href="${wa(HELLO)}">WhatsApp us</a>`);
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

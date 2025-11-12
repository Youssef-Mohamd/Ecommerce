const products = [
  {id:1,name:"Classic White T-Shirt",price:25,image:"images/Essential oversize.webp"},
  {id:2,name:"Oversize",price:70,image:"images/essential.jpg"},
  {id:3,name:"Gray Hoodie",price:55,image:"images/gray.webp"},
  {id:4,name:" Basic Hoodie",price:65,image:"images/hg.webp"},
  {id:5,name:"Men's  Shirt",price:45,image:"images/hoody.jpg"},
  {id:6,name:"Sleeve Pocket",price:120,image:"images/kk.webp"},
  {id:7,name:" BROOKLYN",price:80,image:"images/ll.jpg"},
  {id:8,name:"Raund ",price:20,image:"images/men-hoodie.webp"},
  
];
let cart=[];

function showSection(id){
  document.querySelectorAll('section').forEach(s=>s.classList.remove('active'));
  document.getElementById(id).classList.add('active');
  if(id==='cart') renderCart();
}

const grid=document.getElementById('productsGrid');
const toast=document.getElementById('toast');

products.forEach(p=>{
  const card=document.createElement('div');
  card.className='card';
  card.innerHTML=`
    <img src="${p.image}" alt="${p.name}">
    <div class="info">
      <h3>${p.name}</h3>
      <p>$${p.price}</p>
      <button onclick="addToCart(${p.id})">Add to Cart</button>
    </div>
  `;
  grid.appendChild(card);
});

function addToCart(id){
  const product=products.find(p=>p.id===id);
  const exist=cart.find(i=>i.id===id);
  if(exist) exist.qty+=1; else cart.push({...product,qty:1});
  toast.classList.add('show');
  setTimeout(()=>toast.classList.remove('show'),1500);
}

function renderCart(){
  const body=document.querySelector('#cartTable tbody');
  body.innerHTML='';
  let total=0;
  cart.forEach((item,i)=>{
    const subtotal=item.price*item.qty;
    total+=subtotal;
    const row=document.createElement('tr');
    row.innerHTML=`
      <td>${item.name}</td>
      <td>$${item.price}</td>
      <td><input type="number" min="1" value="${item.qty}" onchange="updateQty(${i},this.value)"></td>
      <td>$${subtotal}</td>
      <td><button onclick="removeItem(${i})">X</button></td>
    `;
    body.appendChild(row);
  });
  document.getElementById('total').textContent=`Total: $${total}`;
}
function updateQty(i,val){cart[i].qty=parseInt(val);renderCart();}
function removeItem(i){cart.splice(i,1);renderCart();}
function checkout(){
  if(cart.length===0){alert('Cart is empty!');return;}
  const body=document.querySelector('#orderTable tbody');
  body.innerHTML='';
  let total=0;
  cart.forEach(i=>{
    const sub=i.price*i.qty;
    total+=sub;
    const tr=document.createElement('tr');
    tr.innerHTML=`<td>${i.name}</td><td>${i.qty}</td><td>$${sub}</td>`;
    body.appendChild(tr);
  });
  document.getElementById('totalConfirm').textContent=`Total: $${total}`;
  cart=[];
  showSection('confirmation');
}

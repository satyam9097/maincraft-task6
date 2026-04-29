let cart = JSON.parse(localStorage.getItem("cart")) || [];
let wishlist = JSON.parse(localStorage.getItem("wishlist")) || [];

let currentPage = 1;
let perPage = 6;
let filtered = [...products];

function updateCartCount(){
document.getElementById("cartCount").innerText = cart.length;
}

function display(){
let start = (currentPage-1)*perPage;
let end = start + perPage;

let data = filtered.slice(start,end);

let html = "";

data.forEach(p=>{
html += `
<div class="card">
<img src="${p.img}">
<h3>${p.name}</h3>
<p>₹${p.price}</p>

<button onclick="addCart(${p.id})">Add to Cart</button>
<button onclick="addWishlist(${p.id})">❤️</button>

</div>
`;
});

document.getElementById("productList").innerHTML = html;

setupPagination();
updateCartCount();
}

function setupPagination(){
let total = Math.ceil(filtered.length/perPage);
let btn = "";

for(let i=1;i<=total;i++){
btn += `<button onclick="changePage(${i})">${i}</button>`;
}

document.getElementById("pagination").innerHTML = btn;
}

function changePage(p){
currentPage = p;
display();
}

function search(){
let val = document.getElementById("search").value.toLowerCase();

filtered = products.filter(p =>
p.name.toLowerCase().includes(val)
);

currentPage = 1;
display();
}

function addCart(id){
let item = products.find(p=>p.id===id);

let exist = cart.find(p=>p.id===id);

if(exist){
exist.qty += 1;
}else{
cart.push({...item, qty:1});
}

localStorage.setItem("cart", JSON.stringify(cart));
updateCartCount();
}

function addWishlist(id){
let item = products.find(p=>p.id===id);

wishlist.push(item);
localStorage.setItem("wishlist", JSON.stringify(wishlist));

alert("Added to wishlist");
}

display();
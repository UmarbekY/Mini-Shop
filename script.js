const products = [
    { id:1, name:"iPhone", price:900, category:"phones", image:"photos/iphone-card.jpg"},
    { id:2, name:"Laptop", price:1500, category:"laptops", image:"photos/Laptop.webp"},
    { id:3, name:"Headphones", price:120, category:"headphones", image:"photos/appleheadphones.webp"}
];

const productContainer = document.getElementById("products");
const cartItems = document.getElementById("cartItems");
const total = document.getElementById("total");
const cartCount = document.getElementById("cartCount");

let cart = [];

function renderProducts(){

    productContainer.innerHTML = products.map(p => `
        <div class="card">

            <img src="${p.image}" alt="${p.name}" class="card-img product-${p.id}">

            <h3>${p.name}</h3>
            <p>$${p.price}</p>

            <button onclick="addToCart(${p.id})" id="addBtn">
                Add
            </button>
        </div>
    `).join("");
}

window.addToCart = function(id){
    const product = products.find(p=>p.id===id);
    cart.push(product);

    updateCart();

}

function updateCart(){

    cartItems.innerHTML = cart.map((item,index)=>`
        <div style="display:flex;gap:10px;">
            <span>${item.name}</span>
            <span>$${item.price}</span>

            <button onclick="removeItem(${index})"
                    style="background:red;color:white;padding:1px;border:none;height:20px;">
                Remove
            </button>

        </div>
    `).join("");

    const totalEl = cart.reduce((sum,i)=> sum+i.price,0);
    total.textContent = totalEl;
    cartCount.textContent = cart.length;
}


window.removeItem = function(index){

    cart.splice(index,1);

    updateCart();

}

renderProducts();

function clearCart(){
    cart = [];
    updateCart();
}
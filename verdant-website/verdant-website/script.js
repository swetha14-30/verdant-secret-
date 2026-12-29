// VERDANT - THE SECRET GARDEN
const products = [
  {id:1,name:"Monstera Deliciosa",price:899},
  {id:2,name:"Areca Palm",price:1199},
  {id:3,name:"Snake Plant",price:699},
  {id:4,name:"Emerald Fern",price:549}
];
let cart = [];

// Mobile navigation
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.getElementById("navLinks");
menuBtn.addEventListener("click",()=>navLinks.classList.toggle("show"));
document.querySelectorAll(".nav-links a").forEach(link=>{
  link.addEventListener("click",()=>navLinks.classList.remove("show"));
});

// Product filtering
const filterButtons = document.querySelectorAll(".filter-btn");
const productCards = document.querySelectorAll(".product-card");
filterButtons.forEach(button=>{
  button.addEventListener("click",()=>{
    filterButtons.forEach(btn=>btn.classList.remove("active"));
    button.classList.add("active");
    const filter = button.dataset.filter;
    productCards.forEach(card=>{
      const categories = card.dataset.category.split(" ");
      card.classList.toggle("hidden",filter!=="all"&&!categories.includes(filter));
    });
  });
});

// Cart
const cartCount = document.getElementById("cartCount");
const cartItems = document.getElementById("cartItems");
const cartTotal = document.getElementById("cartTotal");

document.querySelectorAll(".quick-add").forEach(button=>{
  button.addEventListener("click",()=>{
    const product = products.find(item=>item.id===Number(button.dataset.id));
    if(!product)return;
    const existing = cart.find(item=>item.id===product.id);
    if(existing)existing.quantity++;
    else cart.push({...product,quantity:1});
    updateCart();
    button.textContent="✓";
    setTimeout(()=>button.textContent="+",700);
  });
});

function updateCart(){
  cartCount.textContent=cart.reduce((sum,item)=>sum+item.quantity,0);
  const total=cart.reduce((sum,item)=>sum+item.price*item.quantity,0);
  cartTotal.textContent="₹"+total.toLocaleString("en-IN");
  if(!cart.length){
    cartItems.innerHTML='<p class="empty-cart">Your bag is waiting to grow. ✿</p>';
    return;
  }
  cartItems.replaceChildren();
  cart.forEach(item=>{
    const row=document.createElement("div");
    row.className="cart-item";
    const details=document.createElement("div");
    const name=document.createElement("strong");
    name.textContent=item.name;
    const quantity=document.createElement("p");
    quantity.textContent=`₹${item.price.toLocaleString("en-IN")} × ${item.quantity}`;
    details.append(name,quantity);
    const remove=document.createElement("button");
    remove.type="button";
    remove.textContent="Remove";
    remove.addEventListener("click",()=>removeFromCart(item.id));
    row.append(details,remove);
    cartItems.append(row);
  });
}

function removeFromCart(id){
  const item=cart.find(product=>product.id===id);
  if(!item)return;
  item.quantity--;
  if(item.quantity<=0)cart=cart.filter(product=>product.id!==id);
  updateCart();
}

// Cart panel
const cartOverlay=document.getElementById("cartOverlay");
document.getElementById("cartButton").addEventListener("click",()=>cartOverlay.classList.add("open"));
document.getElementById("closeCart").addEventListener("click",()=>cartOverlay.classList.remove("open"));
cartOverlay.addEventListener("click",event=>{
  if(event.target===cartOverlay)cartOverlay.classList.remove("open");
});
document.addEventListener("keydown",event=>{
  if(event.key==="Escape")cartOverlay.classList.remove("open");
});

// Demo checkout - connect a payment provider for real orders.
document.getElementById("checkoutBtn").addEventListener("click",()=>{
  alert(cart.length
    ?"Thank you for choosing VERDANT! 🌿 Your cart is ready. Connect a payment gateway to enable real checkout."
    :"Your garden bag is empty! Add a plant first. 🌱");
});

// Demo newsletter - connect a backend/email service to store subscriptions.
document.getElementById("newsletterForm").addEventListener("submit",event=>{
  event.preventDefault();
  const email=document.getElementById("emailInput").value.trim();
  if(!email)return;
  document.getElementById("newsletterMessage").textContent="Welcome to our little garden! 🌱";
  event.currentTarget.reset();
});

// Reveal animations
if("IntersectionObserver" in window){
  const observer=new IntersectionObserver(entries=>{
    entries.forEach(entry=>{
      if(entry.isIntersecting){
        entry.target.animate(
          [{opacity:0,transform:"translateY(30px)"},{opacity:1,transform:"translateY(0)"}],
          {duration:700,easing:"ease-out",fill:"forwards"}
        );
        observer.unobserve(entry.target);
      }
    });
  },{threshold:0.12});
  document.querySelectorAll(".product-card,.about-content,.benefit").forEach(el=>observer.observe(el));
}
console.log("VERDANT Garden successfully loaded! 🌿");

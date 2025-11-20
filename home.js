// Product list
const products = [
 { id: 1, name: "billiard stick", price: 96 },
 { id: 2, name: "billiard table", price: 601 },
 { id: 3, name: "billiard chalk", price: 25 },
 { id: 4, name: "Crystals(70g)", price: 70 },
 { id: 5, name: "rainbow candy(1 piece)", price: 50 },
 { id: 6, name: "man utd bottle", price: 70},
 { id: 7, name: "Eugénie de Montijo's crown", price: 3 },
  { id: 7, name: "human testicles(fresh)", price: 28000 },
];



let cart = JSON.parse(localStorage.getItem("cart")) || [];
updateCartCount();


// Add to cart button
document.querySelectorAll(".add-to-cart").forEach((button, home) => {
 button.addEventListener("click", () => {
   const product = products[home];
                                                                                                                                                                                                                                                                                                                                
   // check if already in cart
   let existing = cart.find(item => item.id === product.id);
   if (existing) {
     existing.quantity += 1;
   } else {
     cart.push({ ...product, quantity: 1 });
   }


   localStorage.setItem("cart", JSON.stringify(cart));
   updateCartCount();
   alert(`${product.name} added to cart!`);
 });
});


function updateCartCount() {
 document.getElementById("cart-count").textContent = cart.reduce((sum, item) => sum + item.quantity, 0);
}


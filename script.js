document.addEventListener("DOMContentLoaded", () => {
  const products = [
    { id: 1, name: "Product 1", price: 29.99 },
    { id: 2, name: "Product 2", price: 19.99 },
    { id: 3, name: "Product 3", price: 59.999 },
    { id: 4, name: "Product 4", price: 45.869 },
    { id: 5, name: "Product 5", price: 35.339 },
  ];

  let cart = JSON.parse(localStorage.getItem("shoppingCart")) || [];

  const productList = document.getElementById("product-list");
  const cartItems = document.getElementById("cart-items");
  const emptyCartMessage = document.getElementById("empty-cart");
  const cartTotalMessage = document.getElementById("cart-total");
  const totalPriceDisplay = document.getElementById("total-price");
  const checkOutBtn = document.getElementById("checkout-btn");

  products.forEach((product) => {
    const productDiv = document.createElement("div");
    productDiv.classList.add("product");
    productDiv.innerHTML = `
    <span>${product.name} - $${product.price.toFixed(2)}</span>
    <button data-id="${product.id}">Add to cart</button>
    `;
    productList.appendChild(productDiv);
  });

  productList.addEventListener("click", (e) => {
    if (e.target.tagName === "BUTTON") {
      const productId = parseInt(e.target.getAttribute("data-id"));
      const product = products.find((p) => p.id === productId);
      addToCart(product);
    }
  });

  function addToCart(product) {
    cart.push(product);
    saveToLocalStorage();
    renderCart();
  }

  function renderCart() {
    cartItems.innerText = "";
    let totalPrice = 0;

    if (cart.length > 0) {
      emptyCartMessage.classList.add("hidden");
      cartTotalMessage.classList.remove("hidden");
      cart.forEach((item, index) => {
        totalPrice += item.price;
        const cartItem = document.createElement("div");
        cartItem.innerHTML = `
        ${item.name} - $${item.price.toFixed(2)}
        <button data-id2=${item.id}> Remove </button>
        `;
        // cartItems.appendChild(cartItem);
        // totalPriceDisplay.textContent = `${totalPrice.toFixed(2)}`;
          const removeBtn=cartItem.querySelector('button')
          removeBtn.addEventListener('click',(e)=>{
          const removeBtnId=(parseInt(e.target.getAttribute('data-id2'))) 
          const removeItem = cart.find(item => item.id === removeBtnId);
           console.log(removeItem);
          
          if (removeItem) {
          cart = cart.filter(item => item !== removeItem);
          saveToLocalStorage()
              renderCart();
      }
          
        })
         cartItems.appendChild(cartItem);
      });
      totalPriceDisplay.textContent = `$${totalPrice.toFixed(2)}`;
     
    } else {
      emptyCartMessage.classList.remove("hidden");
      totalPriceDisplay.textContent = `$0.00`;
    }
  }

  function saveToLocalStorage(){
    localStorage.setItem("shoppingCart", JSON.stringify(cart));
  }

  checkOutBtn.addEventListener("click", () => {
    cart.length = 0;
    saveToLocalStorage();
    alert("Checkout successfully");
    renderCart();
  });
  renderCart()
});

const selectTabs = document.querySelectorAll(".tab")
const pizzaCategory = document.querySelectorAll(".category")

// console.log(pizzaCategory)

for(let tab of selectTabs){
    if(tab.textContent.toLocaleLowerCase()==="chicken pizza"){
        tab.classList.add("active")
    }
}
//////////////////////////////////
for(let category of pizzaCategory){
    if(category.classList.contains("chicken")){
        category.style.display = "flex"
    }else{
        category.style.display = "none"
    }
}
////////////////////////////////////
for(let tab of selectTabs){
    tab.addEventListener("click", ()=>{

        for(let tab of selectTabs){
            if(tab.classList.contains("active")){
                tab.classList.remove("active")
            }
        }
    
        tab.classList.add("active")
        if(tab.textContent.toLowerCase()==="chicken pizza"){
            for(let category of pizzaCategory){
                if(category.classList.contains("chicken")){
                    category.style.display = "flex"
                }else{
                    category.style.display = "none"
                }
            }
        }
        else if(tab.textContent.toLowerCase()==="pepperoni")
            for(let category of pizzaCategory){
                if(category.classList.contains("pepperoni")){
                    category.style.display = "flex"
                }else{
                    category.style.display = "none"
                }
            }
            else if(tab.textContent.toLowerCase()==="margherita")
            for(let category of pizzaCategory){
                if(category.classList.contains("margherita")){
                    category.style.display = "flex"
                }else{
                    category.style.display = "none"
                }
            }
            else if(tab.textContent.toLowerCase()==="hawaiian")
            for(let category of pizzaCategory){
                if(category.classList.contains("hawaiian")){
                    category.style.display = "flex"
                }else{
                    category.style.display = "none"
                }
            }
            else if(tab.textContent.toLowerCase()==="meat lover's pizza")
            for(let category of pizzaCategory){
                if(category.classList.contains("meatloverspizza")){
                    category.style.display = "flex"
                }else{
                    category.style.display = "none"
                }
            }
    })
}
// //////HERE
// const cartIcon = document.querySelector(".icon");
// const cartContainer = document.querySelector(".cart-container");
// const cartButtons = document.querySelectorAll(".btn");
// const cartItems = []
// const cartCounter = document.querySelector(".cartCount")


// cartIcon.addEventListener("click", () => {
//   cartContainer.classList.toggle("show-cart");
// });

// for (let button of cartButtons) {
//   button.addEventListener("click", function (e) {
    
//     const pizzaImage = e.target.closest(".card").querySelector("img").src;
//     const pizzaName = e.target.parentElement.children[0].textContent;
//     const pizzaPrice = e.target.parentElement.children[2].textContent;

//     const newPriceStr = pizzaPrice.slice(5);
//     const newPrice = parseInt(newPriceStr);
//     console.log(newPrice);

//     console.log(pizzaImage);
//     console.log(pizzaName);
//     console.log(pizzaPrice);
//     if (button.textContent.toLowerCase() === "add to cart") {
//         const item = {
//             image:pizzaImage,
//             price:newPrice,
//             name:pizzaName
//         }
//         cartItems.push(item)
//         cartCounter.textContent = cartItems.length
//         console.log(cartItems)
//         // console.log(item)

//       button.textContent = "Remove from cart";
//       button.style.backgroundColor = "red";

//       updateCartContainer()
//       //////////////////////////////////////////////


//     }
//      else {
//       button.textContent = "add to cart";
//       button.style.backgroundColor = "black";
// // removing items from cart
//       let indexToRemove = cartItems.findIndex((pizzaObj)=>{
//         return pizzaObj.name === pizzaName
//       })

//       cartItems.splice(indexToRemove,1)
//       cartCounter.textContent = cartItems.length

//       updateCartContainer()
//     }

//   });
// }
// //!!!
// function updateCartContainer(){
//   cartContainer.innerHTML = ""
//   cartItems.map((cartItem)=>{
    
//       const cartItemRow = document.createElement('div')
//       cartItemRow.classList.add('car-titem')
//       cartItemRow.innerHTML = `
      

//       <img src = ${cartItem.image} alt="img" width="40px"/>
//       <div>${cartItem.name}</div>
//       <div>Ksh. ${cartItem.price}</div>
//       <div class="quantity">
//             <p class='decreement'>-</p>
//             <p>1</p>
//             <p class='increement'>+</p>
//           </div>
//       <div>Ksh. ${cartItem.price}</div>
//       `
//       //select class with class select all elem in e~ class
//       //1.use reduce method, loop arra
//       //2.declare variable and initialize with zero
//       cartContainer.appendChild(cartItemRow)
  
//   })

//   const totalContainer = document.createElement('div')
//   totalContainer.classList.add('total-container')
//   totalContainer.innerHTML = `
//      <h3>Total:Ksh. <span class='total'>3000</span></h3>
// `
// cartContainer.appendChild(totalContainer)
//   }
  
//   cartContainer.addEventListener(('click'), (e)=>{
//     if(e.target.classList.contains('increement')){

//       let itemquantity = e.target.previousElementSibling
//       itemquantity.textContent++

//       updatePrice()
//     }
//     else if(
//       e.target.classList.contains('decreement')){
//         const itemquantity = e.target.nextElementSibling
//         if(itemquantity.textContent > 1){
//           itemquantity.textContent--
//         }
//       }
    
//       updatePrice()

//   })

//   function updatePrice(){
//     const allCartItems = document.querySelectorAll('.car-titem')
//     for(let item of allCartItems){
//       //replacing `Ksh. at index 2`
//       const itemPrice = parseInt(item.children[2].textContent.replace('Ksh. ', ''))
//       console.log(itemPrice)
//       const quantity = parseInt(item.children[3].children[1].textContent)
//       const itemTotal = item.children[4]
//       const subTotal = itemPrice * quantity
//       itemTotal.textContent = `Ksh. ${subTotal}`
      
//     }
//   }

//   //////////////////////HERE
//   function updateCartContainer(){
//   cartContainer.innerHTML = "";
  
//   cartItems.map((cartItem)=>{
//     const cartItemRow = document.createElement('div');
//     cartItemRow.classList.add('car-titem');
//     cartItemRow.innerHTML = `
//       <img src="${cartItem.image}" alt="img" width="40px"/>
//       <div>${cartItem.name}</div>
//       <div>Ksh. ${cartItem.price}</div>
//       <div class="quantity">
//         <p class='decreement'>-</p>
//         <p>1</p>
//         <p class='increement'>+</p>
//       </div>
//       <div class="item-total">Ksh. ${cartItem.price}</div>
//     `;
    
//     cartContainer.appendChild(cartItemRow);
//   });

//   // Add total container at the bottom
//   const totalContainer = document.createElement('div');
//   totalContainer.classList.add('total-container');
//   totalContainer.innerHTML = `
//     <h3>Total: Ksh. <span class='total'>0</span></h3>
//   `;
//   cartContainer.appendChild(totalContainer);

//   // Initial calculation
//   updatePrice();
// }

// cartContainer.addEventListener('click', (e)=>{
//   if(e.target.classList.contains('increement')){
//     let itemquantity = e.target.previousElementSibling;
//     itemquantity.textContent++;
//     updatePrice();
//   }
//   else if(e.target.classList.contains('decreement')){
//     const itemquantity = e.target.nextElementSibling;
//     if(itemquantity.textContent > 1){
//       itemquantity.textContent--;
//     }
//     updatePrice();
//   }
// });

// function updatePrice(){
//   const allCartItems = document.querySelectorAll('.car-titem');
//   let grandTotal = 0;

//   for(let item of allCartItems){
//     const itemPrice = parseInt(item.children[2].textContent.replace('Ksh. ', ''));
//     const quantity = parseInt(item.children[3].children[1].textContent);
//     const itemTotal = item.querySelector('.item-total');
//     const subTotal = itemPrice * quantity;

//     itemTotal.textContent = `Ksh. ${subTotal}`;
//     grandTotal += subTotal;
//   }

//   // Update grand total
//   const totalElement = document.querySelector('.total');
//   if(totalElement){
//     totalElement.textContent = grandTotal;
//   }
// }

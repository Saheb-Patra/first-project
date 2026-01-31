import products from "./api/products.json";
import { getCardFromLs } from "./getCardFromLs";
import { priceandquantity } from "./priceandquantity";
import { removeproduct } from "./removeproduct";
import { increment } from "./increment";
import { updateTheValue } from "./updateTheValue";




let cardproduct = getCardFromLs();
let filltermethod = products.filter((currprod) => {
  return cardproduct.some((curr)=> curr.id===currprod.id);  
});
// console.log(filltermethod);
const showtheprodeuct=()=>{
    const productContainer = document.querySelector("#productCartContainer");
const productTemplate = document.querySelector("#productCartTemplate");
filltermethod.forEach((currele)=>{
const { brand, category, description, id, image, name, price, stock } =
      currele;
        const productClone = document.importNode(productCartTemplate.content, true);
        let exiting=priceandquantity(id,price);
        console.log(exiting);   
    productClone.querySelector("#cardValue").setAttribute("id", `card${id}`);
    productClone.querySelector(".category").textContent = category;
    productClone.querySelector(".productName").textContent = name;
    productClone.querySelector(".productImage").src = image;
    productClone.querySelector(".productPrice").textContent = exiting.price;
    productClone.querySelector(".productQuantity").textContent = exiting.quantity;
  
     productClone
          .querySelector(".add-to-cart-button")
          .addEventListener("click", (event) => {
            removeproduct( id);
          });
            productClone
                .querySelector(".stockElement")
                .addEventListener("click", (event) => {
                  increment(event, id, stock,price);
                });
    productContainer.append(productClone);

    
})
};
showtheprodeuct();
updateTheValue();
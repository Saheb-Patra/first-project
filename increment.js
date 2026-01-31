
import { getCardFromLs } from "./getCardFromLs";
import { updateTheValue } from "./updateTheValue";

export const increment=(event,id,stock,price)=>{
  const currentCardElement = document.querySelector(`#card${id}`);
    const productQuantity=currentCardElement.querySelector(".productQuantity");
    const productPrice=currentCardElement.querySelector(".productPrice");
        const addLocal = getCardFromLs();
        let exitingproduct=addLocal.find((curr)=> curr.id===id)
        let quantity=1;
        let localprice=0;
    
        if(exitingproduct){
quantity=exitingproduct.quantity;
localprice=exitingproduct.price;
// console.log(localprice);
// console.log(exitingproduct.price);



// console.log(quantity)
        }else{
          localprice=price;
          price=price;
        }
        if(event.target.className==="cartIncrement"){
        if(quantity<stock){
            quantity++;
        }
        else {if(quantity===stock){
            quantity=stock;
            localprice=stock * price;
        }
        }
      }
      
        
    
    if(event.target.className==="cartDecrement"){
    if(quantity>1){
        quantity--;
    }
}
console.log(quantity)
console.log(price);


localprice=quantity*price;
localprice=Number(localprice.toFixed(2));

 let update={id,price:localprice,quantity};
    update=addLocal.map((currpod)=>{
return (currpod.id===id)?update:currpod;
    });
    localStorage.setItem("cardproduct", JSON.stringify(update));




  
  productQuantity.innerText = quantity;
  productPrice.innerText = localprice;
    
  
updateTheValue();

        

};


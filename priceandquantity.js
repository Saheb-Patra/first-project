import { getCardFromLs } from "./getCardFromLs";
export const priceandquantity=(id,price)=>{
let cardproduct = getCardFromLs();
 let exitingproduct=cardproduct.find((curProd)=>{
return (curProd.id===id);
})
let quantity=1;
if(exitingproduct){
quantity=exitingproduct.quantity;
price=exitingproduct.price;
}
return{quantity,price};
}
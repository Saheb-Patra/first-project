import { getCardFromLs } from "./getCardFromLs";
import { updatetedcard } from "./updatetedcard";
getCardFromLs();

export const addToCard = (event, id, stock) => {
    const productele = document.querySelector(`#card${id}`);
    const addLocalStorge = getCardFromLs();
    // console.log(productele);
    let quantity = productele.querySelector(".productQuantity").innerHTML;
    let price = productele.querySelector(".productPrice").innerHTML;
    // console.log(price,quantity);
    price = price.replace("₹", " ");
    let list=addLocalStorge.find((currpod)=>currpod.id===id
    );
    // console.log(list);
    if(list && quantity>1){
        quantity=Number(list.quantity)+Number(quantity);
    price = Number(price * quantity);
    let update={id,price,quantity};
    update=addLocalStorge.map((currpod)=>{
return (currpod.id===id)?update:currpod;
    });
    localStorage.setItem("cardproduct", JSON.stringify(update));



    }
    if (list){
        return false;
    }
    price = Number(price * quantity);
    quantity = Number(quantity);
    // console.log(price, quantity);
    // console.log(id,price,quantity);
    // console.log(typeof addLocalStorge);
    
    
    addLocalStorge.push({ id, price, quantity });
    localStorage.setItem("cardproduct", JSON.stringify(addLocalStorge));
    updatetedcard(addLocalStorge);

}
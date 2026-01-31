
import { updatetedcard } from "./updatetedcard";
export const getCardFromLs=()=>{
    let cardproduct = localStorage.getItem("cardproduct");
    if (!cardproduct){
        return [];
    }
    //  console.log(cardproduct,"hii");
   cardproduct = JSON.parse(cardproduct);
    // console.log(cardproduct);
        updatetedcard(cardproduct);
    
    
   return cardproduct;
}
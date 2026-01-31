import { getCardFromLs } from "./getCardFromLs";
import { updatetedcard } from "./updatetedcard";
import { updateTheValue } from "./updateTheValue";


export const removeproduct=(id)=>{
    const addLocal = getCardFromLs();
    let exitingproduct=addLocal.filter((curProd)=>curProd.id!==id);
    localStorage.setItem("cardproduct", JSON.stringify(exitingproduct));
    
    
    let removebtn=document.querySelector(`#card${id}`);
    removebtn.remove();
        updatetedcard(exitingproduct);
    updateTheValue();
    

};
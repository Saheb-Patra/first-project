import { getCardFromLs } from "./getCardFromLs";
const subtolalvalue=document.querySelector(".productSubTotal");
const finaltolalvalue=document.querySelector(".productFinalTotal");
// import { updateTheValue } from "./updateTheValue";



export const updateTheValue=()=>{
let addLocal=getCardFromLs();
let update=addLocal.reduce((accum,curr)=>{
let productprice=parseInt(curr.price) || 0;
return accum+productprice;
},0)
subtolalvalue.innerHTML=`₹${update}`;
finaltolalvalue.innerHTML=`₹${update+50}`;
};
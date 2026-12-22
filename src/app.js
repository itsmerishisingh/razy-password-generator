import { buildPool, generatePassword, entropyBits, strengthLabel } from "./password.js";
const $=(id)=>document.getElementById(id);
function options(){return{length:Number($("length").value),lower:$("lower").checked,upper:$("upper").checked,digits:$("digits").checked,symbols:$("symbols").checked,excludeAmbiguous:$("excludeAmbiguous").checked}}
function render(){
 $("lengthValue").textContent=$("length").value;
 try{
  const opts=options(); const password=generatePassword(opts);
  const bits=entropyBits(password,buildPool(opts).length);
  $("output").textContent=password; $("bits").textContent=bits; $("strength").textContent=strengthLabel(bits);
  $("meter").style.width=Math.min(100,Math.round(bits/1.28))+"%"; $("msg").textContent="";
 }catch(err){$("output").textContent="";$("strength").textContent="—";$("bits").textContent="0";$("meter").style.width="0";$("msg").textContent=err.message}
}
["length","lower","upper","digits","symbols","excludeAmbiguous"].forEach(id=>$(id).addEventListener("input",render));
$("generate").onclick=render;
$("copy").onclick=async()=>{if(!$("output").textContent)return;await navigator.clipboard.writeText($("output").textContent);$("msg").textContent="Copied to clipboard."};
render();

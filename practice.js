var names;
var ages;
document.getElementById("my_button").onclick = function(){
   names= document.getElementById("name").value;
   ages=document.getElementById("age").value;
   console.log(names, ages);
   document.getElementById("output").innerHTML="hello "+names+" your age is "+ages;
}
// ///////////////////////////////////////////////////////////////////////
var counts=0;
document.getElementById("in").onclick=function(){
   counts+=1;
 document.getElementById("count").innerHTML=counts;
}
document.getElementById("out").onclick=function(){
   counts-=1;
 document.getElementById("count").innerHTML=counts;
}
document.getElementById("re").onclick=function(){
   counts=0;
 document.getElementById("count").innerHTML=counts;
}
////////////////////////////////////////////////////////////////////////////
var firstname;
var lastname;
var namess=window.prompt("enter your first name");
console.log(namess);

lastname=namess.slice(namess.lastIndexOf(" ")+1);
console.log(lastname);
firstname=namess.slice(0,namess.indexOf(" "));
console.log(firstname);
document.getElementById("full-name").innerHTML="your first name is "+firstname+" your last name is "+lastname;

document.getElementById("rollb").onclick=function (){
   var roll=Math.floor(Math.random()*6+1);
document.getElementById("roll").innerHTML=roll;
}

////////////////////////////////////////////////////////////////////////////
 document.getElementById("click").onclick=function(){
const visa=document.getElementById("visabtn");
const master=document.getElementById("mastercardbtn");
const paypal=document.getElementById("paypalbtn");

if(visa.checked){
   console.log("you checked visa");
}
else if(master.checked){
   console.log("you checked master");
}
 else if(paypal.checked){
   console.log("you checked paypal");
}
else{
   console.log("you haven't checked anything");
}
 }
var  rows = window.prompt("enter no of rows");
var columns=window.prompt("enter no of columns");
var symbol=window.prompt("enter the symbol");
 for(var i=0;i<rows;i++){
   for(var j=0;j<columns;j++){
      document.getElementById("rec").innerHTML+=symbol; //+= add to exitsting content and = replace the content;
   }
   document.getElementById("rec").innerHTML+="<br>";
      

   /////////////////////////////////////////////////////////
 }
  let peru="surekha";
   let enta=20;
   let vastuvulu=3;
  
   let bill=` hello ${ peru} <br>
   your total bill is ${enta} <br>
   your total items are ${ vastuvulu} `

   document.getElementById("bills").innerHTML=bill;
   let amount=2354567890.45;
   console.log(amount.toLocaleString('en-US' ,{style:"currency",currency:"USD"}))
   console.log(amount.toLocaleString('en-IN' , {style: "currency",currency:"INR"}))
   console.log(amount.toLocaleString('hi-IN'))
   console.log(amount.toLocaleString('ja-JP')) 
   console.log(amount.toLocaleString('en-IN' , {style: "percent",minimumFractionDigits:1}))
   console.log(amount.toLocaleString('en-IN',{style:"unit",unit:"kilometer"})) // meter kilograms celius ...
   var date= new Date();
    console.log(date.toLocaleString('en-IN'));
   console.log(date.toLocaleString('en-IN' , {minute: "2-digit"}));
   console.log(date.toLocaleString('hi-IN' , {weekday: "long"}));
   console.log(date.toLocaleString('hi-IN' , {year: "2-digit"})) // month seconds..

////////////////////////////////////////////////////////////
   var arr=[1,2,3,4,5];
   for(var i of arr){
      console.log(i);
   }
   ///////////////////////////////////////////////////////






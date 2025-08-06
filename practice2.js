// spread operator

var nums=[1,3,4,6,7];
var names="surekha";
console.log(Math.max(... nums));
console.log(...names);


// rest operaor
var a=(1);
var b=(2);
var c=(4);
sum(a,b);
sum(a,b,c);

function sum(... numbers){
    let total=0;
    for(var i of numbers){
        total+=i;
    }
    console.log(total);
    console.log(typeof(total));

}

//call back

sums(prints, a,b,c);
function sums(display , ... numberss){
let total=0;
for(var i of numberss){
    total+=i;
}
display(total);
}
 function prints(totals){
    console.log(totals);
}


// for each
var peru= ["surekha" ,"geetha","tulasi","prasanna"];
peru.forEach(capitals);
peru.forEach(show);
function capitals(element , index , array){
    array[index]=element[0].toUpperCase() +element.substring(1);
}
function show(array){
    console.log(array);
}

//arrays. map

 var cubes=nums.map(cube);
 cubes.forEach(show);
function cube(element){
    return Math.pow(element,3);
}


//arrays filter  but here if u use map it contains only ture or false but is u use filter it contains the age 

var votes=[18,23,3,56,4];
var older=votes.filter(old);
function old(elements){
    return elements>=18;
}
older.forEach(show);


//array .reduce
var totals=nums.reduce(sums)
function sums( total ,element){
    return total+element;
}
console.log(totals);

// sort for integers
// when u sort the elements the nums is modified but here we are storing again in nums which is not required if you store in another array it is just  a reference to the original array
nums=nums.sort(ascending)
nums.forEach(show);
nums.sort(descending)
function ascending(a,b){
    return a-b;
}

function descending(a,b){
    return b-a;
}
nums.forEach(show);


//onclick without submitting button
let count=0;
function dec(){
    count-=1;
    document.getElementById("mycount").innerHTML=count;

}
function inc(){
    count+=1;
    document.getElementById("mycount").innerHTML=count;
}

//function expression
let counts=0;
document.getElementById("decrease").onclick=function(){
counts-=1;
 document.getElementById("mycounts").innerHTML=counts;

}
document.getElementById("increase").onclick=function(){
counts+=1;
 document.getElementById("mycounts").innerHTML=counts;

}

const greeting=function(ag){
    console.log("my age is "+ag);
}
greeting(8);

//arrow functions

var n=[1,4,2,6,8,33,1,0];
n.sort((a,b)=>a-b);
n.forEach(element=>console.log(element));


const greet=(ags)=>console.log("hey i am printing my age through the arrow function ",ags)
greet(15);

//suffling of numbers
var cards=[1,2,3,4,5,6,7]
console.log(cards);
shuffle(cards);
function shuffle(array){
    let i=array.length;
    while(i!=0){
        let ran=Math.floor(Math.random()*array.length);
        i-=1;
        var temp=array[i];
        array[i]=array[ran];
        array[ran]=temp;
    }
    return array;
}
console.log(cards);

// eroor handiling
try{
    let x=window.prompt("ente the number");
    if(isNaN(x)) throw 'pls enter the number';
    if(x =="") throw 'the string is empty';
    console.log(`you have entered the ${x}`);
}
catch(error){
    console.log(error);
}
finally{
    console.log("this finally block is executed");
}


// setTimeout()

// in js ALERT executes when you click ok only but not automatic flow it blocks
// when u write the CONSOLE.LOG then it prints automatically
let it="bread";
let price=30;
let timer1=setTimeout(firstmessage,3000,it,price);
let timer2=setTimeout(secondmessage,6000);
let timer3=setTimeout(thirdmessage,9000);

function firstmessage(item,price){
    console.log(`buy this ${item} for ${price}`);
}
function secondmessage(){
    console.log("this is not a scam");
}
function thirdmessage(){
    console.log("Hurry up!");
}
// this cleartimeout function cancels the settimeout function when you click the cancel button befort the actually time at which it starts executing eg for firstmessage it cancels when you click cancel before 3 seconds

document.getElementById("cancel").onclick=function(){
    clearTimeout(timer1);
    clearTimeout(timer2);
    clearTimeout(timer3);
}


// setInterval()=invokes a function repeatedly after a  number of milliseconds asynchronous function (doesn't pause execution)
 var co=0;
 let ma=window.prompt("count up to what no");
 ma=Number(ma);

 let mytimer=setInterval(countUp,1000)
 function countUp(){
    co+=1;
    console.log(co);
    if(co >=ma){
        clearInterval(mytimer);
    }
 }


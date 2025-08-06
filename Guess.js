var ans=Math.floor(Math.random()*10+1);
var guesscount=0;
document.getElementById("subt").onclick=function(){
    var guesss=Number(document.getElementById("guessbt").value) ;
    guesscount+=1;
    if(guesss === ans){
        window.alert(`you have guessed it in ${guesscount} guesses`);
    }
    else if(guesss < ans){
        window.alert("to small")
    }
    else{
        window.alert("to large")
    }
}

document.getElementById("sub").onclick=function(){
    if(document.getElementById("cel").checked){
        var temp=Number(document.getElementById("inputs").value);
        temp= celtemp(temp);
        document.getElementById("ans").innerHTML=`the temperature in celsius is ${temp}`;
    }
   else if(document.getElementById("fahr").checked){
        var temp=Number(document.getElementById("inputs").value);
        temp= fahrtemp(temp);
        document.getElementById("ans").innerHTML=`the temperature in Fahrenheit  ${temp}`;
    }
    else{
        document.getElementById("ans").innerHTML="select one of the option";
    }

}
function celtemp(temps){
    return ((temps-32) *(5/9));
}
function fahrtemp(temps){
    return (temps*(9/5)+32);
}

//clock program

let timer=document.getElementById("timer").innerHTML;
update();
setInterval(update,1000);
function update(){
    let date=new Date();
    let y=date.getFullYear();
    let m=date.getMonth();
    let d=date.getDate();
    let s=date.getSeconds();
    let mi=date.getMinutes();
    let hr=date.getHours();;
    document.getElementById("timer").innerHTML=`${d} / ${m}/ ${y}  ${hr} : ${mi}: ${s}`;
}
timer=document.getElementById("timer").innerHTML;
console.log(timer);
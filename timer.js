var times=window.prompt("hey enter the time in the give format hr:min:sec");
var temp=times.split(":");
var hr=temp[0];
console.log(hr);
var min=temp[1];
console.log(min)
console.log(temp[2]);
var sec=temp[2];
var totalTime=parseInt(hr*3600)+parseInt(min*60)+parseInt(sec);
console.log(totalTime);

var temp;

function Start(){
 temp=setInterval(function(){
    totalTime-=1;
    document.getElementsByClassName("hours")[0].innerText=parseInt(totalTime/3600);
    console.log(parseInt(totalTime/3600))
    document.getElementsByClassName("minutes")[0].innerText=parseInt((totalTime % 3600)/60);
    console.log(parseInt((totalTime % 3600)/60));
    document.getElementsByClassName("seconds")[0].innerText=totalTime%60;
    console.log(totalTime%60);
},1000)
}


function Stop(){
  clearInterval(temp)
}

function Reset(){
  
}

setTimeout(function(){
  clearInterval(temp)
  window.alert("YOUR TIME IS UP!!!!!......")
},totalTime*1000)
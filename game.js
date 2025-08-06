var grids = window.prompt("Please enter the number of grids (less than 6).");
if (grids > 5) grids = 5;

let tables = document.createElement("table");
tables.style.borderCollapse = "collapse"; // prevents cell spacing
tables.setAttribute("border", "1");



for (var j = 0; j < grids; j++) {
    let rowss = document.createElement("tr");

    for (var i = 0; i < grids; i++) {
        let columnss = document.createElement("td");
        columnss.style.width = "100px";
        columnss.style.height = "100px";
        columnss.style.padding = "0";
        columnss.style.margin = "0";
        columnss.style.backgroundColor = "	#D0EFFF";
        columnss.style.border = "2px solid hsla(240, 75%, 36%,0.5)"; // add this to see the cell clearly
        columnss.style.boxShadow="0 0 20px 5px rgba(0,255,255,0.7)";

        rowss.append(columnss);
    }

    tables.append(rowss);
}

let parent = document.getElementsByClassName("parents")[0];
parent.append(tables);

// Add image only to first cell
let k = document.getElementsByTagName("td")[0];
let img = document.createElement("img");
img.src = "http://127.0.0.1:5500/minion-unscreen.gif";
img.style.width = "100px";
img.style.height = "100px";
img.style.objectFit = "cover";
img.style.display = "block";
k.appendChild(img);

var l=0;
var t=0;
img.style.position="relative";
img.style.left=l+'px';
img.style.top=t+'px';


let lr=0;
let tb=0;

function moveleft(){
    if(lr<=0){
     
      alert('Hey Minion, be careful , you might fall into space!')
    }
    else{
        lr-=1;
       l-=101;
       img.style.left=l+'px';

    }
}

function moveright(){
    if(lr>=grids-1){
         alert('Hey Minion, be careful , you might fall into space!')
    }
      else{
        lr+=1;
       l+=101;
       img.style.left=l+'px';
       
    }
}
function movetop(){
    if(tb<=0){
           alert('Hey Minion, be careful , you might fall into space!')
    }
    else{
        tb-=1;
      t-=101;
      img.style.top=t+'px';
    }
}
function movebottom(){
    if(tb == grids-1){
         alert('Hey Minion, be careful , you might fall into space!')
    }
    else{
  tb+=1;
        t+=101;
        img.style.top=t+'px';
    }
}

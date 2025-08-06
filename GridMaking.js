var rows;
var columns;

document.getElementById("click").onclick=function(){
    rows=document.getElementById("r").value;
    columns=document.getElementById("c").value;
    createTable();
    rows=Number(rows);
    columns=Number(columns);

}

function createTable(){
    let tables=document.createElement("table");
    tables.setAttribute("border","1px solid black");
    tables.setAttribute("cellspacing","0");
  

    for(var j=0;j<rows;j++){
        let rowss=document.createElement("tr");
    for(var i=0;i<columns;i++){
     let columnss=document.createElement("td");
     columnss.setAttribute("width","50px");
     columnss.setAttribute("height","50px");
     columnss.setAttribute("backgroundcolor","pink");
    rowss.append(columnss);
    }
    tables.append(rowss);
}
    
    let parent=document.getElementsByTagName("body")[0];
    parent.append(tables);

    
}


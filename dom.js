console.log(document.getElementById("demo1"));
console.log(document.getElementsByClassName("demo"));
console.log(document.getElementsByTagName("p"));

console.log(document.getElementById("demo1").innerHTML);
document.getElementsByClassName("demo")[1].innerHTML="hey hi I have changed the Content for class 2";
console.log(document.getElementsByClassName("demo")[1].innerHTML);

// you can change the class name as well as the css styles
document.getElementsByClassName("demo")[0].className="Demo";
console.log(document.getElementsByTagName("div"));


document.getElementById("demo1").style="border:1px solid black ; color:red ; height:100px ; width:100px; background-color:pink ; display:flex ; align-items:center; justify-content:center ; border-radius:5px;"


document.getElementById("clicks").onclick = function() {
    console.log(document.getElementById("myimage").src);
    document.getElementById("myimage").src = "http://127.0.0.1:5500/radha-krishna-images-hd-02.webp"
}

// document.getElementById("left").onclick=()=> document.getElementById("pos").style="left:200px;"
    
function t() {
                document.getElementsByClassName("box")[0].style="bottom:100px;"
            }

            function d() {
                document.getElementsByClassName("box")[0].style="top:100px;"
            }

            function l() {
                document.getElementsByClassName("box")[0].style="right:100px;"
            }

            function r() {
                document.getElementsByClassName("box")[0].style="left:100px;"
            }



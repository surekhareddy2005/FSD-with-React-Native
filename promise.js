function fun1(){
   return  new Promise(function(resolved,reject){
        (setTimeout(function(){
            resolved();
        },1000))
    })
}
function fun2(){
   return  new Promise(function(resolved,reject){
        (setTimeout(function(){
            resolved();
        },1000))
    })
}
function fun3(){
   return  new Promise(function(resolved,reject){
        (setTimeout(function(){
            resolved();
        },1000))
    })
}
fun1().then(function(){
    console.log("function 1 executed");
    fun2().then(function(){
        console.log("function 2 is executed");
        fun3().then(function(){
            console.log("function 3 is executed");
            
        })
    })
})
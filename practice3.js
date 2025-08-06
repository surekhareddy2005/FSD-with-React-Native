// date functions

let date=new Date();
console.log(date);
date=date.toLocaleString();
console.log(date);

// if you pass the 0 in parameter it is the reference point 
date=new Date(0);
console.log(date);

//you can also pass the milliseconds but it counts from the reference point

date=new Date(1000000000000); //milliseconds
console.log(date);

date=new Date(1999,10,1,4,30,27); // year mon daate hr min sec millisec
console.log(date);

date =new Date("november 1,1999 00:00:00");
console.log(date);

console.log(date.getFullYear());
console.log(date.getMonth());
console.log(date.getDay());
console.log(date.getDate());
//getMinutes getMilliseconds  getSeconds getTimezone 

//date set methods  getMonth , getDay , getDate , getMinutes getSeconds getTimezone getMilliseconds

date.setFullYear(2005);
console.log(date); 

//you can pass the date to the function also

//synchronous code=In an ordered sequence step by step linear instructions (start now,finish now)


//asynchronous code=out of sequence ex. acess a database fetch a file tasks that take time (stat now , finish sometime later)



// console.time() => starts a timer you can use to track how long an operaion takes give each timer a unique name.


// here response time is just a name to track this specific timing  
//start time
console.time("response time");

 // code here

//end time
console.timeEnd("response time");

//it works but async and but need to give the timeEnd inside async function if you give outside it will end without counting the async function



//promise = object that encapsulation the result of an asynchronous operaion let asynchronous methods return value like synchronous methods "i promise to return something in the future"


// the state is 'pending' then:fulfilled or 'rejected 
//the result is what can be returned
const promise=new Promise((resolove,rject)=>{
    let fileloaded=true;
    if(fileloaded){
        resolove("File loaded");
    }
    else{
        reject("File Not loaded");
    }
});
 const values=promise.then(msg=>msg)
.catch(msg=>console.log(msg));
 
//console.log(values);

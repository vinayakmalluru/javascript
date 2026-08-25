// Timing function:allows us to execute a block of code after dome time
// type:1 setTimeout()
console.log("start...");
// setTimeout(()=>{
//     console.log("hello");
// },5000)

// alert pop ups in webpages using setimeout
// setTimeout(()=>{
//     alert("Welcome to the webpage Please sigin");
// },5000)

// type:2 setInterval()
// setInterval(()=>{
//     console.log("fetching data...");
// },3000)

// type:3 clearTimeout()
// let login=false;
// let logintime=setTimeout(()=>{
//     alert("please login..")
// },5000)
// login?clearTimeout(logintime):""
// console.log("end");

// type:4 clearInterval()
let login=false;
let count=0;
let logintime=setInterval(()=>{
    alert("please login..")
    count++;
if(count==3){
    clearInterval(logintime)
}
},3000)
// we can use count or settimeout method
// setTimeout(()=>{
//     clearInterval(logintime)
// },9000)
// login?clearInterval(logintime):""
console.log("end");
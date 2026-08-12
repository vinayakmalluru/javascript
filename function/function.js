function print(){
    console.log("Hello I am Function");
}
print();

function print(name){
console.log("Hello I am "+name);

}
print("Sachin");

function add(a,b){
    return a+b
    
}
let res=add(10,20);
console.log(res);

// annonymous function
let method =function(){
    console.log("Hello I  am Annonymous function");
}
method();

// arrow function
let adding=a=>{
    return a+100
}
console.log(adding(20));

let arrow = _ => 10+100
console.log(arrow());

// number even or odd using arrow function
let even =(a)=>{
    return a%2==0?"even" : "odd"
}
let re=even(5)
console.log(re);


// using arrow function greatest of three
let greatest=(a,b,c)=>{
    return a>b?(a>c?a:b):(b>c? b:c)
}
let great=greatest(4,5,6)
console.log(great);

// using arrow function factorial of a number
let fact=(p)=>{
    let pro=1;
    for(let j=1;j<=p;j++){ 
        pro*=j;
    }
     return pro;
}
let factres=fact(4)
console.log(factres);

// using arrow function greatest of six
let greate = (a, b, c, d, e, f) =>
    a > b ? (a > c ? (a > d ? (a > e ? (a > f ? a : f) : (e > f ? e : f)) : (d > e ? (d > f ? d : f) : (e > f ? e : f))) : c)
           : b > c ? (b > d ? (b > e ? (b > f ? b : f) : (e > f ? e : f)) : (d > e ? (d > f ? d : f) : (e > f ? e : f)))
           : c > d ? (c > e ? (c > f ? c : f) : (e > f ? e : f))
           : d > e ? (d > f ? d : f) : (e > f ? e : f);

console.log(greate(10, 25, 7, 45, 18, 32));

// square root of a number
let square=n =>(n*n)
console.log(square(8));

// call Back function
let name="ramu";
function printf(name,fun){
    console.log(name);
    fun();
}
function greet(){
    console.log("welcome to party 💃🍹 "+name);
}
printf(name,greet);

function calci(num1,num2,task){
    task(num1,num2)
}
function add(a,b){
    console.log(a+b);
}
function sub(a,b){
    console.log(a-b);
}
function mul(a,b){
    console.log(a*b);
}
function div(a,b){
    console.log(a/b);
}
calci(10,50,add);
calci(10,50,sub);
calci(10,50,mul);
calci(10,50,div);

// using arrow function greatest of six
let greate = (a, b, c, d, e, f) =>
    a > b ? (a > c ? (a > d ? (a > e ? (a > f ? a : f) : (e > f ? e : f)) : (d > e ? (d > f ? d : f) : (e > f ? e : f))) : c)
           : b > c ? (b > d ? (b > e ? (b > f ? b : f) : (e > f ? e : f)) : (d > e ? (d > f ? d : f) : (e > f ? e : f)))
           : c > d ? (c > e ? (c > f ? c : f) : (e > f ? e : f))
           : d > e ? (d > f ? d : f) : (e > f ? e : f);

console.log(greate(10, 25, 7, 45, 18, 32));

// square root of a number
let square=n =>(n*n)
console.log(square(8));

// call Back function
let name="ramu";
function printf(name,fun){
    console.log(name);
    fun();
}
function greet(){
    console.log("welcome to party 💃🍹 "+name);
}
printf(name,greet);

function calci(num1,num2,task){
    task(num1,num2)
}
function add(a,b){
    console.log(a+b);
}
function sub(a,b){
    console.log(a-b);
}
function mul(a,b){
    console.log(a*b);
}
function div(a,b){
    console.log(a/b);
}
calci(10,50,add);
calci(10,50,sub);
calci(10,50,mul);
calci(10,50,div);


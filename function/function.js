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


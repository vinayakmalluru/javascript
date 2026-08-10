// // AND operator &&
let result=false && "Hello" && "Hi" && "Bye"
console.log(result);
let result=true && "Hello" && "Hi" && "Bye"
console.log(result);
let result="hell" && "Hello" && "Hi" && "Bye" && false
console.log(result);

// // OR operator ||
let result=false||undefined||false||"Hello"||false
console.log(result);

// Nullish coalesing
let result=undefined?? "Guest"
console.log(result);
let result="Hello"?? "Guest"
console.log(result);
// let age=10;
// let out=age>18?"can drive":"not allowed";
// console.log(out);

// let a=3
// let b=51
// let c=6
// let o=a>b ?(a>b? a:c):(b>c?b:c);
// console.log(o);

// divisible by both 3 and 5
let num = 30;
let result = (num % 3 == 0 && num % 5 == 0) ? "Divisible by both 3 and 5" : "Not divisible by both 3 and 5";
console.log(result);

//  number is even or odd
let numb = 15;
let res = numb % 2 == 0 ? "Even" : "Odd";
console.log("Result:", res);


// person is eligible to vote
let age = 20;
let voting = age >= 18 ? "Eligible to vote" : "Not eligible to vote";
console.log("Voting:", voting);


// student passed or failed
let marks = 65;
let status = marks >= 35 ? "Pass" : "Fail";
console.log("Status:", status);


//  character is a vowel or consonant
let ch = "e";
let type = (ch == "a" || ch == "e" || ch == "i" || ch == "o" || ch == "u")
           ? "Vowel" : "Consonant";
console.log("Type:", type);


//  person is an adult or minor
let personAge = 16;
let category = personAge >= 18 ? "Adult" : "Minor";
console.log("Category:", category);


// number is positive, negative, or zero
let n = -10;
let sign = n > 0 ? "Positive" : (n < 0 ? "Negative" : "Zero");
console.log("Number:", sign);


// password is correct or not
let password = "java123";
let message = password == "java123" ? "Correct Password" : "Wrong Password";
console.log("Message:", message);


//  person gets a discount
let purchaseAmount = 1500;
let discount = purchaseAmount >= 1000 ? "Discount available" : "No discount";
console.log("Discount:", discount);

// higher salary
let emp1 = "Rahul";
let salary1 = 30000;
let emp2 = "Amit";
let salary2 = 40000;
let employee = salary1 > salary2 ? emp1 : emp2;
console.log("Higher salary employee:", employee);

// if
let isLoggedIn=true;
if(isLoggedIn){
    console.log("Welcome 😊🙌");
}

// if-else
let isLoggedIn=true;
if(isLoggedIn){
    console.log("Welcome 😊🙌");
}
else{
    console.log("Something went wrong😒");
}

// else if ladder
let age=14
if(age>=11){
    console.log("Teeneage");
}
else if(age<11){
    console.log("Child");
    
}
else if(age>=18){
    console.log("Elder");
}
else if(age>=50){
    console.log("old");
    
}else{
    console.log("age mismatch");
    
}

// switch
let day=5
switch(day){
    case 1:console.log("Sunday")
    break;
    case 2:console.log("Monday")
    break;
    case 3:console.log("Tuesday")
    break;
    case 4:console.log("Wednesday")
    break;
    case 5:console.log("Thursday")
    break;
    case 6:console.log("Friday")
    break;
    case 7:console.log("Saturday")
    break;

    default:console.log("Invalid day");
    
}
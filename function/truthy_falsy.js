// falsy values: 0,-0,0n,null,undefined,"",NaN,false
if(false){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
if(""){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
if(0){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
if(-0){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
if(null){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
if(undefined){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}
// bigInt
if(0n){
    console.log("This is correct");
}
else{
    console.log("This is worng");
}

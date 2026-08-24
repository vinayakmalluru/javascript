// inside json we cant use date,functin and undefined
let data={
     "name":"raju",
    "age":"40",
    "city":"Bnglr",
    "skills":["java","html","css","javascript"],
    "address":{
        "d/no":"3/22",
        "Street":"vijayanagar",
        "code":"516247"
    }
}
console.log(data);
console.log(typeof data);

// methods in json 
// 1:JSON.stringify(referance) 
let userData={
    name:"somu",
    age:40,
    flag:false
}
let jsoncon=JSON.stringify(userData)
console.log(userData);
console.log("Converstion")
// console.log((JSON.stringify(userData)));
console.log(jsoncon+'somu');//concatination 
console.log(JSON.stringify(typeof userData));

// 2:JSON.parse()
console.log(JSON.parse(jsoncon));


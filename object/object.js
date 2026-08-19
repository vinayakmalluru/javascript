//object methods
// object.assign
let person={
    name:"somu",
    age:30,
    flag:true,
    a:"b"
}
let person1={
    name:"rani",
    age:40,
    flag:true,
    isLoggedIn:true
}
let newobj=Object.assign({},person,person1)
console.log(newobj);

// object.prevention
let person={
    name:"somu",
    age:30,
    flag:true
}
// Object.preventExtensions(person)
person.address="banglore"
person.addressefv="xya"
console.log(person);
console.log(Object.isExtensible);//if isextensible is true we can update else we cant update

// Object.seal-only modification is possible
Object.seal(person)
delete person.age
person.name='rani'
console.log(person);
console.log(Object.isSealed(person));
 
// object.freeze()-nothing is possible
Object.freeze(person)
delete person.age
person.name='rani'
console.log(person);
console.log(Object.isFrozen(person));
// object.entries()-creates a nested array & doent change original array
let newArray=Object.entries(person)
console.log(newArray);

// Object.fromentries-nested array into original array
let data=Object.fromEntries(newArray)
console.log(data)
Object.defineProperty(obj_ref,"flag1",{
value:"xyz",
writable:boolean,
enumarable:boolean,
configurable:boolean})
let data1=Object.defineProperty(person,"flag2",{
value:"xyz",
writable:true,
enumerable:false,
configurable:false})
console.log(data1.flag2);
data1.flag2="ramu"
console.log(data1.flag2);

// Object.hasown(obj_ref,value)-checks whether it contains value or not
console.log(Object.hasOwn(person,"name"))
// Object.is()-used to compare the data
console.log(Object.is(90,person.age));


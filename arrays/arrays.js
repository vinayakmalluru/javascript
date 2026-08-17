//array is a collection of similar or different data types
let arr=[1,2,3,4,5]
console.log(arr);
console.log(typeof arr);

//array literal
let arr1=[1,2,3,"prashu",true,function(){console.log("hello")}]
    console.log(arr1);

    //array constructor
let array1 = new Array(1,2,3,4,5)
console.log(array1);

//if we write single element in array constructor it will create empty array with length of that element
//if we write multiple elements in array constructor it will create array with those elements
let array2 = new Array(5)
console.log(array2); 


let array3 = new Array(1,2,3,4,5)
//accessing array elements
console.log(array3[3]);
//accessing length of array
console.log(array3.length);

array3.length = 3
// console.log(array3.length);
console.log(array3);


//static methods of array
//Array.from()  --> only works with iterable data
//converts iterable data to array
let arr4 = Array.from("javascript")
console.log(arr4);

//data is not iterable
let data=Array.from({name:"prashu",age:22})
console.log(data);

//array.isArray()  --> checks whether the given data is array or not
let str=[1,2,3,4,5] //we can write anything even empty array
console.log(Array.isArray(str));

//Array.of()  --> creates array from the given data
let arr5 = Array.of(1,2,3,4,5)
console.log(arr5);

//here the given data is single element so it will create array with that single element
//  unlike array constructor which will create empty array with length of that element
let arr6=Array.of(5)
console.log(arr6);



//instance methods of array
let arr7=[1,2,3,4,5]
//push()  --> adds element at the end of the array
arr7.push("prashu")
console.log(arr7);
console.log(arr7.length);

//pop()  --> removes element from the end of the array
arr7.pop()
console.log(arr7);
console.log(arr7.length);

//shift()  --> removes element from the start of the array
arr7.shift()
console.log(arr7);
console.log(arr7.length);

//unshift()  --> adds element at the start of the array
arr7.unshift("prashu")
console.log(arr7);
console.log(arr7.length);


//slice()  --> returns new array with the elements from the given start index to end index
let arr8=[1,2,3,4,5]
let arr9=arr8.slice(0,4)  //it will return new array with elements from index 0 to 3
console.log(arr9);
console.log(arr8);  //original array will not be changed

//splice()  --> removes,replaces or adds elements in the array and returns the removed elements as new array
let arr10=[1,2,3,4,5]
let deletedData=arr10.splice(1,2,"prashu",0)  //it will remove 2 elements from index 1 and add "prashu" at index 1
//it stands for splice(startIndex,numberOfElementsToBeRemoved,elementToBeAdded)
console.log(deletedData);
console.log(arr10);  //original array will be changed
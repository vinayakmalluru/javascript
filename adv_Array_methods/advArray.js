// let array=[100, 200, 300, 400]
// array.map((value,Index,array)=>{
//     console.log("value",value);
//     console.log("Index-",Index);
//     console.log("og-array",array);
// })

// let array=[100, 200, 300, 400]
// let newArray=array.map((value)=>{
//     return value+10;
// })
// console.log("Old Array ",array);
// console.log("New Array ",newArray);

// // * using by for loop
// let array=[100,200,300,400,500]

// let dumArray=[]
// for(let i=0;i<array.length;i++){
//     dumArray.push(array[i].toString())
// }
// console.log(dumArray);
// // using map
// console.log("Using map",array.map((item)=>item.toString()));

// let array2=['red','green','white','black']
// console.log("star",array2.map((item)=>item.padStart(5,'*')));
// // general filteration using map
let array3=[1,2,3,4,5,6,7,8,9,10]
// let res=array3.map((item)=>{
//     if(item>6){
//         return item;
//     }
// })
// console.log(res);

// // using filter 
// console.log(array3.filter((item)=>item>6));
let sum=0;
array3.map((item)=>sum+=item);
console.log("Sum of the array",sum);
// console.log("Even number",array3.filter((item)=>item%2==0));
// console.log("Square numbers",array3.filter((item)=>item%2==0).map((item)=>item*item));
// console.log("Odd number",array3.filter((item)=>item%2==1));

// let summ=array3.reduce((prev,current)=>{
//     console.log(prev);
//     console.log(current);
//     console.log("******");
//     return prev+current;
// })
// console.log(summ);

console.log(max=array3.reduce((prev,current)=>(current>prev)?current:prev))
console.log(min=array3.reduce((prev,current)=>(current<prev)?current:prev))
console.log(max=array3.reduce((prev,current)=>prev*current))


let userData={
    age:23
}
console.log(userData);








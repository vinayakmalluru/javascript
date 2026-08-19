// normal way of accesing elements in an array
let arr=['red','white','green','black']
console.log(arr[2]);
console.log(arr[3]);
// using destructering
let [r,w,g,b]=arr
console.log(b);
let[a,d]=[10,20]
console.log(a,d);
// default value
let[,,c="30"]=[10,20]
console.log(c);
// swapping
let e=10;
let f=20;
[e,f]=[f,e]
console.log(e,f);
// nested array
let array=['red','white','green','black',['blue','pink']]
let [l,h,i,k, [y,z]]=array
console.log(l);
console.log(h);
// object destructering
let obj={
    // name:"somu",
    age:80,
    flag:true,
    address:{
        city:"dno"
    }
}
let {name,age,flag,address,address:{city}}=obj
console.log(name);
console.log(age);
console.log(flag);
console.log(address);
console.log(city);
let{name:fu}=obj
console.log(fu);
// default value
let{name="rani"}=obj
console.log(name);
let userData=
[
    {
            "id":1,
            "title":"dsgva",
            "rating":{
                "rate":3.9,
                "count":120,
                "skills":['java','html','sql']
            }
    }
]
let[{id,title,rating:{skills}}]=userData;
// console.log(count);
console.log(skills);
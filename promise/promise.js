// // api url :'https://fakestoreapi.com/products
// // traditional approach we have 3 methods to handle promise 
// // 1:then 2:catch 3:finally
// let fetching=fetch("https://fakestoreapi.com/products").then((res)=>{
//     // console.log(res);
//     return res.json()
// }).then((data)=>{
//     console.log(data);
    
// })

let fetchin=fetch("https://fakestoreapi.com/users").then((res)=>{
    return res.json()
}).then((data)=>{
    console.log(data);})
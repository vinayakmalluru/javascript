// Global Scope
// let a=10;
// function print(){
//     console.log(a);
// }
// print();


// Block Scope
// {
//     var a=10;
//     // console.log(a);
//     let b=101;
//     // console.log(b);
//     const c=10;
//     console.log(c);
// }
// // console.log(a);
// // console.log(b);
// // console.log(c);

// Function scope
function print(){
    var a=10;
    console.log(a);
    let b=101;
    console.log(b);
    const c=10;
    console.log(c);
}
print()
// console.log(a);
// console.log(b);
// console.log(c);
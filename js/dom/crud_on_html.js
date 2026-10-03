// create
// task1
let h1=document.createElement('h1');
h1.innerText="Hello Developers";
console.log(h1);
let box1=document.getElementById('box1');
box1.appendChild(h1);

// task2
let h2=document.createElement('h2');
let h3=document.createElement('h3');
let h4=document.createElement('h4');

h2.innerHTML="hello h2 tag";
h3.innerHTML="hello <u>h3</u> tag";
h4.innerHTML="hello <u>h4</u> tag";

console.log(h2,h3,h4);

let box2=document.getElementById('box2');
box2.appendChild(h2)
box2.appendChild(h3)
box2.appendChild(h4)
// box2.append(h2,h3,h4)

// update
// two types 1:content update and 2:node update
h2.innerText="welcome devlopers";
h3.innerHTML="Welcome test engineer";

let p=document.createElement('p');
p.innerHTML="Hello i am paragraph";
box2.replaceChild(p,h2);

let i=document.createElement('i');
i.innerHTML="Hello i am italic";
box2.replaceChild(i,h3);

// delete
// can done by using parentnode.removeChild(node) and another way is node.remove()
box1.removeChild(h1);
h2.remove();
h1.remove();
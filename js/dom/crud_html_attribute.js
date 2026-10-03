let body = document.body;
// 1 task 1:
// Create hi Tag
let h1 = document.createElement("h1");
h1. innerHTML = "I am h1 Tag";
//  add attribute id="heading1"
 h1.setAttribute( 'id', "heading1");
// add attribute style-"color:red"
h1. setAttribute("style", "color:red")
// add attribute title-"master class"
h1. setAttribute("title", "master class");
// push into body
body.append (h1);
console.log(h1);
// 1 task 2:
// Create p Tag
let p = document.createElement ("p");
p.innerHTML = "I am Paragraph";
// add attribute -=› id="paral"
p. setAttribute("id", 'paral');
// add attribute --› class="info"
p. setAttribute('class', "info");
// add attribute -=› style="color:white;background
p. setAttribute("style", "color:white;background-color:blue;");
// push into body
body.append (p) ;
console.log(p);
// read
// get id value of hi
console.log(h1.getAttribute('id'));
// get id value of p
console. log(p.getAttribute('1d'));
// update
// update "master class" with "pro class" in title of h1 tag
h1. setAttribute( 'title', "pro class");
// update 'colorired;' with 'color:darkgreen' in style of hi tag
h1.setAttribute("style", "color:darkgreen");
// - delete
// remove style attribute of p
p.removeAttribute("style");
p. removeAttribute('class');
h1. removeAttribute('title');
h1. removeAttribute('style');
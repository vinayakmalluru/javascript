// let str = "JavaScript"
// console.log(str);
// console.log(typeof str);

// let str2 = 'JavaScript'
// console.log(str2);
// console.log(typeof str2);

// let str3 = `JavaScript`
// console.log(str3);
// console.log(typeof str3);


//*advantages of backtick
// let name = 'somu'
// let age = 20

// console.log("Hi my name is "+name +" my age is "+age);
// console.log(`Hi, My name is ${name} and my age is ${age}`);  //*using interpolation

//*autoboxing process of converting string to object
// let data = new String('somu')
// console.log(data)
// console.log(typeof data)

//*length uppercase
// console.log(data.length);
// console.log(data.toUpperCase());

// let str = "JavaScript"
// console.log(str[str.length-1]);

//*fromCharCode gives asci values to Strings
// let output = String.fromCharCode(65,97)
// console.log(output);

// let output1 = String.fromCodePoint(128583)
// console.log(output1);

// let output = String.fromCharCode()
// console.log(output);

// let str = String.raw`hello World ${8+9}`
// console.log(str);

// let data = "javascript"
// console.log(data.at(3));
// console.log(data.at(-3));

// let data = "javascript"
// console.log(data.charAt(3));

// let data = "javascript"
// console.log(data.charCodeAt(1));

//*concat
// let str1 = "hello"                          
// let str2 = "world"
// console.log(str1.concat(" ",str2));

//*includes
// let data = "welcome to javascript"            
// console.log(data.includes("to",8));

//*indexof
// let data = "Java Script language"
// console.log(data.indexOf("a"));

//*lastindexof
// let data = "Welcome to pentagon space"
// console.log(data.lastIndexOf("p"));

//*split  it converts string to array
// let data = "Welcome to javascript"
// console.log(data.split( ));
// console.log(data.split(""));
// console.log(data.split(" "));
// console.log(data.split("o"));

//* toUppercase()   toLowercase()
// let data = "Welcome to javaScript"
// console.log(data.toUpperCase());
// console.log(data.toLowerCase());

//*trim  it removes spaces from the string
// let data = " react  "
// console.log(data.length);
// let res = data.trim()
// console.log(data.trim().length);
// console.log(data.trimStart());
// console.log(data.trimEnd());

//* startswith & endswith
// let data = "Welcome to javascript"
// console.log(data.startsWith("welcome",4));
// console.log(data.endsWith("script"));
// console.log(data.endsWith("java"));

//*repeat
// let data = "Welcome to javascript" 
// console.log(data.repeat(9999999));

//*padstart & padend
// let data = "react"
// console.log(data.padStart(7,"0"));
// console.log(data.padEnd(7,"0"));

//*replace 
// let data = "Welcome to JavaScript"
// console.log(data.replace('JavaScript','React'));

// let name = "Revanth is Boy Boy"
// console.log(name.replace('Boy','Girl'));

// console.log(name.replaceAll('Boy','Girl'));

//*toString
// let str = new String("Hello World")
// console.log(typeof str.toString());

//* Slice SubString
// let data = "Welcome TO JavaScript"
// console.log(data.slice(8));
// console.log(data.substring(8));
// console.log(data.slice(8,18));
// console.log(data.substring(8,18));
// console.log(data.substring(26));

//&Replace remove all the spaces from the String
let data = "Welcome to JavaScript"
console.log(data.replaceAll(" ",""));

//&remove wel from the string
console.log(data.replace("Wel",""));

//&remove first and last characters from the string
console.log(data.slice(1,-1));
 
//&check wheter the first char and last char are same
let str = "madam";
if (str[0] === str[str.length - 1])

//&count how many a are available in a string occured
// count = o
// for (let i = 0; i < data.length; i++) {
//     if (data[i] === 'a') {
//         count++;
//     }
// }
// console.log("Number of a:", count);

//&replace space with backslash
console.log(data.replaceAll(" ",'/'));

//&find the middle characterof the string


//&change only the first char to upper case
console.log(data[0].toUpperCase()+data.slice(1));

//&swap the first char and last char
console.log(data[data.length-1]+data.slice(1,-1)+data[0]);
//Creating a string
let greeting="Hello,World!";
console.log(greeting);

//Accessing characters in a string
console.log(greeting[0]);
console.log(greeting[7]);

//String length
console.log(greeting.length);

//Changing string (Strings are immutable,so we create a new one)
let newGreeting =greeting.replace("World","javascript");
console.log(newGreeting);

//Concatenating Strings
let firstName="John";
let lastName="Doe";
let fullName=firstName+" "+lastName;
console.log(fullName);

//String methods
let sentence ="JavaScript is amazing!";

//Convert to uppercase
console.log(sentence.toUpperCase());

//convert to lowercase
console.log(sentence.toLowerCase());

//Find a substring
console.log(sentence.indexOf("amazing"));

//Extract a part of a string
let extracted = sentence.slice(0,10);
console.log(extracted);

//Split the string into an array
let words=sentence.split(" ");
console.log(words);

//Trim whitespace
let message="  Hello , Javascript       ";
console.log(message.trim());

//Template literals(Multi-lineand embedding expression)
let age=25;
let messageTemplate=`I am ${age} years old.`;
console.log(messageTemplate);
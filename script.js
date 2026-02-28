
// const boxes = document.querySelectorAll('.box');

// boxes.forEach(box => {
//   box.addEventListener('click', () => {
//     // Get the background color of the clicked box
//     const color = window.getComputedStyle(box).backgroundColor;
    
//     // Set the body's background color to the clicked box's color
//     document.body.style.backgroundColor = color;
//   });
// });
// let name = "vishal"
// console.log(name);
// let p1 = name.split("")
// console.log(p1);
// let p2 = p1.reverse()
// console.log(p2);
// let p3 = p2.join("")
// console.log(p3);

// let str = "A man a plan a canal Panama";
// let clean = str.replace(/\s+/g, "").toLowerCase();
// console.log(clean);  // "amanaplanacanalpanama"
// let isPalindrome = clean === clean.split("").reverse().join("");
// console.log(isPalindrome);  // true
 
// ANAGRAM
// let str1 = "listen";
// let str2 = "silent";
// let p1 = str1.split("").sort().join("");
// let p2 = str2.split("").sort().join("");
// if (p1 === p2) {
//   console.log(`${str1} and ${str2} are anagrams.`);
// }
// else {
//   console.log(`${str1} and ${str2} are not anagrams.`);
// }

// function arraysEqualIgnoreOrder(a, b) {
//   if (a.length !== b.length) return false;

//   let countA = {};
//   let countB = {};

//   for (let i of a) countA[i] = (countA[i] || 0) + 1;
//   for (let i of b) countB[i] = (countB[i] || 0) + 1;

//   for (let key in countA) {
//     if (countA[key] !== countB[key]) return false;
//   }

//   return true;
// }

// console.log(arraysEqualIgnoreOrder([1, 2, 2], [2, 1, 2]));  // true
// console.log(arraysEqualIgnoreOrder([1, 2, 3], [3, 2, 4]));  // false
var now = new Date();
console.log(now.toTimeString());


let user = {name : "Vishal",  age : 20};
console.log(user);
//FUNCTIONS   

// to some peice of code it 
function dosomething(){
    console.log("print the hello world");
}
dosomething();

let func = function() {
    console.log("this is other expression for the function");
}
func();


// function as arguments and parameter 

// parameter is valid in that scope only 

let thisthat = function(name = "vishal"){
    console.log(`welcome ${name} your are this that bhokk bhoki`);
}
thisthat();

// function as return type 

let ageCal = function(birthY ,currnetY= 2026){
    let age = currnetY - birthY;
    return age;
}
console.log(ageCal)

function add(a , b){
    return a + b;
}
let result = add(5, 10);

console.log(result);

//arrow function  
// key 
let invite = name => `Welcome ${name} to the party`

console.log(invite("vishal"))

let sum = (a,b) => {
    return a + b;
}
console.log(sum(5, 7))

let lowercase = function(str){
    return str.toLowerCase();
}
let uppercase = function(str){
    return str.toUpperCase();
}
 let transformer = function(str , fun){
    return fun(str);
 }
 console.log(transformer("vishal", uppercase))


 // CALCULATOR 
  
 let addition = function(a,b){
    return a + b;
 }
 let substraction = function(a, b){
    return a - b;
 }
 let multiply = function(a, b){
    return a *b ;
 }
  let calculator = function(a, b, cal){
    return cal(a,b);
  }
  console.log(calculator( 5,8, multiply))
  console.log(calculator( 5,8, addition))

  let  aura = function(image){
    return function(name){
        console.log(`the image is ${image} and the aura  of ${name} is maintained`)
        return true;
    }
  }
console.log(aura("white")("vishal"))

let compliment = function(msg){
    return function(name){
        console.log(`${msg} ${name}`);
    }
}
let comlimented = compliment("you are a good player");
comlimented("vishal");
comlimented("is");
comlimented("lundd");
comlimented("person");

//IIFE 
(function(name ){
    return console.log("helllo world",name)
})("vishal")
// OBJECT MANIPULATION IN JS

let person ={
    calculateAge : function(birhtYear){
        let age = 2025 - birhtYear
        return age;  
    }
}
console.log(`your current age is ${person.calculateAge(2003)}`)
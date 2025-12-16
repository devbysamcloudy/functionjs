/*
Equality ==
Strict  equality
*/

let num1=23;
let num2="20";
console.log('Using == operator:', num1==num2); //true
console.log('Using === operator:', num1===num2); //false
console.log('num1===num2', num1===num2);
console.log('num1=num2', num1=num2);
console.log('num1==num2', num1==num2);

//More examples
let k = num1 === num2;
console.log('The value of k is:', k);
let j = num1 == num2;
console.log('The value of j is:', j);
let a = num1 != num2;
console.log('The value of a is:', a);

//inequality operators
let numd = "23";
let numf = "20";
console.log('Using != operator:', numd != numf); //true

//Truth Table
console.log('true == true:', true == true); //true
console.log('true == false:', true == false); //false
console.log('false == false:', false == false); //true
console.log('true === true:', true === true); //true
console.log('true === false:', true === false);
console.log('false === false:', false === false); //true
console.log('true != false:', true != false); //true
console.log('true !== false:', true !== false); //true
console.log('false != false:', false != false); //false
console.log('false !== false:', false !== false); //false
console.log('true != true:', true != true); //false
console.log('true !== true:', true !== true); //false
console.log('false != true:', false != true); //true
console.log('false !== true:', false !== true); //true
console.log('5 == "5":', 5 == "5"); //true
console.log('5 === "5":', 5 === "5"); //false
console.log('5 != "5":', 5 != "5"); //false
console.log('5 !== "5":', 5 !== "5"); //true
console.log('0 == false:', 0 == false); //true
console.log('0 === false:', 0 === false); //false
console.log('0 != false:', 0 != false); //false
console.log('0 !== false:', 0 !== false); //true
console.log('1 == true:', 1 == true); //true
console.log('1 === true:', 1 === true); //false
console.log('1 != true:', 1 != true); //false
console.log('1 !== true:', 1 !== true); //true
console.log('"hello" == "hello":', "hello" == "hello"); //true
console.log('"hello" === "hello":', "hello" === "hello"); //true
console.log('"hello" != "hello":', "hello" != "hello"); //false
console.log('"hello" !== "hello":', "hello" !== "hello"); //false
console.log('"hello" == "world":', "hello" == "world"); //false

console.log('5 && "5":', 5 === "5");

let x = 12;
console.log('x>10 && x<20:', x>10 && x<20); //true
console.log('x<10 && x<20:', x>10 || x<20); 
console.log('x<10 || x<20:', x<10 || x<20);
console.log('x>10 || x>20:', x<10 || x<20);

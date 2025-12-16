/*
function syntax
1. function keyword.
2. name //follow the camel case convention.
3. parentheses () // parameters.
4. curly braces {} // function body.
function <name follow camel case>(parameters){
    // function body
}
*/
function introduction () {
    // function body
    console.log("I'm a js developer");
    console.log("I love coding");
    console.log("I love learning new technologies");
    console.log("");
}

//in order to use a function 
//you need to call it
//if you don't call the function
//the function will not be executed

/*
calling/invoking/executing a function
1. start with the function name
2. followed by parentheses ()
*/
introduction();
//function called above
//will execute the function body

//example 2
function newUser() {
    console.log("Welcome to our website");
    console.log("We're happy you joined us");
    console.log("Please notify us if there's any errors");
    console.log("");
}
newUser();

//example 3
function myPrettySister() {
    console.log("My little sister is unwell today");
    console.log ("Should i take her to the hospoital?");
    console.log("I hope she gets well soon");
    console.log("");
}
myPrettySister();

  function areaOfCircle(radius) {
    console.log(`Parameter radius is = ${radius}`);
    console.log(`Type of radius is = ${typeof radius}`);
  }

  //Takes :calling function senario
  /*
  1. You forget to give a parameter
  2. give a number as a radius
  3. create a variable and pass it as a parameter
  4. give the string parameter to your function
  5. create a variable (string) and give the function the string
    */
   let myVar = 55;
   let myStringVar = "Hello";
   let myString = "Hello";
   areaOfCircle(myStringVar);

   function areaCicle (radius) {
    console.log(`Parameter radius is = ${radius}`);
    console.log(`Type of radius is = ${typeof radius}`);
    let numberRadius = Number(radius);
    //NaN = Not a Number

    if(numberRadius) {
        console.log(`Radius is a number`);
        const area = 3.142 * numberRadius * numberRadius;
        console.log(`For radius ${numberRadius}, Area of Circle is = ${area}`);
    } else {
        console.log(`Radius is NOT a number`);
    }
    }
    //Takes :calling function senario
/*
1. You forget to give a parameter
2. give a number as a radius
3. create a variable and pass it as a parameter
4. give the string parameter to your function
5. create a variable (string) and give the function the string
*/
let abcd = 55;
areaCicle(abcd); //no parameter

//Passing multiple arguements to a function
//functnion has multiple parameters
/*
//sum is function (a,b){}
1. Create a function
2. have parameters num1 num2
3. check your parameters using console.log
4. check their types using typeof
5. calculate the sum of num1 and num2
*/
function sum(num1, num2){
    console.log(`Parameter num1 is = ${num1}`);
    console.log(`Type of num1 is = ${typeof num1}`);
    console.log(`Parameter num2 is = ${num2}`);
    console.log(`Type of num2 is = ${typeof num2}`);

let convertedNum1 = Number(num1);
let convertedNum2 = Number(num2);

if (convertedNum1 && convertedNum2) {
let sum = convertedNum2 + convertedNum1;
console.log(`The sum of ${convertedNum1}+${convertedNum2} =${sum}`)
}
else{
console.log(`Ensure your input are numbers`)
}

}
sum(12, 11)

/*
1. call your function
2. Forget parameters
3. Put the first parameter only second missing
4. put both parameters as numbers
5. Test other(boolean, string, null, undefined, etc)
*/

function sum(num1, num2){
    console.log(`Parameter num1 is = ${num1}`);
    console.log(`Type of num1 is = ${typeof num1}`);
    console.log(`Parameter num2 is = ${num2}`);
    console.log(`Type of num2 is = ${typeof num2}`);

let convertedNum1 = Number(num1);
let convertedNum2 = Number(num2);

if (convertedNum1 && convertedNum2) {
let sum = convertedNum2 + convertedNum1;
console.log(`The sum of ${convertedNum1}+${convertedNum2} =${sum}`)
}
else{
console.log(`Ensure your input are numbers`)
}

sum(true, 12);

}

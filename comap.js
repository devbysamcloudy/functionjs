//How to write condoitions
/*if (condition) {
//block of code to be executed if the condition is true
//reset of the code
//This code will be executed
//if the condition is truthy://true paart is truthy
}*/

/*if (true or truthy) {
-> This code will be executed
}
if (false or falsy) {
-> This code will be executed
}*/

//Example 1
let myVar = true; //falsy values: 0, null, undefined, NaN, "", false
if (myVar) {
    console.log("if function is executing");
    console.log('my Var is truthy = ${myVar} and type is ${typeof myVar}');
}

//Example 2
//truthy values
//true
//non-zero numbers (positive and negative)
//non-empty strings
//objects
//arrays

//else if condition
/* else -> you cannot use it by itself
else -> unset it if already have if or have else if
else -> does not need any condition
else{
    //if you buy milk
//buy bread
}
*/

let myVar2 = "";
if (myVar2){
    console.log("if block is executing");
    console.log(`my Var2 is truthy = ${myVar2} and type is ${typeof myVar2}`);
}
else {
    console.log("Else my var is falsy");
    console.log(`my Var2 is falsy = ${myVar2} and type is ${typeof myVar2}`);
}

//Example 3
let age = 18;
if(age >= 18) {
    console.log("You're old enough to marry");
}
else {
    console.log("You're not old enough to marry");
}

//Using statements on multiple conditions
let teenAge = prompt("Enter your age:");
console.log(`You entered ${teenAge}, and type is ${typeof teenAge}`);

//string -> number
//if(multiple) statements
//if else if else
    //type conversion -> teenAge = Number(teenAge);
//else if is not independent, it is dependent on if
//you can have multiple else if statements
//only one else statement
//else is optional
//you can have multiple else if statements
//once one condition is true, rest of the conditions will not be checked
//if none of the conditions are true, else block will be executed
//if all conditions are false and else block is not present, nothing will be executed

let newTeenAge = Number(teenAge);
console.log(`New converted teenAge is ${newTeenAge} and type is ${typeof newTeenAge}`);
if (newTeenAge) {
    //will execute if newTeenAge is a number and not NaN
    console.log("Hurray newTeenAge is converted successfully");
}
if (newTeenAge <12) {
alert(`${newTeenAge} is a teenager`);
}
 else if (newTeenAge <18) {
    alert(`${newTeenAge} is a teenager`);
}
else if(newTeenAge <30) {
    alert(`At this age ${newTeenAge} you can drink alcohol`);
}
else if(newTeenAge <45) {
    alert(`At this age ${newTeenAge} Clock is ticking you need to marry or get married soon`);
}
else if(newTeenAge <60) {
    alert(`At this age ${newTeenAge} you are an ancestor now`);
}
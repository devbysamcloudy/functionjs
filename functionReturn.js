/*
the return statemnt is only used inside a function
The return of a function has two cases
1. It exists the function

*/
function introduction () {
    // function body
    
    console.log("I'm a js developer");
    console.log("I love coding");
    console.log("I love learning new technologies");
    console.log("");
    return;
}

introduction();

//Example 2
function promptForAge(){
    let teenAge = prompt("Enter Your Age:");
    console.log(`teenAge ${teenAge}`);
    ageMessage(teenAge);
}

function ageMessage(age){
    console.log(`age is ${age} type of age is ${typeof age}`);
    let ageNumber = Number(age);
    if (!ageNumber ) {
        alert(`Age is not a number it is ${ageNumber}`);
        return;
    }
if (ageNumber <12) {
alert(`${ageNumber} is a child`);
return;
}
 if (ageNumber <18) {
    alert(`${ageNumber} is a teenager`);
    return
}
if(ageNumber <30) {
    alert(`At this age ${ageNumber} you can drink alcohol`);
    return;
}
if(ageNumber <45) {
    alert(`At this age ${ageNumber} Clock is ticking you need to marry or get married soon`);
    return;
}
if(ageNumber >=60) {
    alert(`At this age ${ageNumber} you are an ancestor now`);
    return;
}
}

function justReturn() {
    console.log("My function is called")
}
let x = justReturn();
console.log(`x is = ${x} and the type is ${typeof x}`);

/*Forget to have a return statement
empty return statement
return null check
return number 
return string 
*/
//Example 1
function codeCheck() {
    console.log("z is defined as")
     return ;
}
let z = codeCheck();
console.log(`z is = ${z} and the type is ${typeof z}`);

/*
1 Area of a circle
2. Perimeter of a circle
*/
/*
1. Create a variable and assign it to the function call of areCicle with any radius(number)
2. Create a variable assign the function areCicle console.log(areCircle), console.log(Variable) you should see both are functions
3. Create a variable and assign it to the function call of the created in line 2 with any radius(number)
Console the variable and check what you'll get.
*/ 

function promptForRadius() {
    let radius = prompt ("Enter your radius of the circle:")
    let Radius = Number(radius)

    if (Radius) {
        //do something
        console.log("num radius is a number", Radius);
    }
    else
    {
        alert("Radius is not a valid number. Enter a valid number......")
    }
}

function areaOfaCircle() {
    let radius1 = prompt("Please enter the radius:")
    let radius2 = Number(radius1);
    area = (3.142 * radius2 * radius2);
    console.log(`the area of a cicle is ${area} and the type is ${ typeof area}`);
}

function perimeterOfaCircle() {
let diameter1 = prompt("Enter diameter:")
let diameter2 = Number(diameter1);
if (!diameter2) {
    alert("Diameter is not a valid number. Enter a valid number......");
    return;
} else{
perimeter = (3.142 * diameter2);
    console.log(`The diameter is ${perimeter} and the type is ${ typeof perimeter}`);
}
}

let myVar = areCircle(10);
console.log(`my var is ${myVar}`);
let myVar2 = areaCircle(70);
console.log(`my var is ${areaCircle}`);
let myVar3 = areasCircle(90);
console.log(`my var3 is ${areasCircle}`);

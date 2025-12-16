let x = 30;
let y = x > 5;
console.log("y is ", y);
console.log(23>45);
console.log(23+10)
let m = 45 + 34;
console.log(m);

function func1() {
    return 11
}
console.log(func1());
let z = func1();
console.log(z);
let d = z + x;
console.log(d);
let t = d > z;
console.log(t);
let b = 34 * 44 / 22;
console.log(b);

function brax() {
    return false;
}
console.log(brax());
let c = brax();
let k = 33 > 77;
let a = c && k;

/*
1. Function Declarations (Named Functions)
Syntax:
function myFunction() {
  // code
}
Rules:
1. Can be called before they are defined (hoisted).
2. Must have a name.
3. Can return a value using return.
4. Can accept parameters.
5. Creates its own local scope for variables.
Example:

console.log(add(2, 3)); // Works due to hoisting
function add(a, b) {
  return a + b;
}

2. Function Expressions (Anonymous or Named)
Syntax:
const myFunc = function() {
  // code
};
Rules:
1. Cannot be called before they are defined (not hoisted).
2. Can be anonymous or named.
3. Can be assigned to variables, passed as arguments, or returned from other functions.
4. Often used for callbacks.
Example:

const greet = function(name) {
  return `Hello, ${name}`;
};

console.log(greet("Alice")); // Works
*/

//exercise
let blok = 445;
console.log("blok");
function king () {
    return String;
}
let j = blok || king();
console.log(j);
let sam = 76;
if (true) {
    function hank() {
        let d = 34;
        let e = 33;
        let g = d * e;
        console.log(g);
        return g;
    }
    
    hank();
}
console.log(sam); 

/*
1. Function Declarations (Named Functions)
Syntax:
function sayHello() {
    console.log("Hello");
}

Rules / Features:
Must have a name.
Hoisted: Can be called before they are defined in the code.
Can be used anywhere after declaration.
Creates its own local scope for variables.
Example
greet(); // Works because of hoisting
function greet() {
    console.log("Hi!");
}
2. Function Expressions
Syntax:
const sayHi = function() {
    console.log("Hi");
};

//Rules / Features:
Can be anonymous (no name) or named.
Not hoisted: Cannot be called before the line where it is defined.
Can be assigned to variables, passed as arguments, or returned from other functions.
Often used for callbacks.
Example:
const greet = function() {
    console.log("Hello!");
};
greet(); // Works
*/

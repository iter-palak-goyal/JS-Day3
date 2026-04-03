// Declaration
var a;
let b;
const c = 10;

// initialisation
a = 5;
b = 'hello';
// c = 25;

// re-declaration
var a = 12345678;
// let b = 12345678;
// const c = 12345678;

//printing
console.log(a);
console.log(b);
console.log(c);

//re-initialisation
let v1 = 1235975;
var v2 = 587483;
const v3 = 7890787;
// c = 12345678;

//re-assignment
v1 = "hi";
v2 = "hi";
// v3 = "hi";

//printing
console.log(v1);
console.log(v2);
console.log(v3);

//window object
// console.log(window.a);

//function
function myfunc1(a,b) {
  return a+b;
}
console.log(myfunc1(2,7));

//anonymous function
let x = (a,b) => a+b;
console.log(x(2,8));

//arrow function
let myFunc = (a,b) => {
  return a+b;
};
console.log(myFunc(2,9));

//function expression
let myFunc2 = function(a,b) {
  return a+b;
};
console.log(myFunc2(2,10));

function abc() {
  console.log(arguments);
};
abc(4,78,235,79,44);

// let arrow = () => {
//   console.log(arguments);
// };
// arrow(1,2,3,4,5,6,7,88,9);

if(true) {
  // const p = 300;
  // let q = 700;
  var r = 900;
}
console.log(r);

let z = 100;
if(true) {
  console.log(z);
  let y = "Hello";
  console.log(y);
}
console.log(z);
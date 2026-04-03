let c = function sum(a,b) {
  return a+b;
}
console.log(c(2,3));

function calc(a,b,operator) {
  if(operator === '+') {
    return a+b;
  }
  else if(operator === '-') {
    return a-b;
  }
  else if(operator === '*') {
    return a*b;
  }
  else if(operator === '/') {
    return a/b;
  }
  else {
    return "Invalid operator";
  }
}

calc(10,20,(a,b) => console.log(a+b));

console.log(c);
console.log(calc(2,3,'+'));
console.log(calc(2,3,'-'));
console.log(calc(2,3,'*'));
console.log(calc(2,3,'/'));
console.log(calc(2,3,'^'));  
function outer() {
  let a = 100;
  let b = 200;
  //closure object - created by parents function to pass on the properties which the child need.
  return function() {
    console.log(a, b);
  }
}
outer()();

//IIFE function - Immediately Invoked Function Expression
(function() {
  console.log("Heeloooo!!!");
})()
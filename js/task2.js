console.log("TASK 2: Closures and Arrow Functions");
function createCounter(start) {
  let count = start;

  return function () {
    console.log("Current count:", count);
    count++;
  };
}

console.log("1. Counter using regular inner function:");

const counterOne = createCounter(5);

counterOne();
counterOne();
counterOne();

console.log("------------------------------------");

function createArrowCounter(start) {
  let count = start;

  return () => {
    console.log("Current arrow counter count:", count);
    count++;
  };
}

console.log("2. Counter using arrow inner function:");

const counterTwo = createArrowCounter(10);

counterTwo();
counterTwo();
counterTwo();

console.log("------------------------------------");
console.log("3. Closure explanation:");

console.log(
  "The returned inner function remembers the outer variable 'count' even after the outer function has finished."
);

console.log(
  "This is why each call continues from the previous value instead of starting again."
);
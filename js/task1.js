console.log("TASK 1: Function Declarations vs Expressions + Hoisting");

console.log("1. Calling getCalculation('area') before all function definitions:");

try {
  const areaFunctionBeforeDefinitions = getCalculation("area");
  console.log("Area function found before definitions.");
  console.log("Circle area with value 10:", areaFunctionBeforeDefinitions("circle", 10));
} catch (error) {
  console.log("Error while calling area before definitions:", error.message);
}

console.log("------------------------------------");

console.log("2. Checking calculatePerimeter before initialization:");

try {
  console.log(calculatePerimeter("circle", 10));
} catch (error) {
  console.log("Function expression is not available before initialization:", error.message);
}

console.log("------------------------------------");

function calculateArea(shape, value) {
  if (shape === "circle") {
    return Math.PI * value * value;
  }

  if (shape === "square") {
    return value * value;
  }

  return "Unknown shape";
}

function getCalculation(type) {
  if (type === "area") {
    return calculateArea;
  }

  if (type === "perimeter") {
    return calculatePerimeter;
  }

  return function () {
    return "Unknown calculation type";
  };
}
const calculatePerimeter = function (shape, value) {
  if (shape === "circle") {
    return 2 * Math.PI * value;
  }

  if (shape === "square") {
    return 4 * value;
  }

  return "Unknown shape";
};

console.log("3. Calling functions after all definitions:");

const areaFunction = getCalculation("area");
const perimeterFunction = getCalculation("perimeter");

console.log("Circle area, radius 10:", areaFunction("circle", 10));
console.log("Square area, side 10:", areaFunction("square", 10));

console.log("Circle perimeter, radius 10:", perimeterFunction("circle", 10));
console.log("Square perimeter, side 10:", perimeterFunction("square", 10));

console.log("------------------------------------");

console.log("4. Direct calls after definitions:");

console.log("calculateArea('circle', 5):", calculateArea("circle", 5));
console.log("calculateArea('square', 5):", calculateArea("square", 5));
console.log("calculatePerimeter('circle', 5):", calculatePerimeter("circle", 5));
console.log("calculatePerimeter('square', 5):", calculatePerimeter("square", 5));

console.log("------------------------------------");

console.log("5. typeof checks:");

console.log("typeof calculateArea:", typeof calculateArea);
console.log("typeof calculatePerimeter:", typeof calculatePerimeter);
console.log("typeof getCalculation:", typeof getCalculation);
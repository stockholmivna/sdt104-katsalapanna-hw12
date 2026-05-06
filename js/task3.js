console.log("TASK 3: Scope, Parameters, and this Binding");
function greetUser(name = "Guest") {
  console.log("Hello, " + name + "!");
}

console.log("1. Default parameter:");

greetUser("Anna");
greetUser();

console.log("------------------------------------");

const user = {
  name: "Anna",

  sayHiRegular: function () {
    console.log("Regular function this.name:", this.name);
  },

  sayHiArrow: () => {
    console.log("Arrow function this.name:", this.name);
  }
};

console.log("2. this binding:");

user.sayHiRegular();
user.sayHiArrow();

console.log("------------------------------------");

console.log("3. Explanation of this:");

console.log(
  "Regular function: this refers to the object before the dot when the method is called."
);

console.log(
  "Arrow function: this is taken from the surrounding lexical scope, not from the object."
);

console.log("------------------------------------");

console.log("4. var and let behavior after loops:");

for (var i = 0; i < 3; i++) {
  console.log("Inside var loop, i:", i);
}

console.log("After var loop, i:", i);

for (let j = 0; j < 3; j++) {
  console.log("Inside let loop, j:", j);
}

try {
  console.log("After let loop, j:", j);
} catch (error) {
  console.log("After let loop, j is not accessible:", error.message);
}

console.log("------------------------------------");
console.log("5. Extra demonstration with setTimeout:");

for (var a = 0; a < 3; a++) {
  setTimeout(function () {
    console.log("var timeout a:", a);
  }, 100);
}

for (let b = 0; b < 3; b++) {
  setTimeout(function () {
    console.log("let timeout b:", b);
  }, 100);
}
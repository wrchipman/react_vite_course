const names = ["Dee", "Eli", "Fay"];
let called = 0; // was const, so adding to it threw a TypeError

// With var there was one person shared by every scheduled function,
// and it held "Fay" by the time the timers ran.
for (let i = 0; i < names.length; i++) {
  const person = names[i];
  setTimeout(function () {
    console.log("Now serving " + person);
  }, 100);
  called = called + 1;
}

console.log("Called: " + called);

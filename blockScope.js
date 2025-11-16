function exampleLet() {
  let name = "Shankar";
  if (true) {
    let name = "Shambhoo"; // different variable, block-scoped
    console.log("Inside let>> name is"+name); // Output: Shambhoo
  }
  console.log("Outer let >> name is "+name); // Output: Shankar
}

exampleLet();


function exampleConst() {
  const name = "Shankar";
  if (true) {
    // name = "Shambhoo"; // This will throw an error because `const` variables cannot be reassigned
    console.log("Inside const>>> name is "+name); // Output: John
  }
  console.log(name);
}

exampleConst();

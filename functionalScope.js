// function example() {
//   var message = "Hello";
 
//  // function-scoped : accessible only inside this function 
//     console.log(message); // Output: Hello
//   }
//   console.log(message); // ReferenceError: message is not defined
// example();


function testScope(){
    if(true){
        var oldVar ="I am a var";  // function-scoped
        let newLet ="I am a let"; // block-scoped
        const constant ="I am a const"; // block-scoped
    }
    console.log(oldVar); // Output : I am a var
//    console.log(newLet); // Error : not defined
 //   console.log(constant); // Error : not defined
}

testScope();
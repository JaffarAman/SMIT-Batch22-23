// function greet(userName = "") {
// //   var userName = "sufiyan";

//   alert("HELLO " + userName);
// }

// // call / invoke

// greet("Jaffar");

// console.log(userName)

// function add() {
//   var num1 = 100;
//   var num2 = 200;
//   var res = num1 + num2;
//   return
// }

// var result = add();

// console.log(result)

// function getFullName(firstName = "", lastName = "") {
//   var fullName = firstName + " " + lastName;
//   return fullName;

//   return true
// }

// var fullName = getFullName("Jaffar" , "Aman")

// console.log(fullName)

// function getValue() {

//     // get element
//     var inputElement = document.getElementById("userName");

//   console.log("getValue", inputElement.value);
// //   console.log("getValue", inputElement.value);

// //   alert(inputElement.value)
// }

// function setValue(){
// //  element get hoga
//     var inputElement = document.getElementById("userName")
//     console.log(inputElement.value)

//     // element ki value ko set kr rhy ho
//     inputElement.value = "Jaffar Aman"
// }

function setInputValue(value) {
  var input = document.getElementById("input");
  //   console.log("setInputValue", input);
  input.value += value;
}

function calcAns() {
  var input = document.getElementById("input");
  var ans = eval(input.value);
  console.log("ans", ans);
  input.value = ans
}

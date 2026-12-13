// ``

// var userName = `Jaffar`;
// console.log(typeof userName)

// // "" , ''

// // ``

// // document.write("<h1>" + userName + "</h1>");

// // "userName"

// Back tick -- Template literals
// var userName = "Jaffar Aman";

// document.write(`<h1> HELLO ${userName} </h1>`)

// var str = "ahjksdhkjas  aqdlkaj
// aksdjlkas kasjdlk ajk j
// aksjdlkasd
// ajlskd"

// var str = `djlkasdlk
// asjdashd
// jkahsdjkashd

// ajkshdjkasd

// ajlksdlkasd
// jlasdlasd
// asjhd`

// var parent = document.getElementById("parent");
// var arr = ["car 1", "car 2", "car 3", ];

// for (var i = 0; i < arr.length; i++) {
//   parent.innerHTML += ` <div class="card">
//         <img
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlFcUJt0cOlkHZyn9H9fzuHNnLp0tU4kkZhhKhoFTtnA&s=10"
//           alt=""
//         />
//         <h1> ${arr[i]} </h1>
//         <p>CARD Desc</p>
//       </div>`;
// }

// parent.innerHTML = `
//   <div class="card">
//         <img
//           src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQlFcUJt0cOlkHZyn9H9fzuHNnLp0tU4kkZhhKhoFTtnA&s=10"
//           alt=""
//         />
//         <h1>CARD JAVASCRIPT</h1>
//         <p>CARD Desc</p>
//       </div>`;

// parent.innerHTML = "<h1>JAFFAR AMAN</h1>"

// var h1 = document.createElement("h1")

// h1.innerHTML = "HELLO WORLD"

// parent.append(h1)

var parent = document.getElementById("parent");

function addNote() {
  var input = document.getElementById("input");
  // console.log("addNote", input.value);

  // validation
  if (input.value.length < 3) {
    return alert("Invalid Value");
  }

  // create card
  var cardUI = `<div class="card">
      <h1> ${input.value} </h1>

      <button onclick="editNote(this)" >Edit</button>
      <button onclick="deleteNote(this)" >Delete</button>
    </div> `;

  parent.innerHTML += cardUI;
  input.value = "";
}

function deleteNote(deleteBtn) {
  console.log("deleteNote", deleteBtn.parentNode);
  deleteBtn.parentNode.remove();
}

function editNote(editBtn) {
  // console.log("editNote" , editBtn.previousElementSibling);

  var h1Element = editBtn.previousElementSibling;

  var editValue = prompt("Enter edit value");
  console.log("editValue", editValue);

  h1Element.innerHTML = editValue;
}

function deleteAll() {
  parent.innerHTML = "";
}

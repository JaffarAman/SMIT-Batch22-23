// var std = {
//   firstName: "Jaffar",
//   lastName: "Aman",
//   getFullName: function () {
//     var fullName = `${this.firstName} ${this.lastName}`;
//     return fullName;

//     // console.log("getFullName");

//     // console.log(this.firstName + " " + this.lastName)
//     // // console.log(std.firstName)
//     // console.log(firstName + " " + lastName)
//   },
// };

// var stdFullName = std.getFullName();
// console.log("stdFullName", stdFullName);

var stdObj1 = {
  fullName: "Jaffar Aman",
  email: "jaffar@gmail.com",
  courses: ["html", "css", "javascript"],
  scores: {
    html: 80,
    css: 75,
    js: 85,
  },
  getTotalMarks: function () {
    var total = this.scores.html + this.scores.css + this.scores.js;
    return total;
  },
  calcPercentage: function () {
        return (this.getTotalMarks() / 300) * 100
  },
};

var per = stdObj1.calcPercentage()

console.log(per)
// var stdObj2 = {
//   fullName: "Jaffar Aman",
//   email: "jaffar@gmail.com",
//   courses: ["html", "css", "javascript"],
//   scores: {
//     html: 80,
//     css: 75,
//     js: 85,
//   },

// };
// var stdTotalMarks = stdObj.getTotalMarks();

// console.log("stdTotalMarks" , stdTotalMarks);

// // console.log(stdObj.scores.html + stdObj.scores.css + stdObj.scores.js )

let age = 42;
const firstName = "Jennifer";
let isStudent = true; 
console.log(age);
console.log(firstName);
console.log(isStudent);
document.getElementById("Age").textContent = age;
document.getElementById("Name").textContent = firstName;
document.getElementById("Student").textContent = isStudent ? "Yes" : "No";
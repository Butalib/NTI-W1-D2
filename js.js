// Get Employee Data

const name = prompt("Enter Employee Name:");

const age = Number(prompt("Enter Employee Age:"));

const experience = Number(prompt("Enter Years Of Experience:"));

const rating = Number(prompt("Enter Self Rating (1-10):"));

const baseSalary = Number(prompt("Enter Base Salary:"));


// Job Category (if / else)
let category;

if (experience < 2) {
    category = "Junior";
}
else if (experience <= 5) {
    category = "Mid-Level";
}
else if (experience <= 10) {
    category = "Senior";
}
else {
    category = "Expert";
}



let performance;

switch (true) {

    case (rating >= 9):
        performance = "Excellent";
        break;

    case (rating >= 7):
        performance = "Good";
        break;

    case (rating >= 5):
        performance = "Average";
        break;

    default:
        performance = "Needs Improvement";
}


// Bonus

let bonusPercentage;

if (experience <= 2) {
    bonusPercentage = 0.10;
}
else if (experience <= 5) {
    bonusPercentage = 0.15;
}
else {
    bonusPercentage = 0.20;
}

const bonus = baseSalary * bonusPercentage;

const finalSalary = baseSalary + bonus;


// Work Shift

const currentHour = new Date().getHours();
//local date from the user system and get the current hour from it by using the getHours() method.

let shift;

if (currentHour >= 9 && currentHour < 18) {
    shift = "Day Shift";
}
else {
    shift = "Night Shift";
}


// Console

console.log(" Employee Report");

console.log("Name:", name);
console.log("Age:", age);
console.log("Experience:", experience);
console.log("Category:", category);
console.log("Performance:", performance);
console.log("Base Salary:", baseSalary);
console.log("Bonus:", bonus);
console.log("Final Salary:", finalSalary);
console.log("Shift:", shift);


// Alert
alert(
`Employee Report

Name: ${name}

Category: ${category}

Performance: ${performance}

Final Salary: ${finalSalary}

Shift: ${shift}`
);


// DOM

document.getElementById("report").innerHTML = `
<p><strong>Name:</strong> ${name}</p>
<p><strong>Age:</strong> ${age}</p>
<p><strong>Experience:</strong> ${experience} Years</p>
<p><strong>Job Category:</strong> ${category}</p>
<p><strong>Self Rating:</strong> ${rating}</p>
<p><strong>Performance:</strong> ${performance}</p>
<p><strong>Base Salary:</strong> ${baseSalary}</p>
<p><strong>Bonus:</strong> ${bonus}</p>
<p><strong>Final Salary:</strong> ${finalSalary}</p>
<p><strong>Current Hour:</strong> ${currentHour}</p>
<p><strong>Work Shift:</strong> ${shift}</p>
`;
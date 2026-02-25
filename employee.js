// Create Employee array
let employees = [
    { name: "Farhana", age: 22, designation: "Developer" },
    { name: "Rahul", age: 25, designation: "Tester" },
    { name: "Aisha", age: 24, designation: "Designer" },
    { name: "Karthik", age: 27, designation: "Manager" }
];

// Print all employee details in console
employees.forEach(function(emp) {
    console.log("Name: " + emp.name);
    console.log("Age: " + emp.age);
    console.log("Designation: " + emp.designation);
    console.log("----------------------");
});
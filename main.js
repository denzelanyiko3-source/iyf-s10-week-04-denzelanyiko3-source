let myName = "Denzel"; // your name (string)
let myAge = 18; // your age (number)
let isStudent = true; // whether you're a student (boolean)
let favoriteColors = ["blue", "black", "white"]; // an array 
let today = new Date(); // today's date

// Console log each with descriptive message
console.log("My name is: " + myName);
console.log("I am " + myAge + " years old.");
console.log("Am I a student? " + isStudent);
console.log("My favorite colors are: " + favoriteColors.join(", ") + ".");
console.log("Today's date is: " + today.toDateString());

// Challenge: age conversions
let ageInDays = Math.round(myAge * 365.25); // approximate including leap years
let ageInHours = ageInDays * 24;
let yearWillTurn100 = today.getFullYear() + (100 - myAge);

console.log("My age in days (approx): " + ageInDays + " days.");
console.log("My age in hours (approx): " + ageInHours + " hours.");
console.log("I will turn 100 in the year: " + yearWillTurn100 + ".");


let firstName = "Denzel";
let lastName = "Anyiko";

// Concatenation
let fullName = firstName + " " + lastName;

// Template literals (preferred)
let greeting = `Hello, ${firstName}!`;
let message = `Your name has ${firstName.length} characters.`;

// String methods
console.log(fullName.toUpperCase());
console.log(fullName.toLowerCase());
console.log(fullName.includes("John"));



// Function declaration
function greet(name) {
    return `Hello, ${name}!`;
}


// Function expression
const add = function(a, b) {
    return a + b;
};

// Arrow function
const multiply = (a, b) => a * b;

// Arrow function with body
const divide = (a, b) => {
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;
};

// Exercise 2 functions
function calculateArea(width, height) {
    return width * height;
}

function celsiusToFahrenheit(celsius) {
    return (celsius * 9) / 5 + 32;
}

function isEven(number) {
    return number % 2 === 0;
}

function getInitials(fullName) {
    if (!fullName || typeof fullName !== "string") return "";
    const parts = fullName.trim().split(/\s+/);
    if (parts.length === 0) return "";
    const initials = parts.map(part => part[0].toUpperCase()).join("");
    return initials;
}

function reverseString(str) {
    if (typeof str !== "string") return "";
    return str.split("").reverse().join("");
}


console.log("calculateArea(5, 10) =>", calculateArea(5, 10));
console.log("celsiusToFahrenheit(0) =>", celsiusToFahrenheit(0));
console.log("isEven(4) =>", isEven(4));
console.log("isEven(7) =>", isEven(7));
console.log("getInitials('John Doe') =>", getInitials("John Doe"));
console.log("reverseString('hello') =>", reverseString("hello"));



//calculateTip
function calculateTip(bill, tipPercent = 15) {
    if (typeof bill !== "number" || bill < 0) return 0;
    if (typeof tipPercent !== "number" || tipPercent < 0) return 0;
    return (bill * tipPercent) / 100;
}

console.log("calculateTip(100) =>", calculateTip(100));
console.log("calculateTip(100, 20) =>", calculateTip(100, 20));

//Build these programs
function printNumbers1To100() {
    for (let i = 1; i <= 100; i++) {
        console.log(i);
    }
}

function printEvenNumbers1To50() {
    for (let i = 2; i <= 50; i += 2) {
        console.log(i);
    }
}

function fizzBuzz1To100() {
    for (let i = 1; i <= 100; i++) {
        if (i % 15 === 0) console.log("FizzBuzz");
        else if (i % 3 === 0) console.log("Fizz");
        else if (i % 5 === 0) console.log("Buzz");
        else console.log(i);
    }
}

function printTriangleOfStars(rows) {
    let line = "";
    for (let i = 1; i <= rows; i++) {
        line += "*";
        console.log(line);
    }
}
console.log("printNumbers1To100 (first 10 shown)");
for (let i = 1; i <= 10; i++) console.log(i);

console.log("printEvenNumbers1To50 (first 10 shown)");
for (let i = 2; i <= 20; i += 2) console.log(i);

console.log("fizzBuzz1To100 (first 15 shown)");
for (let i = 1; i <= 15; i++) {
    if (i % 15 === 0) console.log("FizzBuzz");
    else if (i % 3 === 0) console.log("Fizz");
    else if (i % 5 === 0) console.log("Buzz");
    else console.log(i);
}

console.log("printTriangleOfStars(5)");
printTriangleOfStars(5);


function greet(name = "Guest", greeting = "Hello") {
    return `${greeting}, ${name}!`;
}

console.log(greet());              // Hello, Guest!
console.log(greet("Alice"));       // Hello, Alice!
console.log(greet("Bob", "Hi"));   // Hi, Bob!



function getDayName(dayNumber) {
    switch (dayNumber) {
        case 0:
            return "Sunday";
        case 1:
            return "Monday";
        case 2:
            return "Tuesday";
        case 3:
            return "Wednesday";
        case 4:
            return "Thursday";
        case 5:
            return "Friday";
        case 6:
            return "Saturday";  
        default:
            return "Invalid day";
    }
}

console.log(getDayName(0)); // Sunday
console.log(getDayName(3)); // Wednesday
console.log(getDayName(6)); // Saturday
console.log(getDayName(7)); // Invalid day


// For loop
for (let i = 0; i < 5; i++) {
    console.log(i);
}

// While loop
let count = 0;
while (count < 5) {
    console.log(count);
    count++;
}

// For...of (arrays)
const colors = ["red", "green", "blue"];
for (const color of colors) {
    console.log(color);
}
//Mini-Calculator
function add(a, b) {
    return a + b;
}

function subtract(a, b) {
    return a - b;
}


function multiply(a, b) {
    return a * b;
}


function divide(a, b) {
    // Your code (handle zero!)
    if (b === 0) {
        return "Cannot divide by zero";
    }
    return a / b;

}

function calculate(num1, operator, num2) {
    switch (operator) {
        case "+":
            return add(num1, num2);
        // Add remaining cases
        case "-":
            return subtract(num1, num2);
        case "*":
            return multiply(num1, num2);
        case "/":
            return divide(num1, num2);

        default:
            return "Invalid operator";
    }
}

// Test
console.log(calculate(10, "+", 5)); // 15
console.log(calculate(10, "-", 5)); // 5
console.log(calculate(10, "*", 5)); // 50
console.log(calculate(10, "/", 5)); // 2
console.log(calculate(10, "/", 0)); // Cannot divide by zero
console.log(calculate(10, "^", 5)); // Invalid operator



const numbers = [5, -3, 12, 0, 8];

// forEach - do something with each element
numbers.forEach(num => console.log(num * 2));

// map - transform each element
const doubled = numbers.map(num => num * 2);

// filter - keep elements that pass a test
const evenNumbers = numbers.filter(num => num % 2 === 0);

// find - get first element that passes test
const firstEven = numbers.find(num => num % 2 === 0);

// reduce - combine all elements
const sum = numbers.reduce((total, num) => total + num, 0);

// includes - check if element exists
console.log(numbers.includes(3)); // true

// Array method tasks
function doubleNumbers(numbers) {
    if (!Array.isArray(numbers)) return [];
    return numbers.map(n => n * 2);
}

function filterNegativeNumbers(numbers) {
    if (!Array.isArray(numbers)) return [];
    return numbers.filter(n => n >= 0);
}

function findFirstGreaterThan10(numbers) {
    if (!Array.isArray(numbers)) return undefined;
    return numbers.find(n => n > 10);
}

function productOfNumbers(numbers) {
    if (!Array.isArray(numbers)) return 0;
    if (numbers.length === 0) return 0;
    return numbers.reduce((prod, n) => prod * n, 1);
}
    



console.log("doubleNumbers(numbers) =>", doubleNumbers(numbers));
console.log("filterNegativeNumbers(numbers) =>", filterNegativeNumbers(numbers));
console.log("findFirstGreaterThan10(numbers) =>", findFirstGreaterThan10(numbers));
console.log("productOfNumbers(numbers) =>", productOfNumbers(numbers));

// Creating objects
const person = {
    firstName: "Denzel",
    lastName: "Anyiko",
    age: 30,
    isStudent: false,
    hobbies: ["reading", "coding", "gaming"],
    address: {
        city: "New York",
        country: "USA"
    }
};

// Accessing properties
console.log(person.firstName);         // Dot notation

console.log(person["lastName"]);       // Bracket notation
console.log(person.address.city);      // Nested

// Modifying properties
person.age = 31;
person.email = "denzelanyiko3@gmail.com";     // Add new property
delete person.isStudent;               // Remove property


const students = [
    { name: "Alice", age: 22, grade: 85, major: "CS" },
    { name: "Bob", age: 20, grade: 72, major: "Math" },
    { name: "Charlie", age: 23, grade: 90, major: "CS" },
    { name: "Diana", age: 21, grade: 88, major: "Physics" },
    { name: "Eve", age: 22, grade: 95, major: "CS" }
];

// Your tasks - use array methods to solve each problem

// 1. Get all student names
const names = students.map(student => student.name);

// 2. Get students with grade > 80
const highAchievers = students.filter(student => student.grade > 80);

// 3. Find the student named "Charlie"
const charlie = students.find(student => student.name === "Charlie");

// 4. Calculate average grade
const avgGrade = students.reduce((total, student) => total + student.grade, 0) / students.length;

// 5. Get CS majors only
const csMajors = students.filter(student => student.major === "CS");

// 6. Sort by grade (highest first)
const sortedByGrade = [...students].sort((a, b) => b.grade - a.grade);

// 7. Check if any student has grade > 90
const hasTopStudent = students.some(student => student.grade > 90);

// 8. Check if all students are passing (grade >= 60)
const allPassing = students.every(student => student.grade >= 60);

console.log("Names:", names);
console.log("High Achievers:", highAchievers);
console.log("Charlie:", charlie);
console.log("Average Grade:", avgGrade);
console.log("CS Majors:", csMajors);
console.log("Sorted by Grade:", sortedByGrade);
console.log("Has Top Student (>90):", hasTopStudent);
console.log("All Passing (>=60):", allPassing); 


// Grade Tracker Object
const gradeTracker = {
    students: [],
    
    // Add a new student
    addStudent(name, grades) {
        // grades is an object: { math: 85, english: 90, ... }
        this.students.push({ name, grades });
    },
    
    // Get a student by name
    getStudent(name) {
        // Return student object or null
        return this.students.find(student => student.name === name) || null;
    },
    
    // Calculate a student's average
    getStudentAverage(name) {
        // Return average of all their grades
        const student = this.getStudent(name);
        if (!student) return 0;
        const total = Object.values(student.grades).reduce((sum, grade) => sum + grade, 0);
        return total / Object.keys(student.grades).length;
    },
    
    // Get class average for a subject
    getSubjectAverage(subject) {
        // Return average grade for that subject across all students
        const total = this.students.reduce((sum, student) => sum + (student.grades[subject] || 0), 0);
        return total / this.students.length;
    },
    
    // Get top performer
    getTopStudent() {
        // Return student with highest overall average
        return this.students.reduce((topStudent, currentStudent) => {
            return this.getStudentAverage(currentStudent.name) > this.getStudentAverage(topStudent.name) ? currentStudent : topStudent;
        });
    },
    
    // Get students needing help (average < 70)
    getStrugglingStudents() {
        // Return array of students
        return this.students.filter(student => this.getStudentAverage(student.name) < 70);
    },

    // Get letter grade
    getLetterGrade(score) {
         // A: 90+, B: 80-89, C: 70-79, D: 60-69, F: below 60
        if (score >= 90) return "A";
        if (score >= 80) return "B";
        if (score >= 70) return "C";
        if (score >= 60) return "D";
        return "F";
    },
        
    
    
    // Generate report card
    generateReportCard(name) {
        // Return formatted string with all grades and average
        const student = this.getStudent(name);
        if (!student) return "Student not found.";
        const average = this.getStudentAverage(name);
        const letterGrade = this.getLetterGrade(average);
        let report = `Report Card for ${student.name}:\n`;
        for (const [subject, grade] of Object.entries(student.grades)) {
            report += `  ${subject}: ${grade}\n`;
        }
        report += `Average: ${average.toFixed(2)} (${letterGrade})`;
        return report;
    }
};

// Test the grade tracker
gradeTracker.addStudent("Alice", { math: 85, english: 90, science: 80 });
gradeTracker.addStudent("Bob", { math: 70, english: 75, science: 65 });
gradeTracker.addStudent("Charlie", { math: 95, english: 92, science: 88 });

console.log(gradeTracker.getStudent("Alice"));
console.log("Alice's Average:", gradeTracker.getStudentAverage("Alice"));
console.log("Math Average:", gradeTracker.getSubjectAverage("math"));
console.log("Top Student:", gradeTracker.getTopStudent());
console.log("Struggling Students:", gradeTracker.getStrugglingStudents());
console.log(gradeTracker.generateReportCard("Charlie"));    




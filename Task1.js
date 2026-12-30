
// ==========================================
// STUDENT RESULT CALCULATOR
// ==========================================

// 1. Create an array of student objects

const students = [
    {
        id: 101,
        name: "Rahul",
        marks: {
            English: 85,
            Maths: 92,
            Science: 88,
            Computer: 95,
            Gujarati: 80
        }
    },
    {
        id: 102,
        name: "Priya",
        marks: {
            English: 75,
            Maths: 82,
            Science: 78,
            Computer: 85,
            Gujarati: 80
        }
    },
    {
        id: 103,
        name: "Amit",
        marks: {
            English: 45,
            Maths: 55,
            Science: 60,
            Computer: 50,
            Gujarati: 65
        }
    },
    {
        id: 104,
        name: "Neha",
        marks: {
            English: 95,
            Maths: 98,
            Science: 92,
            Computer: 96,
            Gujarati: 94
        }
    },
    {
        id: 105,
        name: "Karan",
        marks: {
            English: 30,
            Maths: 45,
            Science: 55,
            Computer: 60,
            Gujarati: 50
        }
    }
];

// 2. Define constants

const TOTAL_SUBJECTS = 5;
const MAX_MARKS = 100;
const PASS_MARKS = 35;
const MAX_TOTAL = TOTAL_SUBJECTS * MAX_MARKS;


// 3. Calculate total marks

function calculateTotal(marks) {
    let total = 0;

    for (let subject in marks) {
        total += marks[subject];
    }

    return total;
}


// 4. Calculate percentage

function calculatePercentage(total) {
    return (total / MAX_TOTAL) * 100;
}


// 5. Calculate grade

function calculateGrade(percentage) {

    if (percentage >= 90) {
        return "A+";
    } 
    else if (percentage >= 80) {
        return "A";
    } 
    else if (percentage >= 70) {
        return "B";
    } 
    else if (percentage >= 60) {
        return "C";
    } 
    else if (percentage >= 40) {
        return "D";
    } 
    else {
        return "F";
    }
}


// 6. Calculate PASS or FAIL

function calculateResult(marks) {

    for (let subject in marks) {

        if (marks[subject] < PASS_MARKS) {
            return "FAIL";
        }
    }

    return "PASS";
}


// 7. Display individual student report

function displayStudent(student) {

    const total = calculateTotal(student.marks);
    const percentage = calculatePercentage(total);
    const grade = calculateGrade(percentage);
    const result = calculateResult(student.marks);

    console.log("----------------------------------");
    console.log(`Student ID: ${student.id}`);
    console.log(`Student Name: ${student.name}`);

    console.log("Subject-wise Marks:");

    for (let subject in student.marks) {
        console.log(`${subject}: ${student.marks[subject]}`);
    }

    console.log(`Total Marks: ${total}/${MAX_TOTAL}`);
    console.log(`Percentage: ${percentage.toFixed(2)}%`);
    console.log(`Grade: ${grade}`);
    console.log(`Result: ${result}`);
}


// 8. Display all student reports

console.log("========== STUDENT RESULT REPORT ==========");

for (let student of students) {
    displayStudent(student);
}


// 9. Find topper

function findTopper(students) {

    let topper = students[0];

    for (let student of students) {

        let currentPercentage = calculatePercentage(
            calculateTotal(student.marks)
        );

        let topperPercentage = calculatePercentage(
            calculateTotal(topper.marks)
        );

        if (currentPercentage > topperPercentage) {
            topper = student;
        }
    }

    return topper;
}

const topper = findTopper(students);

console.log("\n========== CLASS TOPPER ==========");
console.log(`Name: ${topper.name}`);
console.log(`ID: ${topper.id}`);

console.log(
    `Percentage: ${
        calculatePercentage(
            calculateTotal(topper.marks)
        ).toFixed(2)
    }%`
);


// 10. Calculate class average percentage

function calculateClassAverage(students) {

    let totalPercentage = 0;

    for (let student of students) {

        const total = calculateTotal(student.marks);

        totalPercentage += calculatePercentage(total);
    }

    return totalPercentage / students.length;
}

const classAverage = calculateClassAverage(students);

console.log("\n========== CLASS AVERAGE ==========");
console.log(`Class Average: ${classAverage.toFixed(2)}%`);


// 11. Search student by ID

function searchStudentById(id) {

    const student = students.find(function(student) {
        return student.id === id;
    });

    if (student) {

        console.log("\n========== SEARCH RESULT ==========");
        displayStudent(student);

    } else {

        console.log(`Student with ID ${id} not found.`);
    }
}


// 12. Search student

searchStudentById(103);

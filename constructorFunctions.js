/**
 * Define the Course and Assignment concepts using the constructor functions
 */



// Prints info about a course and all of its assignments
function courseInfo() {
  console.log(
    "Course: " + this.courseName +
    "  |  Instructor: " + this.instructor +
    "  |  Credit Hours: " + this.creditHours
  );

  console.log("Assignments >>>");
  for (let a of this.assignments) { //loop through assignments array
    a.printAssignment(); //call method to display each assignment
  }
}

// Prints info about a single assignment
function printAssignment() {
  console.log("Title: " + this.title + " | Due Date: " + this.dueDate);
}

// Constructor functions

// Constructor for Assignment objects
function Assignment(title, dueDate) {
  this.title = title;
  this.dueDate = dueDate;
  this.printAssignment = printAssignment; // method reference
}

// Constructor for Course objects
function Course(courseName, instructor, creditHours, assignments) {
  this.courseName = courseName;
  this.instructor = instructor;
  this.creditHours = creditHours;
  this.assignments = assignments;        // array of Assignment objects
  this.courseInfo = courseInfo;          // method reference
}

// Create the objects using the constructor functions 

// Assignment objects 
let a1 = new Assignment("Project Proposal", "Jan 15");
let a2 = new Assignment("Midterm Report", "Feb 20");
let a3 = new Assignment("Final Report", "Mar 30");
let a4 = new Assignment("Presentation", "Apr 10");

// Course objects 
let c1 = new Course("Software Engineering", "Dr. Pepper", 3, [a1, a2]); //same data as given

let c2 = new Course("Data Science","Dr. Evil", 6, [a3, a4]); //same data

// Display info

c1.courseInfo();
c2.courseInfo();


/**
 * Define the Course and Assignment concepts using the class notations
 */



//  Class representing an Assignment object 

class Assignment {
  constructor(title, dueDate) {
    this.title = title; //stores assignment title
    this.dueDate = dueDate; //stores assignment due date
  }

  // Prints details about this single assignment
  printAssignment() {
    console.log("Title: " + this.title + " | Due Date: " + this.dueDate);
  }
}

//Class representing a Course object

class Course {
  constructor(courseName, instructor, creditHours, assignments) {
    this.courseName = courseName; //stores the name of the course
    this.instructor = instructor; //stores intructor's name
    this.creditHours = creditHours; //stores credit hours
    this.assignments = assignments;  // array of Assignment objects
  }

  // Prints full course info and all assignments
  courseInfo() {
    console.log(
      "Course: " + this.courseName +
      "   |   Instructor: " + this.instructor +
      "   |   Credit Hours: " + this.creditHours
    );

    console.log("Assignments >>>");
    for (let a of this.assignments) { //loop through assignments list
      a.printAssignment(); //call display function on each 
    }
  }
}


// Assignment instances (same data)
let a1 = new Assignment("Project Proposal", "Jan 15");
let a2 = new Assignment("Midterm Report", "Feb 20");
let a3 = new Assignment("Final Report", "Mar 30");
let a4 = new Assignment("Presentation", "Apr 10");

// Course instances (same data)
let c1 = new Course("Software Engineering", "Dr. Pepper", 3,[a1, a2]);

let c2 = new Course("Data Science", "Dr. Evil", 6, [a3, a4]);

// Display info


c1.courseInfo();
c2.courseInfo();

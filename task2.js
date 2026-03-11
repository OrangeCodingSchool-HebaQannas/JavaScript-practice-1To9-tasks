let mark = 85;
let grade;

if (mark >= 90 && mark <= 100) grade = "A+";
else if (mark <= 89 && mark >=80) grade = "A";
else if (mark <= 79 && mark >=70) grade = "B";
else if (mark <=69 && mark >=60) grade = "C";
else if(mark <=59 && mark >=50) grade = "D";
else grade = "F";

document.write("Student Mark result: " + grade);
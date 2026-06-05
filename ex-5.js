function calculateStudentGrade(score) {
  // Start coding here
  if (score >= 0 && score <= 59) {
      return "F";
  } else if (score >= 60 && score <= 69) {
      return "D";
  } else if (score >= 70 && score <= 79) {
      return "C";
  } else if (score >= 80 && score <= 89) {
      return "B";
  } else if (score >= 90 && score <= 100) {
      return "A";
  } else {
      return "F";
    }
}

// Example case
let johnGrade = calculateStudentGrade(30);
console.log(johnGrade);
let lisaGrade = calculateStudentGrade(73);
console.log(lisaGrade);
let janeGrade = calculateStudentGrade(80);
console.log(janeGrade);
let jjGrade = calculateStudentGrade(60);
console.log(jjGrade);
let alexGrade = calculateStudentGrade(90);
console.log(alexGrade);

console.log(`John grade is ${johnGrade}`);
console.log(`Lisa grade is ${lisaGrade}`);
console.log(`Jane grade is ${janeGrade}`);
console.log(`JJ grade is ${jjGrade}`);
console.log(`Alex grade is ${alexGrade}`);

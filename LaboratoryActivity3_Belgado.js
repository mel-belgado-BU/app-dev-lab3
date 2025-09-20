const uniqueBaseNumber = 3; //unique number based from my student id
const score = uniqueBaseNumber * 10 + 5;
const rows = uniqueBaseNumber + 2;
const n = uniqueBaseNumber + 10;

console.log(`Your grade is: ${calculateGrade(score)}`);
showStars(rows);
console.log(`Is it prime? ${isPrime(n)}`);
multiplicationTable(uniqueBaseNumber);
//Problem 1: Grade Calculator
function calculateGrade(score){
    if(score >= 90) return 'A';
    if(score >= 80) return 'B';
    if(score >= 70) return 'C';
    if(score >= 60) return 'D';
    if(score < 60) return 'F'; // :(
}
//Problem 2: Star Pattern
function showStars(rows){
    for(let i = 1; i < rows; i++){
        let stars = '';
        for(let j = 0; j < i; j++){
            stars += '*';
        }
        console.log(stars); 
    }
}
//Problem 3: Prime Number Checker
function isPrime(n) {
  for (let factor = 2; factor < n; factor++)
    if (n % factor === 0) return false; 

  return true; 
}
//Problem 4: Multiplication Table
function multiplicationTable(uniqueBaseNumber){
  for(let i = 1; i <= 10; i++){
    console.log(`${uniqueBaseNumber} x ${i} = ${uniqueBaseNumber * i}`);
  }
}
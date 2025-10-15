
  
  
  
  // Section A: Fundamentals


// 1. Grade Calculator (5 Marks)
// Write a function calculateGrade(score) that takes a numerical score from 0 to 100 and returns a letter grade based on the following scale:
// 90-100: 'A'
// 80-89: 'B'
// 70-79: 'C'
// 60-69: 'D'
// 0-59: 'F'
// Example:
// Input: calculateGrade(85)
// Output: 'B'

// answer:


//  function   calGrade  (score) {
//   if (score >= 90 && score <= 100) return 'A';
//   else if (score >= 80) return 'B';
//   else if (score >= 70) return 'C';
//   else if (score >= 60) return 'D';
//   else return 'F';
// }
// console.log(calGrade(85));



// 2. Even or Odd (5 Marks)
// Write a function isEvenOrOdd(number) that takes an integer and returns the string "Even" if the number is even, and "Odd" if the number is odd.
// Example:
// Input: isEvenOrOdd(10)
// Output: 'Even'


// answer: 
 
// function EvenOrOdd( number){
//     if(number % 2 ===0) return " even" ;
//     else return " odd";


// }
// console.log( EvenOrOdd(10));



// 3. Vowel Counter (5 Marks)
// Write a function countVowels(str) that takes a string and returns the number of vowels (a, e, i, o, u, both lowercase and uppercase) in the string.
// Example:
// Input: countVowels("Hello World")
// Output: 3
 
// answer:

//  function Vowels(str) {
//   let vowels = 'aeiouAEIOU';
//   let count = 0;
//   for (let char of str) {
//     if (vowels.includes(char)) count++;
//   }
//   return count;
// }
// console.log(Vowels("THIS is NEW BAngladesh"))
  
// Section B: Loops and Basic Arrays

//     4. Sum of Array Elements (5 Marks)
// Write a function sumArray(numbers) that takes an array of numbers and returns the sum of all the numbers in the array.
// Example:
// Input: sumArray([1, 2, 3, 4])
// Output: 10
// 

// answer:

//   function sumArr(numbers) {
//   let sum = 0;
//   for (let num of numbers) sum += num;
//   return sum;
// }
// console.log(sumArr([1, 2, 3, 4]));
    
     

// 5. Find the Largest Number (5 Marks)
// Write a function findLargest(numbers) that takes an array of numbers and returns the largest number in the array.
// Example:
// Input: findLargest([5, 2, 8, 1, 9])
// Output: 9

// answer:

// function largest(numbers) {
//   return Math.max(...numbers); 
// }

// console.log(largest([5, 2, 8, 1, 9])); 




// 6. Reverse an Array (10 Marks)
// Write a function reverseArray(arr) that takes an array and returns a new array with the elements in reverse order. Do not use the built-in .reverse() method.
// Example:
// Input: reverseArray([1, 2, 3, 4])
// Output: [4, 3, 2, 1]


// answer:

//     function reverse(arr) {
//   let reversed = [];
//   let temp = [...arr]; 

//   while (temp.length > 0) {
//     reversed.push(temp.pop());
//   }

//   return reversed;
// }
//    console.log( reverse( [1,2,3,4]));




// 7. FizzBuzz (10 Marks)
// Write a function fizzBuzz(n) that prints numbers from 1 to n. For multiples of 3, print "Fizz" instead of the number. For multiples of 5, print "Buzz". For numbers which are multiples of both 3 and 5, print "FizzBuzz". The function should return an array of the results.
// Example:
// Input: fizzBuzz(15)
// Output: [1, 2, "Fizz", 4, "Buzz", "Fizz", 7, 8, "Fizz", "Buzz", 11, "Fizz", 13, 14, "FizzBuzz"]




// function fizzBuzz(n) {
//   let result = [];
//   for (let i = 1; i <= n; i++) {
//     if (i % 3 === 0 && i % 5 === 0) result.push("FizzBuzz");
//     else if (i % 3 === 0) result.push("Fizz");
//     else if (i % 5 === 0) result.push("Buzz");
//     else result.push(i);
//   }
//   return result;
// }
// console.log(fizzBuzz(15));





// Section C: Array Methods
// 8. Square the Numbers (5 Marks)
// Write a function squareNumbers(numbers) that takes an array of numbers and uses the .map() method to return a new array with each number squared.
// Example:
// Input: squareNumbers([1, 2, 3, 4])
// Output: [1, 4, 9, 16]


// function square(numbers) {
//   return numbers.map(num => num * num);
// }
// console.log(square([1, 2, 3, 4]));




// 12. Student Details (5 Marks)
// Create an object named student with the following properties: name (string), age (number), and courses (an array of strings, e.g., ['Math', 'Science']). Write a function getStudentInfo(student) that returns a string in the format: "Name: [name], Age: [age], Courses: [course1, course2, ...]".
// Example:
// Input: getStudentInfo({ name: 'David', age: 20, courses: ['History', 'Art'] })
// Output: "Name: David, Age: 20, Courses: History, Art"



// function studentINFO(student) {
//   return "Name: " + student.name + ", Age: " + student.age + ", Courses: " + student.courses.join(", ");
// }

// console.log(studentINFO({ 
//   name: "David", 
//   age: 20, 
//   courses: ["History", "Art"] 
// }));
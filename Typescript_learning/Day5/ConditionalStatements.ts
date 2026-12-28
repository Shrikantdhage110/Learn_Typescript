
// Conditional statements >> used to perform different actions based on different conditions

// if Condition

/* if(condition){
    //statements
} */
// Example1 >> If age is greater then or requal to 18 , then print message "You are eligible for vote

/* let age :number=40;
if (age>=18) {
    console.log("You are eligible for vote");
} */


// If else condition

/* if(conditions)
    //statements
}
else{
    //statements
} */


// Example 2 >> Print whether a number is even or odd

let num2:number=11;
if(num2%2==0){
console.log(num2 +" the number is even")
}
else{
    console.log("the number is odd");
}

// Example 3 >> Find the largest number among two numbers
let a:number=10;
let b:number=20;
if(a>b){
    console.log("a is largest");
}
else{
    console.log("b is largest");
}


// Nested if else condition 
// Example 4 >> Depending on the marks print the grade

// marks 90-100 A
// MARKS 80-89 B
// marks 70-79 C
// marks below 70 D

let marks:number=85;

if(marks>=90 && marks<=100){
    console.log("Marks " + marks +" And Grade A");
}
else if(marks>=80 && marks<90){
  console.log("Marks: "+ marks + " And Grade B");
}
else if (marks>=70 && marks<80){
console.log("Marks:" + marks + " And Grade C");
}
else{
    console.log("Marks:" + marks + " And Grade D");
}

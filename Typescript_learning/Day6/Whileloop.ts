// While loop >> A while loop is used to repeat a block of code as long as a condition is true.

// syntax 
/*  while(condition){
    // code block to be executed
 } */

   // example 1 - Print Number from 1 to 10 ;

   let num1:number =1;

   while(num1<=10){
       console.log(num1);
       num1++;
   }

   // Example 2 - print even numbers from 1 to 10

   console.log("------Even Number ------")
   let evenNum1:number=1;

while(evenNum1<=10){

if(evenNum1%2==0){
    console.log(evenNum1)
}
 evenNum1++;
   }
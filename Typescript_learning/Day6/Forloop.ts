// For loop >> A for loop is used to repeat a block of code a specific number of times untile the condition is true.

// syntax
/* for(initialization; condition; increment/decrement){
    // code block to be executed
}*/


// Print number from 1 to 10 

let num6:number;
for (num6=1 ; num6<=10 ; num6++){
    console.log(num6);
}
// 1 , 2, 3, 4, 5, 6, 7, 8, 9, 10


   // Example 2 - print odd numbers from 1 to 10

   for(let num7:number=1 ; num7<=10; num7++){
     if (num7%2!=0){
        console.log(num7)
     }

   }
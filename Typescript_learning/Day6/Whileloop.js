// While loop >> A while loop is used to repeat a block of code as long as a condition is true.
// syntax 
/*  while(condition){
    // code block to be executed
 } */
// example 1 - Print Number from 1 to 10 ;
var num = 1;
while (num <= 10) {
    console.log(num);
    num++;
}
// Example 2 - print even numbers from 1 to 10
var evenNum = 1;
while (evenNum <= 10) {
    if (evenNum % 2 == 0) {
        console.log(evenNum);
    }
    evenNum++;
}

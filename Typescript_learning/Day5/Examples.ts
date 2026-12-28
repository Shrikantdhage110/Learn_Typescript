// Example 2 >> Check whether a number is even or odd


let value1:number=16;

if(value1%2==0){
    console.log(value1+" Number is even");
}
else{
    console.log(value1+" Number is odd")
}




// Example 3 >> Find the largest number among two numbers

let value2:number=10 ;
let value3:number=40;
if (value2>value3){
    console.log(`${value2} is largest`);
}

else if(value2<value3){
    console.log(`${value3} is largest`);
}

else {
    console.log("Both numbers are equal");
}


// Example 4 >> Depending on the marks print the grade

// marks 90-100 A
// MARKS 80-89 B
// marks 70-79 C
// marks below 70 D

let marks1:number=85;

if(marks1>=90 && marks1<=100){
    console.log("Marks " + marks1 +" And Grade A");
}
else if(marks1>=80 && marks1<90){
  console.log("Marks: "+ marks1 + " And Grade B");
}
else if (marks1>=70 && marks1<80){
console.log("Marks:" + marks1 + " And Grade C");
}
else{
    console.log("Marks:" + marks1 + " And Grade D");
}


// Example 5 >> Check whether a number is positive, negative or zero

let value4:number = 6 ;
if (value4>0){
    console.log(`${value4} is positive number`)
}
else if (value4<0){
    console.log(`${value4} is negative number`)
}
else {
    console.log(`${value4} is zero`)
}


// check character is uppercase or lowercase

let char:string="A";




// Datatypes in typescript




// 1 Number >> Used for interger and floating numbers

/* let age1:number=10;
let age2:number=20.5;
let age3:number=30532735673838;

console.log("age1:",age1);
console.log("age2:",age2);
console.log("age3:",age3);
console.log("Sum of age1 and age2: " , age1+age2); */

// 2 String  >> Used for text data

/* let firstname:string="shriknt";
let lastname:string="dhage";

console.log("Full name =",firstname+ " "+lastname); */



// 3 Boolean >> Used for true/false

/* let isstudent:boolean=true;
let isEmployed:boolean=false;
let ismarried:boolean=true;

console.log("Is Student:",isstudent);
console.log("Is Employed:",isEmployed);
console.log("Is Married:",ismarried); //true */

// 4 null & undefined >> Used for empty values

/* let emptyvalue:null=null;
let notassigned:undefined=undefined;

console.log(emptyvalue)
console.log(notassigned)

let price:number;
console.log(price);    // undefined  */

// 5 Any >> Used to store any type of data

/* let value : any="Welcome to typescript";
console.log(value);
value=100;
console.log(value);
value=true;
console.log(value); */

// Union Types >> Used to store multiple types of data

/* let id : number | string | boolean ;

id=100;
console.log(id);

id="shrikant"
console.log(id);

id=true;
console.log(id); */

// Type void >> Used for function which does not return any value

/* function show(): void{
    console.log(" Welcome to typescript")
}
show(); */


// Function to calculate the sum of two numbers
function sum (x:number , y:number): number{
    return x + y ;
}
     let resp:number =sum(10,20);
     console.log("Sum is:" , resp);

// Function to calculate the multiply of three numbers
 function multiply(x:number , y:number , z:number): number {
       return x * y * z ;
     }
              let multiplyresp:number = multiply(10 , 20 ,50);
              console.log("multiply is:" , multiplyresp);
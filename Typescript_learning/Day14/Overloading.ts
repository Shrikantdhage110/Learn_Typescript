
// Method Overloading and Constructor Overloading in Typescript 

class calculator 
{

    constructor(); // Default Constructor
    constructor(a:number , b:number);   // Parameterzied constructor 

    constructor(a?:number , b?:number){
    if(a!==undefined && b!==undefined){
        console.log("Sum of a & b -" , (a+b));}
    else
        {
        console.log("Defualt constructor called")
     }   
    }   

    // Method Overloading 
    
add(a:number,b:number): number;
add(a:number ,b:number,c?:number): number;
 
add(a:number ,b:number,c?:number): number {

if(c!==undefined){
return a+b+c ;
}

return a+b ;
}

}
// usage

// Constructor overloading
let cal1= new calculator();       // Call defult constructor
let cal2= new calculator(10,20);  // Call parameterzied constructor

// Method overloading

console.log("Adding 2 number - ",cal1.add(10,20));
console.log("Adding 3 number - ",cal1.add(10,20,30));


 

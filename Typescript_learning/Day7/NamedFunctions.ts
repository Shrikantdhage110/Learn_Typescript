
// Named Functions >> Function is declared with a name .

/* function functionname (parameter: type): returntype {
    // Function body or block of code
}
 */


// Example 1 - Named Function with no parameter and no return type

function display(): void {
    console.log("Hello World");
}

display(); // Function calling 

// Example 2 - Named Function with Parameter and no return type 

function addition (x:number, y : number): number {
    return x+y;
}
        let response: number = addition(5,10);      // function calling with arguments
        console.log(response);


// Example 3 - Named function with  optional parameter (?)
    
function empdetails (id:number, name:string , email?:string ):void{

    console.log("Employee Id:",id);
    console.log("Employee Name:",name);
    if(email!=undefined){
        console.log("Employee Email:",email);
    }

}
empdetails(101, "shrikant", "shrikant@example.com" ); 
empdetails(102, "shrikant", "Company");


// Example 4 - Named function with default parameter
 function calculatediscount(price:number , discount:number=0.2):void{
    let getdiscount:number=price * discount ;
    console.log("Discount Amount:",getdiscount);
 }
 calculatediscount(780);


 

       


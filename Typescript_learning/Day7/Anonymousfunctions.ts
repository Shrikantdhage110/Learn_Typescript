
// Anonymous function >> Function without name is called Anonymous function.
//  Anonymous function can be assigned to a variable and can be called using that variable name.
/* 
   let variable =function(parameter : type): returntype{
    // function body or block of code
} */

    // Example 1 >> Anonymous function with no parameter and no return type

      let mes = function(): string {
         return "Hello, World!";
     }
    console.log(mes());

    // Example 2 >> Anonymous function with parameter and return type

   let add =function ( x:number , y:number):number{
        return x+y ;
     }
    console.log(add(5,10));

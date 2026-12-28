
// Arrow function / Lambda function >> 

      /* let variable = (parameter:type):returntype=>{
           // block of code
      } */


// Exmaple 1 >> Arrow function with no parameter and No Retrun type 

  let greet=():void=>{
console.log(" Hello Typescript")
  }
 greet();

  // Example 2 >> Arrow function with Parameter 

     let add1 =(a:number , b:number):number =>{
           
          return a+b ;
      }

     console.log(add1(10,20));


     // Example 4 >> Arrow function with optional parameter 

       let getempdetails = (id:number , name:string , email?:string):void=>{
         console.log(`empid = ${id}`);
         console.log(`empname = ${name}`);

         if(email!=undefined){
         console.log(`email = ${email}`);}
     
       }
       getempdetails(101 , "shrikant" );
       getempdetails(102 , "shrikant1","email@gmail.com")


       // Example 5 >> Arrow function with default paramter 

       let getdiscount1=(price:number , discount:number=0.15):number=>{
          return price * discount;
       }
       console.log(`Total discount = ${getdiscount1(750)}`);

// Functionoverloading >> Define multiple function with same name but 
// diffrent paramter(data type) , diff number of parameter or diff return type

function getinfo (id:number):string;
function getinfo(name:string):string;


// Example 1 >> using diff paramter (data type)
function getinfo(param : number | string){
if (typeof param==="number"){
   return (`${param}`)  
}
   else
    {
    return (`${param}`)
   }
}
console.log(getinfo("shrikant"));


// Example 2 >> Using number of parameter (data type)
/* 
function getinfo1 (id:number , name:string):string;
function getinfo2 (id:number , name:string , email:string):string;
 */


// Example 3 >> by changing return type 

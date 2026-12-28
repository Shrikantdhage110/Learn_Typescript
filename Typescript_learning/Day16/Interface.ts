
// Interface - An interface in T/S is a way to define the structure of an object.
// It tells the compiler what properties and types an object should have.
// its like a blueprint for Objects.

// Abstract method - We have only signature of the methodm(there is no implementation)

/* 
interface interfacename{
    properties
    abstract methods
}
 */

/* 
1> Regular Properties
2> Optional Properties(?)
3> Readonly Properties & Function Types  >> We can assign values at one time only.Can't modife it later.


4> Extending interfaces
5> class implements interface

*/

// Example 1 - Basic 
// Interface
interface person{
          name:string;
          age:number;
 readonly Country:string;
    display():void;    // Abstract method
}

//object
let student:person ={
name:"John",
age:25,
Country:"India",
display() 
{
console.log("This is the Object")
}
}
 
console.log(student.name);
console.log(student.age);
console.log(student);
//student.Country=USA ;   // Can't assign readonly property .
console.log("After changing name - ", student.name="David")

// Example 2 >> Interface Extending Interface (Inheritence)
/* 
interface Animal {
      name:string;
}

interface Dog extends Animal {
colour:string;
}

let mydog:Dog={
    name:"Buddy",
    colour:"Black"
}

console.log(mydog.name,mydog.colour)
 */

// Ex 3 >> Class can Inplement Interface

interface Animal {
    name:string;
    sound():void;
}

class Dog implements Animal {
    name: string;
    colour:string;

    constructor(name:string,colour:string){
          this.name=name;
          this.colour=colour;
    }
    sound(){
        console.log("bark......")
    }
}
    
let Obj1 =new Dog("Buddy","Black");

console.log(Obj1.name);
console.log(Obj1.colour)
console.log(Obj1.sound());
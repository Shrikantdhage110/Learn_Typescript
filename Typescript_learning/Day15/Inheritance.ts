
// Inheritance 
// >> A Class can reuse the properties and methods of another class
// >> Inheritance is a mechanism where one class (child) can inherit the properties and methods of another class(Parent)
// >> Inheritance allow you to use of funcationality of an exiting class without rewriting it.


// A -- Properties + methods (parent class /BaeClass /SuperClass)
// B -- extends A ---Properties + Methods (Child class /derived class/sub class)0 

class car {
    name:string;
    colour:string;
    model:string;

    constructor(name:string , colour:string , model:string){
      this.name=name;
      this.colour=colour;
      this.model=model;
    }

    start(){
            console.log("Car started") }

    stop(){
            console.log("Car Stoped")
    }

    displayinfo(){
            console.log(`Name - ${this.name},colour - ${this.colour} ,model- ${this.model}`) 
    }
}

class Honda extends car {
  year:number;
  constructor(name:string,colour:string,model:string,year:number)
  {       super(name,colour,model)
          this.year=year;
                           }
    start()
    {
        console.log("Honda started")
    }
    yom()
    {
        console.log(`Name - ${this.name},colour - ${this.colour} ,model- ${this.model},yom- ${this.year}`)
    }
}


class Maruti extends car {
  year:number;
  constructor(name:string,colour:string,model:string,year:number)
  {       
         super(name,colour,model)
          this.year=year;

    }

    start(){
        console.log("Maruti started")
    }
    yom()
    {
           console.log(`Name - ${this.name},colour - ${this.colour} ,model- ${this.model},yom- ${this.year}`)
    }

}

//usage
//Create Honda Object
let honda = new Honda("Honda","white","GT-1",2020);
honda.start();  // Thid will call child class(Honda) method by default 
honda.displayinfo();  // Crated object of child class and access parent class properties.
honda.yom();

// create Maruthi Object
let maruthi= new Maruti("Maruthi","Red","GT-4",2022);
maruthi.start();  // This will call child class(Maruthi) method by default
maruthi.displayinfo();  // Crated object of child class and access parent class properties.
maruthi.yom();

//Create Car object
let carobj:car = new Honda("Car","Blue","GT-2",2024);
carobj.displayinfo();   // Car , blue , GT-2 // Call parent class method
carobj.start(); // This will call Parent class method
//carobj.yom();   // Not accessible as this is present in child class , not in parent class





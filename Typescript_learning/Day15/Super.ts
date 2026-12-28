
// Super keyword >> This is used for call(Invoke) immediate parent class constructor and method .
// Variable invoke from parent class is not possbile in JS/TS LIKE Java it is possbile for all three(Constructor , methood and varible/properties)

class Parent {
    num:number=10;

    constructor(){
        console.log("this is parent class constructor")
    }
    display(){
        console.log("this is parent class display method")
    }
}

class Child extends Parent {
 
    num:number=20;
    constructor(){
        super();    // Invoke parent class constructor
        console.log("this is child class constructor")
    }
show ()
{
    // console.log(super.num)  // This is not possbile in ts/js
    console.log(this.num)
    console.log("this is child class method show")
}
// Overided method
display(){
        super.display()   // this is parent class method invoke in child class 
        console.log("this is child class display method")
    }
}

//usage
let C1 = new Child();
C1.show();      // Child class
C1.display();   // will call both parent and child class
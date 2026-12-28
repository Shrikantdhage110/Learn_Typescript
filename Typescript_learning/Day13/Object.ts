//object >> Object contains properties and behaviour.
//objcet >> object contains Variables and Methods.
//object >> object is the collection of key and value pairs.


// Ex1 - using Object 

let employee={
    name:"John",
    salary:"50000",
    job:"Engineer",
 getDetails:function():string
 {
 return `${this.name} is a ${this.job } earning ${this.salary}`
    }
}

console.log(employee.name , employee.salary , employee.job)


// Uisng 

type product = {
    name:string,
    price:number,
    getinfo:()=> string
} ;   // Declear

let book1: product = {
    name: "learn javascript",
    price: 200,
    getinfo: function () {
        return `${this.name} costs ${this.price}`;
    }
};

let book2: product = {
    name: "learn typescript",
    price: 200,
    getinfo: function () {
        return `${this.name} costs ${this.price}`;
    }
};

let book3: product = {
    name: "learn java",
    price: 200,
    getinfo: function () {
        return `${this.name} costs ${this.price}`;
    }
};

console.log(book1.getinfo());

// Using the classes - Pure object oriented like jave.

class person {
    SSN:string;
    firstname:string;
    lastname:string;

    constructor(SSN:string , firstname:string ,lastname:string)
    {
            this.SSN=SSN;
            this.firstname=firstname;
            this.lastname=lastname;      
    }
     getfullname():string{
        return `${this.firstname} ${this.lastname}`
     }

     getDetails():string{
        return `SSN: ${this.SSN} , Name: ${this.getfullname()}`
     }
}

// Objcet creation 
let person1=new person("1234567" ,"john" ,"kenedy")
console.log(person1.getDetails());
let person2=new person("87565689" ,"David" ,"d")
console.log(person2.getDetails())
let person3=new person("886656776" ,"Scott" ,"s")
console.log(person3.getDetails())





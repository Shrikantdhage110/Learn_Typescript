/*  
1.Class
2.Read only Properties 
3.Optional Property
4.Staic Variables and Methods

*/

class student{

    readonly studentid:number ;
    name:string;
    email?:string;

    //Static Variable
    static schoolname:string="Greenhood Highschool";

    //Static Method
    static changeschoolname(name:string):void{
        student.schoolname=name;
    }

    // constructor
    constructor(sid:number , name:string , email?:string){
          this.studentid=sid ;
          this.name=name;
          this.email=email;
    }

    // Method 

    displayinfo():void{
        console.log("Student id - " , this.studentid)
        console.log("Student Name - ", this.name)
        if(this.email)
            {
          console.log("Email: " , this.email)
        } 
        else{
            console.log("Email is not Provided ")
            }
        console.log("School name - " , student.schoolname)  
        }

    }
    

//usage
let s1 = new student(101, "john");
let s2 = new student(102, "David", "david@gmail.com");

// static method change
student.changeschoolname("New Greenhood Highschool");

// display student info
s1.displayinfo();
s2.displayinfo();


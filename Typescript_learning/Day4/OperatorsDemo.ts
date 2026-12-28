//let a:number = 10 ; 
//let b:number=20; 

// Arithmetic Operators
/* console.log(a+b);
console.log(b-a);
console.log(a*b);
console.log(b/a);
console.log(b%a); */
console.log(5**2); 

// Assignment Operators 
/* a=10 ; b=5;
/* a=a+b;
a+=b; */ // a=a+b
/* console.log(a+=b);  // a=a+b  >> 15
console.log(a-=b);   // a=a-b  >> 5
console.log(a*=b);   // a=a*b  >> 50
console.log(a/=b);   // a=a/b  >> 10
console.log(a%=b); */   //a=a%b   >> 0 */


// Relational Operators (Comparison Operators)
// >> Return boolean Value -- True / False

// > , < ,>= , <= , == , !=,  === 

/* a =10 ; b=20;

console.log(a>b);
console.log(a<b);
console.log(a<=b);
console.log(a>=b);
console.log(a==b);
console.log(a!=b);

console.log(a===b); */ // Strict Equality Operator >> Compare both value & type


// logical Operators 

// && (AND) , ||(OR) , ! (not)

let b1:boolean=true;
let b2:boolean=false;

console.log(b1 && b2);  //  false >> both should be true
console.log(b1 || b2)   // True >> Any one is true
console.log(!b1);       // False >> Reverse the value
console.log(!b2);       // True >> Reverse the vaule

console.log("------- Mixing Relational & Logical Operators -------");
console.log (10>5 && 10<20); // True  > Both are true
console.log(10>5 || 20>50);  // Ture >> any one is true
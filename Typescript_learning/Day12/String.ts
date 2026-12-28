
// String >> Text value or a combination f characters.

let str1:string='this is string with single quote';
let str2:string="this is string with double quote";
let str3:string=`this is bacltick string`;

//when to use back tick 
let num:number=10;

console.log("Number is - num")    // double quote.
console.log(`Number is - ${num}`)  // with backtick operater


// String Method 

let str:string="Hello, Typescript!"

// 1>> length -- Return length of string 
console.log("Length of string - " , str.length)

// 2 >> toUppercase() and toLowercase() ;

console.log("String in Uppercase - ",str.toUpperCase());
console.log("String in Lowercase - ",str.toLowerCase());

// 3 >> charAt(index) and indexof(string) ;
console.log(str.charAt(4));  // o at 4 index (index starting from 0)
console.log(str.indexOf("script"))  // 11

// 4 >> Substring(startindex(this dex will include) , endindex(this index will no incudle)) ;>>
console.log("Substring method - ",str.substring(0,5));

// 5 >> includes() >> Check whthere string is is present or not and return True or false
console.log("Includes method - ", str.includes(", "));

// 6 >> Startwith() and endwith();
console.log("Startswith method - ",str.startsWith("Hello"));
console.log("Endswith method - ", str.endsWith("!"))

// 7 >> Replace() 
console.log("Replace method - ",str.replace("Typescript!","World"));

// 8 >> Splite () >> Brake the string in multiple parts based on the delimeter , retruns an array.
// Ex 1 -
console.log("after spliteing string - " , str.split(" "));

// Ex 2 - 
let myusernameandpassword:string="abcd@gamail.com,password#1"
let arrresp=myusernameandpassword.split(",");
console.log("Email - ",arrresp[0])
console.log("Password - ",arrresp[1])


// 9 >> trim() , trimstart() , trimend() -- it will remove all space in string 

let trimstring :string="   welcome, typescript  "
console.log(" After trim method -",trimstring.trim())


// 10 >> Concat() ;
let str4:string="typescrpit" ;
let strt5:string="@gmail";
let str6:string=".com"

console.log("Concat method - ",str4.concat(strt5));
console.log("Concat method - ",str4.concat(strt5).concat(str6));



// Concept of String immutability 
// Once we declear the string , we can't change it . we can perform action on it .

let strimmutability :string = "this is string inmutability concept"
let resptring =strimmutability.concat(str6);
console.log(resptring) //
console.log(strimmutability)  // this will remain same, which is called as immutability.






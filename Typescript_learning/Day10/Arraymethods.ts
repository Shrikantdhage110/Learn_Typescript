
let fruites:string []=["Apply","Banana","orange","mango"];

console.log(fruites.length)   // index start with 0

//1 >> Shift  - Remove 1st element of array
      let shiftmethod =fruites.shift() ;
      console.log("Remove element - " , shiftmethod);

// 2 >> Unshift  - Add 1st element of array 
       let unshiftmethod = fruites.unshift("kiwi");
       console.log("after unshift method - " , fruites)

// 3 >> Push  - add last element of array
       let addlastarray = fruites.push("papaya");
       console.log("after push method - " , fruites) 
       console.log("Element which is added - " , addlastarray)
       
// 4 >> Pop - Remove last element of array
        let removelastelement = fruites.pop();  
        console.log("after pop method -" , fruites)  
        console.log("Element which is removed - " , removelastelement) 
        
//5>> concat - add two or more addary of same type .

let numbers:number[]=[1,2,3,4,5,6,7];
let concatmethod = numbers.concat([8,9],[10]);
console.log("after concat method - " , concatmethod)

//6>> Slice - Extrace a section of array , starting with with zero(1).

 console.log(fruites);
    let slicemethod =fruites.slice(2,4);
    console.log("Element extrace - ",slicemethod);
 
// 7 >> Splice - add/remove elements from array (anywhere)
    console.log(fruites);

    //Ex1 - remove element 
    let removedelements= fruites.splice(1,2);
    console.log("Removed element - " , removedelements);

    //Ex2 - Add More element 
     
    console.log(fruites);
     let addedelement=fruites.splice(1,0,'Papaya','Orange');
     console.log("element after add splice method  - " , fruites)

     // Ex3 - Both add and remove
     let addremoveelement =fruites.splice(1,2,'cherry','pinaapply')
     console.log("Both add and remove - " , fruites)

  // 8 >> Indexof() - Find index of element, if element not then return -1 .
     console.log("Current element- " , fruites)
       let indexofmethod =fruites.indexOf("cherry");
       console.log("Index of cherry -" , indexofmethod)

   
  //9 >> includes() - Check id an element exits // True or false 
       let ispinaapply  = fruites.includes("pinaapply")
       console.log(" ispinaapply present - " , ispinaapply)


 //10 >> toString() - Convert array to string 
  let numbers1:number[]=[1,2,3,4,5,6]
  let tostringmethod = numbers1.toString(); 
  console.log(tostringmethod)      

       





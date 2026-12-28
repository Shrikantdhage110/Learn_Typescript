//Array >>An array is a special type of variable that store multiple values.
// the values can be the same data tye or different data type.
// array are declared using '[]'or the generaic Array<T> type.
// Index start with 0 in array.

// Approach1 >> using leteral

let names :string []=["Name1" ,"name2" , "name3" , "name4"];

console.log(`list of all names - ${names}`)
console.log(`list of all names - ${names[0]}`)

// Approch2 >> using generaic array<T> Type.

let names1:Array<string>=["Name1" ,"name2" , "name3" , "name4"];


// Example 1 > Iterating over an array using a traditional for loop

console.log(names.length)

for(let i=0 ; i<names.length ; i++)
    {
  console.log(names[i])

// Print names with index ,
 console.log(i , names[i]);
//console.log(`${i} - ${names[i]}`);

}


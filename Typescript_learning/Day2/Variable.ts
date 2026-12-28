// var  let   const


// var >> Reassign allowed
// let >> Reassign not allowed
// const >> Reassign not allowed

var value=10;
var value=20;
console.log(value);  // >> 20

/* let value1=10;
let value1=20; // >> Error: Cannot redeclare block-scoped variable 'value1'.
console.log(value1); */

/* const value2=10;
value2=20; // >> Error: Cannot assign to 'value2' because it is a constant.
console.log(value2); */


// Scope of var , let , const
function test1(){
     if(true)
        {
        var a=10;
        let b=20;
        const c=30; 
        console.log(a+b);
        console.log(b);
        console.log(c);
      }
        // console.log(a);   >> Scope of var is funcation level 
        // console.log(b);   >> Scope of let is block level
        // console.log(c);   >> Scope of const is block level
    }
test1();




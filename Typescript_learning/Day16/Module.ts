 
// Variable(Properties) , function(method) , classes

 export let appname="Calculator";
  
 export function add(a:number ,b:number){
       return a+b;
 }
 
 export class formatter{
 str:string;
          
 constructor(str:string){
            this.str=str;
          }
getformatter(){
       return this.str.toUpperCase();;
          }
  }

  //usage
/*   console.log(appname)
  console.log(add(10,20))
  let formatterobj = new formatter("TYPEScrIPT!");
  console.log(formatterobj.str)
  console.log(formatterobj.getformatter()) */
  
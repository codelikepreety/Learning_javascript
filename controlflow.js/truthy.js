const userEmail="an@ma.ai"
// const userEmail="" ->false
//const userEmail=[] ->true
if(userEmail){
    console.log("You have an email")
} else{
    console.log("Please provide an email")
}
if(userEmail.length===0){
    console.log("Please provide an email")
}
const emptyObj={}
if(Object.keys(emptyObj).length===0){
    console.log("Object is empty") 
}


//falsy values:
//false,0,-0,BigInt 0n,"",null,undefined,NaN
//truthy values:
//"abc"," ",[],{},function(){},42,-42,3.14, -3.14,Infinity,-Infinity,BigInt 42n
//"0",'false',


//Nullish coalescing operator ?? : null or undefined

let val1;
val1=5??10; //5
console.log(val1);
val1=null??10; //10
console.log(val1);
val1=undefined??10; //10
val1=null?? 15??20; //15
val1=undefined?? null ?? 25; //25

//Ternary operator
//condition?true:false

const iceTeaPrice=100;
iceTeaPrice<=80?console.log("less than 80"):console.log("more than 80");
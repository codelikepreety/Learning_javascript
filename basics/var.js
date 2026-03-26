const accountId = 144553
let accountEmail = "anima.gmail"
var accountPassword = "12345"
accountCity = "Durgapur" //aisa bhi ho sakta hai
let accountState;

//accountId = 2// no allowed
accountEmail= "anima2.gmail" // allowed
accountPassword= "123452" // allowed
accountCity= "Kolkata" // allowed
console.log(accountId)
console.table([accountId, accountEmail, accountPassword, accountCity, accountState]) 

/* 
  dont use var,
  becuase of issue in block scope and functional scope
  use let and const
*/

//conservation of data types
let userScore ="33" // 33 is number, "33" is string,
console.log(typeof userScore);
console.log(typeof(userScore));

let valueInNumber = Number(userScore)
console.log(typeof valueInNumber);
console.log(valueInNumber);

let valuein = null
console.log(typeof valuein);
console.log(valuein);
valuein = undefined
console.log(typeof valuein);

//"33" => 33
// "33abc" => NaN
// true => 1; fasle =>0

let isLoggesdIn=1
let booleanIsLoggedIn=Boolean(isLoggesdIn)
console.log(booleanIsLoggedIn);
 let logged= ""
  console.log(Boolean(logged));

// 1 => true; 0 => false
// "" => false; "anima" => true
// null => false; undefined => false

let stringNumber = "456"
let numberString = Number(stringNumber)
console.log(numberString);
console.log(typeof numberString);

let someNumber= 3
let somestring= String(someNumber)
console.log(somestring);
console.log(typeof somestring);

// ***********************  OPERATIONS  *************************

let value =3
let negVlaue =-value
console.log(negVlaue);

//-----
console.log(3**3); //3*3*3

let str1 = "hello"
let str2 = "Anima"
let str3 = str1 + " " + str2
console.log(str3);
console.log(1+"2");
console.log("1"+2+2);
console.log(1+2+"2");

console.log(true);
console.log(+true);
//console.log(true+) is not allowed
console.log(+"");

let num1, num2, num3
num1=num2=num3= 2+2

let gamecounter=100
gamecounter++;
console.log(gamecounter);

// ********* comparison of datatypes *********

console.log(2>1);
console.log(2<1);
console.log(2>=2);
console.log(2<=2);
console.log(2==2);
console.log(2!=2);
console.log(2!="2");
console.log(2==="2");
console.log(2!=="2");

console.log("2" > 1);
console.log("01" == 1);

console.log(null > 0);
console.log(null == 0);
console.log(null >= 0);

console.log(undefined == 0);
console.log(undefined > 0);
console.log(undefined < 0);// sab false kuch bhi daalo undefined ke sath

// === (strict check- checks value and datatype) and == (loose check - checks only value)
// != (loose not equal) and !== (strict not equal)
 console.log("2"==2);
 console.log("2"===2);

 // PRIMITIVE DATATYPES (DATATYPES ARE THOSE WHO HOLD VALUE IN A MEMORY)
 /* 7 TYPES : STRINGS, NUMBER, BOOLEAN, NULL, UNDEFINED, SYMBOL, BIGINT
*/
const score = 100
const scorevalue =100.3
const isloggedin= false
const outsidetemp= null
let useremail; //undefined
const id = Symbol("123")// returns unique value also a symbol
const anotherid= Symbol("123")
console.log(id===anotherid);// false because unique value
const bigNumber = 3456789012345678901234567890n //bigint
/* Reference type (Non primitive) - array, object, function
 */
const heros = ["shaktiman", "naagraj", "doga"] //array
let myobject = {
  name: "anima",
  age: 21,
}



// js static or dynamic type
//typecript mai : deke likhte hai datatype
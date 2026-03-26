function sayHello() {
    console.log("Hello, Anima!");
}
sayHello();

function addTwoNumbers(num1,num2){ // num1 and num2 are parameters
  console.log(num1+num2);
}

addTwoNumbers(3,5);// 3 and 5 are arguments
addTwoNumbers(3,"4");
addTwoNumbers(3,null);
addTwoNumbers(3);// 3+undefined=NaN
const res= addTwoNumbers(3,5);
console.log("result:",res); //undefined becuz of no return type

function add(num1,num2){
  console.log("hii");
  return num1+num2;//nhi toh variable mai store karke return karlo
  console.log("bye"); // yeh unreachable code hai, yeh kabhi execute nhi hoga
}
const result=add(4,5);
console.log("result:",result);

function loginuser(username){// (username= sam) kar denge toh default value set ho jayegi
  if(username===undefined){// if(!username), "" & null, undefined, 0, NaN are false
    console.log("Please enter username");
    return;
  }
  console.log(`${username} login ho gya`);
  return `${username} just logged in`;

}
loginuser("Preety");
const user=loginuser("Anima");
console.log(user);
console.log(loginuser("Kookie"));
console.log(loginuser());//undefined login ho gya

function calCartprice(num1){
  return num1

}
console.log(calCartprice(100));
console.log(calCartprice(100,200,300,400));// bas 100 lega

function calculateCartprice(...num1){ // rest operator, yeh sare arguments ko array mai convert kar dega// (val1,val2,...num1)
  return (num1);
 }
 console.log(calculateCartprice(100,200,300,400));//[100,200,300,400]

 const users ={
  username: "Anima",
  price: 999,
  
 }

 function handleobject(anyobject){
  console.log(`username is ${anyobject.username} and price is ${anyobject.price}`);
 }
//  handleobject(users);
  handleobject({username: "Kookie", price: 1999});// yeh anonymous object hai

  const mynewarray=[100,200,300,400,500];
  function returnsecondvalue(getArray){
    return getArray[1];
  }
  //console.log(returnsecondvalue(mynewarray));
  console.log(returnsecondvalue([500,600,700,800]));
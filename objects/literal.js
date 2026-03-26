//objects ko declare karne ke 2 tarike hote hain ak literal, aur dusra constructor function se
//singleton isme ek hi object banta hai, jab literals se decalre karte hai toh singleton nhi banega

//object literal

const mysym= Symbol("key1") 

const jsuser={
  name:"Anima",
  "full name":"Anima Mishra", //space allowed in key if we use quotes
  //mysym:"mykey1" ~ yeh ho toh raha hai but phir bhis symbol jaisa use nhi ho rha ~ type of key is string
  [mysym]:"mykey1", //agar symbol ko key banana hai toh is tarike se karenge
  age:21,
  email:"anima@yaaho.com",
  location:"india",
  isloggedin: true,
  lastlogindays: ["monday","saturday"]
}

console.log(jsuser.email); // dot mai "" vala nhi access kar payenge
console.log(jsuser["email"]);
console.log(jsuser["full name"]); //space vala key aise access karenge
console.log(jsuser[mysym]); //symbol key aise access karenge aur dot operator se nhi kar payenge

jsuser.email="preety@cartoon.network" //updating value of email key

//Object.freeze(jsuser) //freeze karne ke baad object ke andar kuch bhi change nhi kar payenge
jsuser.email="preety.disney.com"

console.log(jsuser.email);

jsuser.greeting = function(){ //object ke andar function bhi bana sakte hai
  console.log("hello anima");
}
console.log("hello preety");
console.log(jsuser.greeting());// yaha eska koi return type nhi hai eslia undefined aa raha

console.log(jsuser.greeting); // pura function aa jayega
jsuser.greetingtwo=function(){
  console.log(`hello madamji,${this.name}`); //this keyword se hum current object ko refer kar sakte hai
}

jsuser.greetingtwo();

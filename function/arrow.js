const user={
  username: "Anima",
  price: 999,
  welcomeMessage: function(){
    console.log(`${this.username},welcome to website`);
    console.log(this);
  }
}
user.welcomeMessage();
user.username="Kookie"
user.welcomeMessage();

console.log(this); //empty object in node js
console.log("--------------------");
function chai(){
  let username="anima"
  console.log(this.username);//undefined
  console.log(this);
}
chai()

console.log("--------------------");
//arrow function mai this bahar wale context ko leta hai 
const coffee=()=>{
  let username="coffee"
  console.log(this.username);//undefined
  console.log(this);
}

const addtwo=(num1,num2)=>{
  return num1+num2
}
//const addtwo=(num1,num2) => num1+num2 //if single line and single parameter
//const addtwo=(num1,num2) => ( num1+num2)
// const addtwo = (num1,num2)=> ({username:"anima"})  // return object
console.log(addtwo(3,5));


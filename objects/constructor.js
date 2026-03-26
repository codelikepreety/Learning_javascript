//const instauser=new Object(); ~ yeh singleton object hai
const instauser={}

instauser.id="tinyjerry"
instauser.name="kookie"
instauser.isloggesin=true

console.log(instauser);

const user={
  email: "some@gmail.com",
  fullname: {
    userfullname: {
      firstname: "Anima",
      lastname: "Mishra"
    }

  }
}
console.log(user.fullname.userfullname.firstname);
console.log(user["fullname"]["userfullname"]["lastname"]); // aise bhi access kar sakte hai
console.log(user?.fullname?.userfullname?.firstname); //optional chaining operator, agar kuch bhi undefined hua toh error nhi dega
const obj1={1: "a" ,2: "b"}
const obj2={3: "c" ,4: "d"}
const obj3={obj1,obj2} // yeh nested object ban jayega
console.log(obj3);
const obj4={...obj1,...obj2} // yeh spread operator hai, yeh dono object ko merge kar dega
console.log(obj4);
const obj5=Object.assign({},obj1,obj2) // yeh bhi dono object ko merge kar dega
console.log(obj5);
const obj6={...obj1,...obj2,...obj3}
console.log(obj6);

const newusers=[
  {
    id:1,
    email: "abc"
  }
]
//newusers[1].email
console.log(instauser);
console.log(Object.keys(instauser)); // yeh sare keys ko array mai dega
console.log(Object.values(instauser));
console.log(Object.entries(instauser)); // yeh key value pair ko array mai dega

console.log(instauser.hasOwnProperty('isloggedin')); // yeh check karega ki yeh key object ke andar hai ya nhi
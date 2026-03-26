//Stack (Primtive type mai har jagah stack memory mai value store hoti hai), Heap (Reference type/ non primitive, mai value heap memory mai store hoti hai or stack mai uska reference store hota hai)
// Stack memory mai value directly stored hoti hai or heap mai value ka reference store hota hai

let mydiary = "dear diary"
let anotherdiary = mydiary
console.log(anotherdiary);
mydiary = "dear diary today i learned js"
console.log(mydiary);
console.log(anotherdiary);

let userone={
  email: "user@google.com",
  upi : "user@upi"
}

let usertwo = userone // yaha reference copy hua hai , toh same heap memory ko dono access kar rahe hai
console.log(userone);
console.log(usertwo);
usertwo.email="abc@gmail.com"
console.log(userone);
console.log(usertwo);
// dono ka email change ho gaya kyuki dono same heap memory ko access kar rahe hai
console.log(userone.email);
console.log(usertwo.email);

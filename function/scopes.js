let apple=1
const ball=2
var car=3
/*
if(true){
  let a=1
  const b=2
  var c=3
  yeh likhte instead of upar vala toh bahar vala console nhi use kar pata becuz scope block ke andar hai
  
  abbb hoga jadu var car jo hai usko dekho var jo hai vo global scope hota hai andar kuch bhi likhne se vo overwrite ho jata hai
  }
*/

console.log(apple);
console.log(ball);
console.log(car);


//var c=69 //yeh hai global scopeyeh haar jagah se access ho sakta hai esko use karne par bhi andar vala overwrite kar dega
let a=111
if (true){
  let a=100
  const b=200
  var c=300// yeh bas c=300 bhi likh sakte hai
  console.log("inner:",a); //100
}

console.log(c); //300
console.log("outer:",a); //111


//scope nope mai aur windows mai alag alag hote hai
//browser mai var ko window object ke sath attach kar deta hai
//node mai aisa nhi hota
//console.log(window);
//console.log(global); //node mai yeh global object hai

//nested scope
function outer(){
  const username="Anima"
  function inner(){
    const website="nope"
    console.log(username);
    console.log(website);
  }
  //console.log(website); //error website is not defined
  inner()
}
outer()


//************* Interesting *****************

console.log(addone(5))//no error
function addone(num){
  return num + 1 
}

//addtwo(5)// error will come becuz andar ak variable bhi describe kiya gya hai, hoiestics
const addtwo =function(num){
  return num + 2
}
addtwo(5)
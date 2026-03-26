const arr=[1,2,3,4,5];
for(const num of arr){
  console.log(num);
}

const greetings="hello world!";
for(const greet of greetings){
  console.log(greet);
}

//Maps
const map=new Map();
map.set("name","Alice");
map.set("age",30);
map.set("city","New York");
console.log(map);
for(const[key,value] of map){
  console.log(`${key}: ${value}`);
}
for(const[key] of map){
  console.log(`key is: ${key}`);
}
const myObject={
  'game1':'chess',
  'game2':'football',
  'game3':'basketball'
}
for(const key in myObject){
  console.log(`key is: ${key} and value is: ${myObject[key]}`);
}

//forEach
const colors=["red","green","blue"];
colors.forEach(function(color,index){
  console.log(`Color at index ${index} is ${color}`);
});
//colors.forEach(function(index){
//console.log(index);
//});
colors.forEach((item,index,arr)=>{
  console.log(index);
  console.log(item);
  console.log(arr);
});

//arrow function
colors.forEach((color,index)=>{
  console.log(`Color at index ${index} is ${color}`);
});

//printMe
function printMe(message){
  console.log(message);
}
colors.forEach(printMe);

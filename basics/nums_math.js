const score = 400
console.log(score);
const balance= new Number(100)
console.log(balance);
console.log(balance.toString().length);
console.log(balance.toFixed(2));

const othernumber=23.8966
console.log(othernumber.toPrecision(3));
let num = 123.8966
console.log(num.toPrecision(3));
num=1123.8966
console.log(num.toPrecision(3));
console.log(num.toPrecision(5));

const hundreds=1000000
console.log(hundreds.toLocaleString("en-IN")); //Indian number system
console.log(hundreds.toLocaleString("en-US")); //US number system
console.log(hundreds.toLocaleString()); //default system

// *********** math object/library *************
console.log(Math);
console.log(Math.abs(-4));
console.log(Math.round(4.6));
console.log(Math.ceil(4.1));
console.log(Math.floor(4.9));
console.log(Math.min(4,6,1,9,3));
console.log(Math.max(4,6,1,9,3));
console.log(Math.random());// 0-1
console.log(Math.floor(Math.random()*10)); // 0 to 9
console.log(Math.floor(Math.random()*10)+1); // 1 to 10
console.log(Math.floor(Math.random()*100)+1); // 1 to 100

console.log(Math.round(Math.random()));
console.log(Math.sqrt(16));
console.log(Math.pow(2,4));
const min= 10
const max=20
console.log(Math.floor(Math.random()*(max-min+1))+min); //random number between min and max including both


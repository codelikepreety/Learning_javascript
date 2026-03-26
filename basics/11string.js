const name = "anima"
const age = 21

console.log(name + " is " + age + " years old.");
console.log(`${name} is ${age} years old.`); //template literal
console.log(`${name} is ${age+5} years old.`); //template literal with expression

console.log(`hello my name is ${name}
i am ${age} years old`); //multiline string with template literal

const gamename= new String('snuppy') //string object
console.log(gamename[0]);
console.log(gamename.__proto__); //prototype of string object

console.log(gamename.length); //property of string object
console.log(gamename.toUpperCase()); //method of string object
console.log(gamename.charAt(3));
console.log(gamename.indexOf('p'));

const newstring = gamename.substring(0,3)
console.log(newstring);
const anotherstring = gamename.slice(0,3)// yaha negative index bhi use kar sakte hai but substring mai nhi
console.log(anotherstring);
const anotherstring2 = gamename.slice(-4)// yaha negative index bhi use kar sakte hai
console.log(anotherstring2);

const ano= "   anima   "
console.log(ano.trim());
console.log(ano.trimStart());
console.log(ano.trimEnd());

const newstring2 = gamename.replace('snup','ohh')
console.log(newstring2);
console.log(gamename.includes('nup'));
console.log(gamename.split('p')) //string to array
console.log(gamename.split('')) //string to array of characters
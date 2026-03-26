//array

const myarr = [1,2,3,4]
console.log(myarr);
console.log(myarr[0]);
console.log(myarr.length);
console.log(myarr[myarr.length-1]); //last element

const myarr2=["anima", "preety"]
const myarr3= new Array(1,2,3,4)
console.log(myarr3[1]);

//array methods

myarr.push(6)
console.log(myarr);
myarr.pop()
console.log(myarr);
myarr.unshift(0)
console.log(myarr);
myarr.shift()
console.log(myarr);

console.log(myarr.includes(9));
console.log(myarr.indexOf(3));

const newarr=myarr.join()
console.log(newarr);
console.log(typeof newarr);

//slice, splice

console.log("A", myarr);
const myn1=myarr.slice(1,3)
console.log(myn1);
console.log("b", myarr);
const myn2=myarr.splice(1,3) //original array change ho jata hai
console.log(myn1);
console.log(myn2);
console.log("c", myarr);
const abc=[23,45,67,89,41,22]
console.log(abc);
const bak=abc.splice(1,2)
console.log(bak);
console.log(abc);
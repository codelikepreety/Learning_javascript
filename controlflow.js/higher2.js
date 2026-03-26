const coding=["js","python","c++","java"];
const values =coding.forEach((item)=>{
  return item //does not return anything//undefined
})

const myNums=[1,2,3,4,5,6,7,8,9,10];
const newNums = myNums.filter((num) => num > 4);
console.log(newNums); // [5,6,7,8,9,10]

const word=[1,2,3,4,5];
const doubled=word.filter((num)=>{
  return num>3;
});
console.log(doubled); //[4,5]

const mynos=[10,15,20,25,30];
const newnos=[]
mynos.forEach((num)=>{
  if(num>15){
    newnos.push(num);
  }
});
console.log(newnos); //[20,25,30]

const mynumers=[5,10,15,20,25];
const newnumset=mynumers.map((num)=>{
  return num+10
});
console.log(newnumset); //[15,20,25,30,35]
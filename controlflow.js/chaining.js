const myNumers=[1,2,3,4,5,6,7,8,9,10];
const newNums=myNumers
                 .map((num)=>num*10)  
                 .map((num)=>num+5)
                  .filter((num)=>num>50);
console.log(newNums);


//reduce

const numbers=[1,2,3,4,5];
const mytotal=numbers.reduce(function(accumulator,currentValue){
  console.log(`accumulator: ${accumulator}, currentValue: ${currentValue}`);
  return accumulator+currentValue;
},0);
console.log(mytotal);// 15

const total=numbers.reduce((accumulator,currentValue)=>accumulator+currentValue,0);
console.log(total); 
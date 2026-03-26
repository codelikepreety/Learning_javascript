//for
let array = ["apple", "banana", "cherry"];
for(let index=0;index<array.length;index++){
  const element=array[index];
  console.log(element);
}


for (let i = 1; i <= 5; i++) {
  console.log(`Iteration number: ${i}`);
const element=i;
console.log(element);
}
for(let i=1;i<=5;i++){
  for(let j=1;j<=i;j++){
    console.log(`inner loop: ${j} and inner loop:${i}`);
    console.log(i+"*"+j+"="+i*j);
  }
}
//break and continue
for(let i=1;i<=10;i++){
  if(i===4){
    console.log("breaking at 4");
    break;
  } 
  console.log(i);
}
for(let i=1;i<=10;i++){
  if(i===4){
    console.log("skipping 4");
    continue;
  } 
  console.log(i);
}
//while
let count=1;  
while(count<=5){
  console.log(`while loop count: ${count}`);
  count++;
}
let myarray=["one","two","three"];
let arr=0;  
while(arr<myarray.length){
  console.log(`while loop element: ${myarray[arr]}`);
  arr++;
}
//do while
let num=1;
do{
  console.log(`do while loop num: ${num}`);
  num++;
}while(num<=5);
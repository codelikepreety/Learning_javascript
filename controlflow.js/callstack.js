function one(){
  console.log("function one start");
  two();
}
  function two(){
  console.log("function one end");
  three();
}
function three(){
  console.log("function three");
}
one();
two();
three();
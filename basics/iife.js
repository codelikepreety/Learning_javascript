// IMMEDIATELY INVOKED FUNCTION EXPRESSIONS (IIFE)
//named iife
(function coffee()
{
  console.log(`DB CONNECTED`);
})();//global scope jo pollution se pollution hoti hai usko hatane ke liye
//coffee()

//unnamed iife
((name) => {
  console.log(`DB CONNECTED TWO ${name}`);
}
)('anima');

(() => {
  console.log(`DB CONNECTED THREE`);
})();
//if
const isUsesrloggedIn = true;
if (isUsesrloggedIn) {
  console.log("User is logged in");
}
// <, >, <=, >=, ==, ===, !=, !==

if(2 == "2")
{
  console.log("executed");
}
if(2 === "2")
{
  console.log("not executed");
}

const temperature = 30;
if (temperature > 25) {
  console.log("It's a hot day");
} else {
  console.log("It's a pleasant day");
}
const score = 120;
if (score > 100) {
  var points=10;
  const power="fly";
  console.log(`You have ${points} points and the power of ${power}`);
}
console.log(points); // Accessible here due to var scoping
//console.log(power); // Error: power is not defined

const balance = 1500;
if (balance > 1000) console.log("You have a high balance"); //implicit scope
if(balance >500) console.log("You have a medium balance"),console.log("Balance check complete");// don't do this

// if...else if...else
 if(balance <500){
  console.log("less than 500");
 } 
 else if(balance <750){
  console.log("less than 750");
 }
  else if(balance <1000){
  console.log("less than 1000");
 }
 else{
  console.log("more than 1000");
 }
 const isUsesrlogged = true;
 const debitcard= true;
 const loggedinfromgoogle=false;
 const loggedinfromemail=true;
  if (isUsesrlogged && debitcard && 2==3) {
    console.log("allow user to buy");
  }
  if (isUsesrlogged || loggedinfromgoogle || loggedinfromemail) {
    console.log("allow user to buy");
  }

  //switchcase
  const month=3
  switch(month){

    case 1:
      console.log("january");
      break;
    case 2:
      console.log("february");
      break;
    case 3:
      console.log("march");
      break;
    case 4:
      console.log("april");
      break;
    default:
      console.log("month not found");
  }
  //if break is not there then baki ka code bina check ki sara excecute ho jayega except default
  // case "april":

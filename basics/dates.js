// date is a object in js
// date object is created with new Date()
// there are many methods in date object to work with date and time


let mydate= new Date()
console.log(mydate);
console.log(mydate.toString());
console.log(mydate.toDateString());
console.log(mydate.toTimeString());
console.log(mydate.toLocaleString());
console.log(mydate.toLocaleDateString());
console.log(mydate.toLocaleTimeString());
console.log(mydate.toISOString());
console.log(mydate.toUTCString());
console.log(mydate.toJSON());
console.log(mydate.getFullYear());
console.log(mydate.getMonth()+1); //0-11 (months 0 se start hota hai)
console.log(mydate.getDate());
console.log(mydate.getDay()); //0-6
console.log(typeof mydate);

let myCreatedDate= new Date(2023,0,23)
console.log(myCreatedDate.toDateString());
console.log(myCreatedDate.getDay());
myCreatedDate= new Date(2023,0,23,5,30,45)
console.log(myCreatedDate.toString());
myCreatedDate= new Date("2023-01-23") //ISO format
console.log(myCreatedDate.toString());
myCreatedDate= new Date(2023,0,23)
console.log(myCreatedDate.getDay());
myCreatedDate= new Date("01/23/2023") //mm/dd/yyyy
console.log(myCreatedDate.toLocaleString());

let myTimeStamp= Date.now() //milliseconds since 1 jan 1970
console.log(myTimeStamp);
console.log(typeof myTimeStamp);
console.log(Math.floor(Date.now()/1000)); //seconds since 1 jan 1970
console.log(myCreatedDate.getTime());
myCreatedDate= new Date(myTimeStamp)
console.log(myCreatedDate.toString());

console.log(`${myCreatedDate.getDate()}`);
myCreatedDate.toLocaleString('default',{weekday:'long'}) //monday
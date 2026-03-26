const marvel_heroes=["ironman","thor","hulk","black widow"]
const dc_heroes=new Array("batman","wonderwoman","flash","aquaman")

//marvel_heroes.push(dc_heroes) //nested array
/*console.log(marvel_heroes);
console.log(marvel_heroes[4][1]);

marvel_heroes.concat(dc_heroes)
console.log(marvel_heroes); //original array change nhi hota, actually ek naya array banta hai jo push mai nhi hota
const all_heroes=marvel_heroes.concat(dc_heroes)
console.log(all_heroes); */
//spread operator
const all_heroes2=[...marvel_heroes,...dc_heroes]
console.log(all_heroes2);

const another_array=[1,2,3,[4,5,6],7,[6,7,[4,5]]]
const real_another_array=another_array.flat(1) //flat method flaten karta hai array ko, by default 1 level tak hi karta hai, agar jyada level tak karna ho to argument me number dena padega
console.log(real_another_array); 

console.log(Array.isArray("anima"));
console.log(Array.from("anima")); //string to array
console.log(Array.from({name:"anima"})); //object to array, yaha banahi nhi pata toh empty chor deta hai

let score1=100
let score2=200
let score3=300
console.log(Array.of(score1,score2,score3)); //array of method, ye array banata hai arguments se
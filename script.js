

{

let number = 4;
const birthDay= 1998 ;
var greeting = "Hello";
console.log(number,birthDay,greeting);

}

{
  let name = 'Anna';
  const year = 2025;
  var myString = 'female';
  //== i block 1==
  console.log("Inuti Block 1:");
  console.log(name,year,myString);
  //funkar
}
// == vi testar efter bock 1==
console.log("Efter Block 2:");
console.log(myString); // den funkar utan problem, eftersom var inte bryr sig block scop.


const studentId = 5; 
if(studentId) {
console.log('student pluggar databas')
}
// Vi kollr om den är true eller falsy.
console.log(!0); // rtue
//NaN-test
console.log('text'/5); //NaN
// undefined 
let variable1;
console.log(variable1); 

// Man får inte skriva const undefined i javascript för det är förbjud.Därför används bara undefined som värde.

//Jämförelse med == och ===
console.log("7" == 7); //true
console.log("7" ===7); // false
console.log(4 == 4);  // true. Värdena är lika och det spelar ingen roll här.
console.log(4 === 4); // true: har samma värde och typerna är också samma.


/* 1. == jämför värde med typkonvertering, === jämför värde och typ. exempelvis "7"== 7 true, "7" === false. NaN === NaN false, null == undefined true, null === undefined false.
2. (ternary, if) bedöms som truthy/falsy. 
ex: 0? 'truuthy': 'falsy' if är undefined då blok körs inte. 3. NaN = ogiltigt tal, undefined = ingen tilldelning, 
   null = tomt värde avsiktligt satt.
*/

console.log(NaN === NaN); //false för att NaN är aldrig lika med NaN.
console.log(null == undefined);//är true jämförelse
console.log(null === undefined); //är false 


// Ternary operator (?:) för truthy/falsy
const resultet = 0? 'truthy': 'falsy';
console.log(resultet); //'falsy' 0 är falsy
//And (&&) operator
false && console.log('hello'); // Den körs aldrig för att den är redan false
const meddelande = 5 && 'hello!'; // den körs och visa hello
console.log(meddelande);// Hello
// default operator || OR
const valuta = undefined || 'EURO';// den körs och visar EURO
console.log(valuta) //EURO

//Fuctions
let name = 'Mikaela'
console.log("Utanför funktionen", name)

 function greet(name) {
  return "Hello," + name;
}
// Anrop av funktionen direkt i konsole.log
console.log(greet("Ann"));
//anrop med returnvärde sparat i variabel
const greetingMessage= greet("Sadiya");
console.log(greetingMessage);
console.log("Visa name igen:", name);
/* 
1. Funktionsdeklaration kan användas före den skrivs, till skillnad från uttryck/arrow.
2. Deklaration kan anropas före/efter, andra bara efter. 
3. name i funktionen är lokal, den globala name påverkar utskrifter utanför.
4. Parameter = namn i funktionen, argument = värdet man skickar in, variabel = sparad data.
*/











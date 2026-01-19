//"use strict" //treat all JS code as newer version
console.log("bhuvaneshwari")
    //node.js is environment +deno also
    //variables
const accountId = 144556 //cannot change
let accountEmail = "bhu@gmail.com" //use 
var accountPassword = "666" //issue in block scope  and functional scope , dont use it please 
accountCity = "Nizamabad" //never use 

accountEmail = "sai@gmail.com"
accountPassword = "646"
accountCity = "London"

let accountState; //undefined

console.table([accountId, accountEmail, accountPassword, accountCity, accountState])
    //alert(3+3) // we are using node js not browser
    //ECMA-script

//Datatypes
let name = "bhu" //string
let age = 18 //number
let isLaoggedIn = false //boolean

//number => 2 to power 53
//bigint large platform
//string =>" "
//boolean => true/false
//null - standalone value ,not undefined , its kaali 
//undefined => value not assigned
//symbol =>find uniqueness , used in react and figma

//object
console.log(typeof "hitesh"); //string
console.log(typeof age); //number
console.log(typeof null); //object
console.log(typeof undefined); //undefined 

//conversion and operations
let score = "33" //if 33a NaN but type is number, null will become 0, true will becone 1
console.log(typeof score)

let valueInNumber = Number(score)
console.log(valueInNumber, typeof valueInNumber)

//"33"=>33
//"33abc" =>NaN
//true =>1; false=>0

let isLoggedIn = 1 //"bhu"=>true,""=>false,1=>true,0=>false
let booleanIsLoggedIn = Boolean(isLoggedIn)
console.log(booleanIsLoggedIn)

let someNumber = 333
let stringNumber = String(someNumber)
console.log(stringNumber, typeof stringNumber);

//************operations */
let value = 3
let negvalue = -value
console.log(negvalue)
console.log(2 + 2)
console.log(2 - 2)
console.log(2 * 2)
console.log(2 ** 3)
console.log(2 / 2)
console.log(2 % 3) //used in cryptography

let str1 = "hello"
let str2 = "hitesh"
let str3 = str1 + str2
console.log(str3)

console.log("1" + 2);
console.log(1 + "2");
console.log("1" + 2 + 2); //after string java conctenates 
console.log(1 + 3 + "2"); //calculates until string is met

console.log(+true);
console.log(+"");

let gamecounter = 100;
console.log(gamecounter++);
console.log(gamecounter++);


//comparision
console.log(2 > 1);
console.log(2 >= 1);
console.log(2 < 1);
console.log(2 <= 1);

console.log("2" > 1);
console.log("02" > 1)

console.log(null > 0); //false
console.log(null == 0); //false
console.log(null >= 0); //true
//undefined in all cases false

//=== strict check check datatype and value also
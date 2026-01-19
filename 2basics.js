//primitive and non-premitive(7 reference type)

//primitive (call by value , changes in copy )
//7 types:String ,Number,Boolean,null,undefined,Symbol,BigInt
const score = 100
const scoreValue = 100.3
const isLoggedIn = false
const outsideTemp = null
let userEmail; //undefined
const id = Symbol('123')
const anotherid = Symbol('123')
console.log(id === anotherid); //false
// const bigInt = 2345678765432567865678903456789044567890879879 n
//Reference type(non premitive)
//Arrays,Objects,Functions

const heroes = ["shaktiman", "nagaraj", "doga"]
let myObj = {
    name: "hitesh",
    age: 22
}
const myfunction = function() {
    console.log("hello world");

}
console.log(typeof outsideTemp);

//https://262.ecma-international.org/5.1/#sec-11.4.3

// Number = number
// True/false = boolean
// String=string
// Null = object
// Undefined = undefined
// Function = function
//But know as object function


//**************************************** */
//MEMORY
//Stack (primitive,copy),Heap (non-primitive,refernce variable is changed)

let myytname = "Captivating-Truth" //stack
let anothername = myytname //stack copy is gen myytname and  anothername in stack
anothername = "The Project Journal" //changed value of copy not original
console.log(anothername);

let userOne = {
        email: "user@google.com",
        upi: "user@ybl"
    } //heap ,in stack userOne which references heap obj

let userTwo = userOne //userTwo is created in heap which references heap same userOne
    //that means userOne and userTwo references same object

userTwo.email = "bhu@gmail.com"
console.log(userOne.email);

//*********************** */
//STRINGS
const name = "hitesh"
const repoCount = 50
console.log(name + repoCount + "Vlaue")
console.log(`Hello my name is ${name} and my repo count is ${repoCount}`);

const gameName = new String("hitesh-hc")
console.log(gameName) //[String: 'hitesh']
console.log(typeof gameName) //object
console.log(typeof name) //string
console.log(gameName[0])
console.log(gameName.__proto__)
console.log(gameName.length)
console.log(gameName.toUpperCase()) //original is not changed
console.log(gameName.charAt(3))
console.log(gameName.indexOf('t'))
const newString = gameName.substring(0, 4)
console.log(newString); //hite

//const anotherString = gameName.slice(0, 4)//hite
const anotherString = gameName.slice(-8, 4) //ite
console.log(anotherString);

const new1 = "   hitesh   "
console.log(new1);
console.log(new1.trim());

const url = "https://bhu.com/bhu%20goud"
console.log(url.replace('%20', '-'))
console.log(url.includes("bhu"));

console.log(gameName.split("-"))

//******************************* */
//NUMBERS and MATHS
const score1 = 400
const balance = new Number(100)
console.log(balance);
console.log(balance.toString().length);
console.log(balance.toFixed(2));

const othernumber = 123.8456 //123.3456//
console.log(othernumber.toPrecision(3));

const hundreds = 100000000
    //console.log(hundreds.toLocaleString()); //100,000,000
console.log(hundreds.toLocaleString('en-IN')); //10,00,00,000

//********************************** */
//NUMBERS
Number.MIN_SAFE_INTEGER;
Number.MAX_SAFE_INTEGER;
Number.EPSILON;
Number.POSITIVE_INFINITY;
//MATHS
console.log(Math)
console.log(Math.abs(-3)) //absolute value
console.log(Math.round(4.3)) //4
console.log(Math.ceil(4.3)) //5
console.log(Math.floor(4.3)) //4
console.log(Math.round(4.6)) //5
console.log(Math.ceil(4.6)) //5
console.log(Math.floor(4.6)) //4
console.log(Math.round(4.5)) //5*

console.log(Math.min(4, 6))
console.log(Math.max(4, 6))
console.log(Math.floor(Math.random() * 10) + 1) //0-1

const min = 10
const max = 20
console.log(Math.floor(Math.random() * (max - min + 1)) + min)

//*************************** */
//DATES and TIME
let mydate = new Date()
console.log(mydate); //2025-12-24T18:14:30.454Z
console.log(mydate.toString()); //Wed Dec 24 2025 23:44:30 GMT+0530 (India Standard Time)
console.log(mydate.toDateString()); //Wed Dec 24 2025
console.log(mydate.toISOString()); //2025-12-24T18:14:30.454Z
console.log(mydate.toLocaleString()); //12/24/2025, 11:45:49 PM
console.log(mydate.toLocaleTimeString()); //11:45:49 PM
console.log(mydate.toJSON()); //2025-12-24T18:15:49.749Z

console.log(typeof mydate);

const mycreatedDate = new Date(2023, 0, 23); //months start from 0
console.log(mycreatedDate.toLocaleDateString());
const mycreatedDate1 = new Date("2025-01-25"); //months start from 1
console.log(mycreatedDate1.toLocaleDateString());
const mycreatedDate2 = new Date("25-01-2025"); //months start from 1
console.log(mycreatedDate1.toLocaleDateString());

let mytimeStamp = Date.now()
console.log(mytimeStamp) //1766600686863
console.log(mycreatedDate.getTime()); //1674412200000
console.log(Math.floor(Date.now() / 1000)); //1766600686

let newDate = new Date()
console.log(newDate); //2025-12-24T18:24:46.863Z
console.log(newDate.getMonth()); //11
console.log(newDate.getDay()); //3

newDate.toLocaleString('default', {
    weekday: "long",
    // timeZone:
})
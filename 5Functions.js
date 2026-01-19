//FUNCTIONS

const { format } = require("express/lib/response")

function sayMyName() {
    console.log("B")
    console.log("h")
    console.log("u")
    console.log("v")
    console.log("n")
    console.log("a")
}
//sayMyName->reference,sayMyName()->function
sayMyName()

function add(n1, n2) {
    console.log(n1 + n2);
    return n1 + n2
}
const result = add(2, "5")
console.log(result);

function loginMessage(username) {
    // if (username === undefined) {
    if (!username) { //not undefined makes the condition true and enters loop
        return `please enter the username`
    }
    return `${username} jsut logged in`
}

function loginMessage1(username = "default name") {

    return `${username} just logged in`
}

console.log(loginMessage("bhu"))
console.log(loginMessage())
console.log(loginMessage1())

function calculateCartPrice(val1, val2, ...num1) { //rest operator. it is also called spread depending on the functionality
    //num1 is array
    return num1;
}
console.log(calculateCartPrice(200, 300, 400, 500, 2000)); // 200 goes into val1 and 300 goes to val2

const user = {
    username: "Bhu",
    price: "100000000000"
}

function handleObject(anyObject) {
    console.log(`Username is ${anyObject.username} and price is ${anyObject.price}`);

}
handleObject(user)
handleObject({
    username: "sam",
    price: "199"
})

const myNewArray = [200, 300, 400, 500]

function getArray(anyArray) {
    console.log(anyArray);
    return anyArray[0]
}
console.log(getArray(myNewArray));

//SCOPE

var c = 300
let a = 100
if (true) {
    let a = 10
    const b = 20
    var c = 30 //can be re declared 

}

console.log(a); //prints not declsred if we want to accees without declaring it outside if {}
// console.log(b);//not declared
console.log(c); //value got printed scope is outside also

function one() {
    const username = "bhu"

    function two() { //child function can access parents variable
        const website = "youtube"
        console.log(username); //can access username because scope is in one . two is also in one 

    }
    // console.log(website)//cant access because scope of website is inside the two()
    two()
}
one()

//++++++++++++++++interesting++++++++++
console.log(addone(5)); //can be called function before only,hoisting
function addone(value) {
    return value + 1
}

//console.log(addTwo(5));//cannot be called before 
const addTwo = function(num) { //it is also function also called expression
    return num + 2
}

console.log(addTwo(5));

//Arrow Functions+++++++++++++++++++++++++++++++++++
//this keyword
console.log("ARROW FUNCTIONS");

const user1 = {
    username: "bhu",
    price: 100,

    welcomeMessage: function() {
        console.log(`${this.username} , welcome to website`);
        console.log(this);

    }

}
user1.welcomeMessage()
user1.username = "sam"
user1.welcomeMessage()

console.log(this); //{}, incase of browser window object

function chai() {
    let username = "bhu"
    console.log(this.username); //undefined 
}
chai()

//conclusion "this" is used in objects not function . in functions we got o/p undefined

const chai1 = function() {
    let username = "bhu"
    console.log(this.username);
}
chai1()
    // **remove function keyword and after braces put =>
const chai2 = () => {
    let username = "bhu"
    console.log(this); //in arrow function we cannot use "this" . in regular function some o/p is given but in arrow function o/p:{}
}
chai2()

//arrow function
const addTwo1 = (n1, n2) => {
    return n1 + n2
}
console.log(addTwo1(1, 2));

//implicit function, simple remove braces and no need to write return statement
const addTwo2 = (n1, n2) => (n1 + n2) // wrap in parantehesis 
    // because while returning objects inplace of (n1+n2) -> {username:"hitesh"} o/p will be undefined 
console.log(addTwo2(1, 2));

const myArray = [1, 2, 3, 4, 5]
    // myArray.forEach()
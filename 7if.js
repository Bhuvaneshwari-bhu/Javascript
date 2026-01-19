//if
const isUserLoggedIn = true
if (isUserLoggedIn) {
    const name = "user"
    console.log(`${name} logged in`);

} else {
    console.log(`user logged out`);
}

//short hand notation
const balance = 1000;
if (balance < 500) console.log("test1")
else if (balance < 1000) console.log("test2")
else console.log("test3")

const isUserLoggedIn1 = true
const debitCard = true
const loggedInFromGoogle = false
const loggedInFromEmail = true


if (isUserLoggedIn1 && debitCard) {
    console.log("allow to buy");

}

if (loggedInFromEmail || loggedInFromGoogle) {
    console.log("allow to buy");
}

const month = 3;
switch (month) {
    case 1:
        console.log("Jan");
        break;
    case 2:
        console.log("Feb");
        break;
    case 3:
        console.log("March");
        break;
    case 4:
        console.log("April");
        break;
    case 5:
        console.log("May");
        break;
    default:
        console.log("non of the above ");

}

//Truthy and falsy
const userEmail = "hitesh.ai" //""->no user email
if (userEmail) {
    console.log(userEmail);

} else {
    console.log("no user email");

}

//falsy value:
// false, 0,-0,BigInt 0n ,"",null,undefined,NaN

//truthy values:
//"0",'false'," ",[],{},function(){}

if (userEmail.length === 0) {
    console.log("Array is empty");

}
const emptyObj = {}
if (Object.keys(emptyObj).length === 0) { //function returns array and length is found
    console.log("objetc is empty");

}

//Nullish Coalescing Operator(??):null undefined
let val1;
// val1 = 5 ? ? 10
// val1 = null ? ? 10
// val1 = undefined ? ? 10
console.log(val1);

//Terenary operator
// condition ?if true :if falsee
const iceTeaPrice = 100
iceTeaPrice <= 80 ? console.log("<80") : console.log(">80");
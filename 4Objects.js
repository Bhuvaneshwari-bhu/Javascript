//OBJECTS
//singleton-made with constructors  Object.create
//objects as literals - not singleton
const mySym = Symbol("key1")
const JsUser = {
    name: "Ryakala Bhuvaneshwari",
    "nickname": "bhu",
    [mySym]: "myKey", //special if we dont put square braces its treated as String
    age: 18,
    location: "London",
    email: "bhu@gmail.com",
    isLoggedIn: false,
    lastLoginDays: ['Mondays', 'saturday']
}
console.log(JsUser.email);
console.log(JsUser["email"]);
console.log(JsUser[mySym]); //special , its symbol

JsUser.email = "hitesh@gmail.com"
    // Object.freeze(JsUser) //cant update 

JsUser.email = "hitesh@chatgpt.com"
console.log(JsUser) //hitesh@gmail.com

JsUser.greeting = function() {
    console.log("Hello Js User");

}
JsUser.greetingTwo = function() {
    console.log(`Hello Js User,${this.name}`);

}
console.log(JsUser.greeting);
console.log(JsUser.greeting())
JsUser.greetingTwo()
console.log(JsUser);

const tinderUser = new Object()
    // const tinderUser={}//non singleton
console.log(tinderUser);
tinderUser.id = "123abc"
tinderUser.name = "katrina"
tinderUser.isLoggedIn = false
console.log(tinderUser);
const regularUser = {
    email: "bhu@gmail.com",
    fullname: {
        //object inside an object
        firstname: "hitesh",
        lastname: "choudary"
    }
}
console.log(regularUser); //
console.log(regularUser.fullname); //{ firstname: 'hitesh', lastname: 'choudary' }
console.log(regularUser.fullname.lastname); //choudary

const obj1 = {
    1: "a",
    2: "b"
}
const obj2 = {
    3: "a",
    4: "b"
}
const obj3 = {...obj1, ...obj2 } //easy
    // const obj3 = Object.assign({}, obj1, obj2)//{} is optional but better if u write
console.log(obj3);

const users = [{
        id: 1,
        email: "bhu@gmail.com"
    },
    {
        id: 1,
        email: "bhu@gmail.com"
    },
    {
        id: 1,
        email: "bhu@gmail.com"
    }

]
users[1].email
console.log(Object.keys(tinderUser)); //all keys in array format
console.log(Object.values(tinderUser));
console.log(Object.entries(tinderUser));
console.log(tinderUser.hasOwnProperty('isLoggedIn'));

const course = {
        cousename: "Applied ML",
        price: "0",
        courseInstructer: "Bhuvaneshwari"
    }
    //course.courseInstructer
const { courseInstructer: inst } = course
console.log(inst); //COOL!!!

const navbar = ({ company }) => { //destructuring

}
navbar(company = "hitesh")


//JSON
// {
//     "name1" : "hitesh",
//     "coursename1" : "js",
//     "price1" : "free"
// }

//many API's in below format
[
    {},
    {},
    {}
]
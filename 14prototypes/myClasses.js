//ES6

// class User {
//     constructor(username, email, pwd) {
//         this.username = username
//         this.email = email
//         this.pwd = pwd
//     }
//     encryptPassword() {
//         return `${this.pwd}abc`
//     }
//     changeUsername() {
//         return `${this.username.toUpperCase()}`
//     }
// }

// const chai = new User('chai', 'chai@gmail.com', '123')
// console.log(chai.encryptPassword());
// console.log(chai.changeUsername());


//behind the scene
function User(username, email, pwd) {
    this.username = username
    this.email = email
    this.pwd = pwd
}

User.prototype.encryptPassword = function() {
    return `${this.pwd}abc`
}

const tea = new User('tea', 'chai@gmail.com', '321')
console.log(tea.encryptPassword());
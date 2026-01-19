// so when a function calls another function....
//there is a global execution context in execution context stack and above it many calls.
//when a function calls another ,it is kept on top of stack.
//that call has this keyword:here problem arises in js
//this refers? global execution context i.e window . in node environment empty object {}

function SetUsername(username) {
    this.username = username
}

function createUser(username, email, password) {
    // SetUsername(username)//not called
    // SetUsername.call(username)//called but execution context(variables) is gone after calling
    SetUsername.call(this, username) //send the 'this'
    this.email = email
    this.password = password
}

const chai = new createUser('chai', 'chai@gmail.com', '123')
console.log(chai);
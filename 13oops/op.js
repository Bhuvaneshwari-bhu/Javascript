const user = {
        username: "bhu",
        logincount: 8,
        signedIn: true,
        getUserDetails: () => {
            console.log('got user details from db')
            console.log(`${this.username}`)
        }
    }
    // console.log(user.username, user.getUserDetails())
function User(username, logincount, signedIn) {
    this.username = username
    this.logincount = logincount
    this.signedIn = signedIn
    this.greet = function() {
        console.log(`${this.username} ji `)
    }

    // return this//by default it returns

}
// const userOne = User('hitesh', 12, true)
// const userTwo = User('chai', 13, false)//overwrite
//new : create empty obj called instance
//constructor fun call with new keyword
//this : all are wrapped
//returned 
const userOne = new User('hitesh', 12, true)
const userTwo = new User('chai', 13, false)
console.log(userOne)
console.log(userOne.constructor) //reference of own
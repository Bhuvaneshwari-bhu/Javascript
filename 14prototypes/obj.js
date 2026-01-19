function multiplyBy5(num) {
    return num * 5
}

multiplyBy5.power = 2

console.log(multiplyBy5(5))
console.log(multiplyBy5.power)
console.log(multiplyBy5.prototype)

function createUser(username, score) {
    this.username = username
    this.score = score
}
//can we inject more functionalities likw .map,.foreach

createUser.prototype.increment = function() {
    this.score++
}

createUser.prototype.printMe = function() {
    console.log(this.score)
}

// const chai = createUser('chai', 25)
// const tea = createUser('tea', 250)

const chai = new createUser('chai', 25)
const tea = new createUser('tea', 250)

//chai.map()//no need to write prototype
chai.printMe()

//new keyword creates new js object
//object gets linked to prototype of constructor function
//by default this -> new object is returned
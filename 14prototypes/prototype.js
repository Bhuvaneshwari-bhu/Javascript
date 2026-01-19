let myName = 'hitesh     '
console.log(myName.trim().length)
    //challenge 1: create a method truelength

let myHeroes = ['thor', 'spiderman']
let heroPower = {
    thor: 'hammer',
    spiderman: 'sling',

    getSpiderPower: function() {
        console.log(`spidy power is ${this.spiderman}`)
    }
}

Object.prototype.hitesh = function() {
    console.log(`hitesh is present in all objects`)
}

heroPower.hitesh()
myHeroes.hitesh()

Array.prototype.newPower = function() {
    console.log('power given to array')
}

// heroPower.newPower()//error
myHeroes.newPower()


//inheritance

const User = {
    name: 'chai',
    email: 'chai@gmail.com'
}

const Teacher = {
    makeVideo: true
}
const TeachingSupport = {
    inAvailable: false
}

const TASupport = {
    makeAssignment: 'js',
    fullTime: true,
    __proto__: TeachingSupport //prototypal inheritance, now TASupport can access teachningSupport
}

Teacher.__proto__ = User //teacher can access properties of user

//modern syntax
Object.setPrototypeOf(TeachingSupport, Teacher)

let anotherUserName = 'chai          '
String.prototype.trueLength = function() {
    console.log(`true length is:${this.trim().length}`)
}
anotherUserName.trueLength()
'   bhuvaneshwari   '.trueLength()
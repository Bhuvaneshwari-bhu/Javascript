class User {
    constructor(username) {
        this.username = username
    }
    logMe() {
        console.log(`UserName is ${this.username}`);

    }
}

class Teacher extends User {
    constructor(username, email, pwd) {
        super(username)
        this.email = email
        this.pwd = pwd
    }

    addCourse() {
        console.log(`new course was added by ${this.username}`);

    }
}

const chai = new Teacher('chai', 'chai@gmail.com', '123')
chai.addCourse()

const mchai = new User('mchai', 'chai@gmail.com', '123')
    // mchai.addCourse()//no  access
mchai.logMe()

console.log(chai === mchai) //false
console.log(chai instanceof Teacher) //true
console.log(chai instanceof User) //true
console.log(mchai instanceof Teacher) //false
console.log(mchai instanceof User) //true
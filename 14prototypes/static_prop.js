class User {
    constructor(username) {
        this.username = username
    }
    logMe() {
        console.log(`UserName is ${this.username}`);

    }

    static createId() { //no access to the objects
        return `123`
    }
}

const hitesh = new User('hitesh')
    // console.log(hitesh.createId());

class Teacher extends User {
    constructor(username, email) {
        super(username)
        this.email = email

    }
}
const iphone = new Teacher('iphone', 'iphon@ghbj')
iphone.logMe()
    // console.log(iphone.createId())//no access
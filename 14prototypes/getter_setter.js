//during get and set  put underscore before variable: _pwd
class User {
    constructor(email, pwd) {
        this.email = email
        this.pwd = pwd
    }
    get pwd() {
        return `${this._pwd}bhu`
    }
    set pwd(value) {
        this._pwd = value //new variable because issue with constructor and setter
    }
}

const bhu = new User('bhu@gmail.com', '123')
console.log(bhu.pwd)
function User(email, pwd) {
    this._email = email
    this._pwd = pwd

    Object.defineProperty(this, 'email', {
        get: function() {
            return this._email
        },
        set: function(value) {
            this._email = value
        }

    })
    Object.defineProperty(this, 'pwd', {
        get: function() {
            return this._pwd
        },
        set: function(value) {
            this._pwd = value
        }

    })
}

const chai = new User('bhu@hjh', '123')

console.log(chai.email);
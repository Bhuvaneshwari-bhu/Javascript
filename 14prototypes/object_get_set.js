const User = {
        _email: 'bhu@hsk',
        _pwd: 'abc',

        get email() {
            return this._email
        },
        set email(value) {
            this._email = value
        }
    }
    //not used mostly , weird
const tea = Object.create(User)
console.log(tea.email)
    //_ means private
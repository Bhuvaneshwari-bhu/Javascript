//promises
//the promise object represents the eventual completion (or failure) of an asynchronous operation and its resulting value.
//has 3 states:
//pending:initial state,neither fulfilled nor rejected
//fullfilled :meaning that the operation was completed successfully
//rejected:meaning that the operation failed

const promise1 = new Promise(function(resolve, reject) {
        //DO an async task
        //DB calls,cryptography,network calls
        setTimeout(function() {
            console.log('Async task is complete')
            resolve() //connect to .then()
        }, 1000)

    })
    //promise is created . now consume it
promise1.then(function() {
        console.log('promise consumed')
    }) //consumed~directly connected to resolve


new Promise(function(resolve, reject) {
    setTimeout(() => {
        console.log('async task 2')
        resolve()
    }, 1000)
}).then(function() {
    console.log("async 2 resolved")


})
const promise3 = new Promise(function(resolve, reject) {
    setTimeout(() => {
        resolve({ username: 'chai', email: "bhu@gmail.com" })
    }, 1000)
})
promise3.then(function(user) {
    console.log(user); //whatever passed in resolve is recieved here
})

const promise4 = new Promise(function(resolve, reject) {
    setTimeout(() => {
        let error = true
        if (!error) {
            resolve({ username: 'chai', email: "bhu@gmail.com" })
        } else {
            reject('something went wrong')
        }
    }, 2000)
})
promise4.
then((user) => {
        console.log(user)
        return user.username
    })
    .then((username) => {
        //user.username is returned ,CHAINING
        console.log(username)
    })
    .catch((error) => {
        console.log("error:something went wrong")
    })
    .finally(() => {
        console.log('Default:the promise is either resolved or rejected')
    })

const promise5 = new Promise((resolve, reject) => {
    setTimeout(() => {
        let error = false
        if (!error) {
            resolve({ username: 'bhu', pwd: "123" })
        } else {
            reject('JS went wrong')
        }
    }, 2000)
})

//insted of then you can use async & await
async function consumePromise5() {
    // const response = await promise5
    // console.log(response)

    try {
        const response = await promise5
        console.log(response)

    } catch (error) {
        console.log(error)
    }
}
consumePromise5()

//insted of xml requests
async function getALlUsers() {
    try {
        const response = await fetch('https://jsonplaceholder.typicode.com/users')
        const data = await response.json() //wow ! dont forget to await because conversion of string->JSON is time taking 
        console.log(data)
    } catch (error) {
        console.log(error)
    }
}
getALlUsers()
    //using then
fetch('https://api.github.com/users/Bhuvaneshwari-Bhu')
    .then((response) => {
        return response.json()
    })
    .then((data) => {
        console.log(data) //from previous then
    })
    .catch((error) => console, log(error))
    //fetch is global fun-network based req,return promise,
    //404 resolve or reject , 404 is response.
    //fetch() ->it works as two parts , one as webbrowser/node(->network request,if response goes to onfullfilled[404 error],if req rejected it goes to onRejection[])  and another as memory reserving(Data,onfullfilled[],onRejection[]) in global memory we get data as a response.
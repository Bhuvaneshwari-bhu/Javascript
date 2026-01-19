const coding = ["js", "ruby", "java", "python", "c++"]
const values = coding.forEach((item) => {
    console.log(item);

})

const myNums = [1, 2, 3, 4, 5, 6, 7]
let newNums = myNums.filter((num) => num > 4)
console.log(newNums);

newNums = []
myNums.forEach((num) => {
    if (num > 4) {
        newNums.push(num)
    }
})
console.log(newNums);

//real world example
const books = [
    { title: "Book 1", genre: 'Fiction', publish: 1982 },
    { title: "Book 2", genre: 'History', publish: 1983 },
    { title: "Book 3", genre: 'Fiction', publish: 1991 },
    { title: "Book 4", genre: 'Science', publish: 1967 },
    { title: "Book 5", genre: 'Fiction', publish: 1972 },
    { title: "Book 6", genre: 'History', publish: 1989 }



]
const userbooks = books.filter((bk) => { return bk.genre === 'History' && bk.publish > 1800 })
console.log(userbooks);

const newNums1 = myNums.map((num) => num + 10) //easy and intresting 
console.log(newNums1);

//chaining
const newNums2 = myNums
    .map((num) => num * 10) //this o/p will be i/p for next map
    .map((num) => num + 1)
    .filter((num) => num >= 40)
console.log(newNums2);

//Array.prototype.reduce()

const array1 = [1, 2, 3, 4]
const initialValue = 0
    // const sumWithInitial = array1.reduce(
    //     (accumulator, currentValue) => accumulator + currentValue, initialValue
    // );
const sumWithInitial = array1.reduce(function(acc, curr) {
    console.log(acc + curr)
    return acc + curr
}, 0)
console.log(sumWithInitial);

//what happens: initiallly accumulater value is filled with initilaValue
//from next accumulater is updated with (accumulator+currentValue)
//currentValue is the value we are at in array
//Application . shopping cart
//const mytotal=mynums.reduce(()=>())
//const mytotal=mynums.reduce((acc,curr)=>())
//const mytotal=mynums.reduce((acc,curr)=>(acc+curr),0)//little smart

const shoppingCart = [{
        item: "js course",
        price: 599
    },
    {
        item: "ML course",
        price: 5999
    },
    {
        item: "AI/ML/DS course",
        price: 12999
    }
]
const total = shoppingCart.reduce((acc, curr) => (acc + curr.price), 0)
console.log(total);
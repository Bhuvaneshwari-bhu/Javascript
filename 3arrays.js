//ARRAYS
const myarr = [0, 1, 2, 3, 4, 5, true, "hitesh"]
const myarr1 = new Array(0, 1, 2, 3, 4, 5)
console.log(myarr)
    //shallow copy of an object share the same reference point
    //Deep copy of an object donot share the same reference point
    //methods
console.log(myarr[0]);
console.log(myarr.push(6));
console.log(myarr)
console.log(myarr.pop())
console.log(myarr)
myarr.unshift(9) //insert at beginnning, time consuming 
console.log(myarr)
myarr.shift() //removes from begining
console.log(myarr)
    //       start              end
    //    arr.shift()         arr.pop()
    //    arr.unshift(num)   arr.push(num)
console.log(myarr.includes(9)) //false
console.log(myarr.indexOf(9)) //-1
const newarr = myarr.join() //converted to string
console.log(myarr)
console.log(newarr)

//slice or splice
console.log(myarr)
const myn1 = myarr.slice(1, 3)
console.log("A", myn1) //[1,2]
console.log("B", myarr)
const myn2 = myarr.splice(1, 3) //splice modifies the original array
console.log("C", myn2) //[1,2,3]
console.log("D", myarr)

//PART2
const m_heroes = ["Ram", "Arjum", "Surya"]
const dc = ["superman", "flash", "batman"]
    //m_heroes.push(dc)////[ 'Ram', 'Arjum', 'Surya', [ 'superman', 'flash', 'batman' ] ]

console.log(m_heroes.concat(dc)) //returns new array

const all = [...m_heroes, ...dc]
console.log(all); //[ 'Ram', 'Arjum', 'Surya', 'superman', 'flash', 'batman' ]

const another_array = [1, 2, 3, [4, 5, 6], 7, [6, 7, [5, 4]]]
const real_another_array = another_array.flat(Infinity)
console.log(real_another_array);
console.log(Array.isArray("hitesh"));
console.log(Array.from("hitesh"));
console.log(Array.from({ name: "hitesh" })); //intresting

let score1 = 100
let score2 = 200
let score3 = 300
console.log(Array.of(score1, score2, score3))
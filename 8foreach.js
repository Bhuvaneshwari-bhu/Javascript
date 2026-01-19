//LOOPS /ITERATIONS

array = [1, 12, 23, 34, 45, 56]

for (let i = 0; i < array.length; i++) {
    const element = array[i];
    console.log(element);

}

for (let i = 0; i < array.length; i++) {
    const element1 = array[i];
    for (let j = i; j < array.length; j++) {
        const element2 = array[j];
        console.log(element1, element2);

    }
}

let i = 0
while (i < array.length) {
    const element = array[i];
    console.log(`index:${i} and value:${element}`);
    i++
}

let score = 11
do {
    console.log(score);
    score++;

} while (score <= 10);

//for of
// ["","",""]
// [{},{},{}]

const arr = [1, 2, 3, 4, 5]

for (const element of arr) {
    console.log(element);

}

const greet = "hello world"
for (const element of greet) {
    console.log(`${element}`);

}

//Maps
const map = new Map()
map.set('In', "India")
map.set('USA', "United States of America")
map.set('UK', "United Kingdom")

console.log(map);

for (const key of map) {
    console.log(key);
    console.log(`key :${key[0]} => value:${key[1]}`);
}

for (const [key, val] of map) {
    console.log(key, ":-", val);

}
console.log("***************************************");

// for (const key in map) {
//     console.log(map[key]);

// }//not possible

const myobj = { //not iterable
        bunny: "Allu Arjun",
        mehbooba: "Akask puri"
    }
    // for (const [key, val] of myobj) {
    //     console.log(key, "->", val);

// }//error

//use for in
for (const key in myobj) {
    console.log(`${key} shortcut is for ${myobj[key]}`);

}

const programming = ["js", "html", "c", "java", "python"]
for (const key in programming) {
    console.log(programming[key]);
}

programming.forEach(element => {
    console.log(element);

});

programming.forEach(function(element) {
    console.log(element);

});

programming.forEach((element) => {
    console.log(element);
})

function printMe(element) {
    console.log(element);
}
programming.forEach(printMe)

programming.forEach((element, index, arr) => {
    console.log(element, index, arr);
})

const myCoding = [{
        languageName: "javascript",
        languageFileName: "js"
    },
    {
        languageName: "java",
        languageFileName: "java"
    },
    {
        languageName: "python",
        languageFileName: "py"
    }
]
myCoding.forEach((item) => {
    console.log(item.languageName);

})
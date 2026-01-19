const randomColor = function() {
    const base = '0123456789ABCDEF';
    let color = '#';
    for (let i = 0; i < 6; i++) {
        color += base[Math.floor(Math.random() * 16)];
    }
    return color;
};
let intervalID = null;
const startChange = function() {
    if (!intervalID) {
        intervalID = setInterval(newcolor, 1000);
    }

    function newcolor() {
        document.body.style.backgroundColor = randomColor();
    }
};
document.querySelector('#start').addEventListener('click', startChange);

const stopChange = function() {
    clearInterval(intervalID);
    intervalID = null;
};
document.querySelector('#stop').addEventListener('click', stopChange);
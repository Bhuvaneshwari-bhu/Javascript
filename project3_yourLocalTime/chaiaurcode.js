const clock = document.getElementById('clock');
// document.querySelector('#clock')

setInterval(function() {
    let date = new Date();
    // console.log(date.toLocaleTimeString());
    clock.innerText = date.toLocaleTimeString();
}, 1000);

//this is special functuion which iterates after every second , 1000 ms
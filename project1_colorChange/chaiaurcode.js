//https://stackblitz.com/edit/dom-project-chaiaurcode?file=index.html

const buttons = document.querySelectorAll('.button');
// console.log(buttons);//nodelist
const body = document.querySelector('body');
buttons.forEach((button) => {
    console.log(button);
    button.addEventListener('click', function(e) {
        console.log(e);
        console.log(e.target);
        body.style.backgroundColor = e.target.id;
    });
});
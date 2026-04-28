let a = document.querySelector('ul');
let b = a.querySelector('li');
a.removeChild(b);

let c = document.querySelector('h1');

c.addEventListener('click', function() {
    c.style.color = 'red';
});

let inp = document.querySelector('input');
inp.addEventListener('input', function(details) {
    console.log(details.data);
});

let d = document.querySelector('select');
d.addEventListener('change', function() {
    console.log(d.value);
});


let heading = document.querySelector('.deviceS');
let select = document.querySelector('select');

select.addEventListener('change', function() {
    heading.textContent = 'Device is changed';
});
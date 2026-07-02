let navbar = document.querySelector('#navbar');
let links = document.querySelectorAll('#nav-link');
let logoNavbar = document.querySelector('#logoNavbar');
let collapse = document.querySelector('.navbar-collapse');


console.dir(logoNavbar);


window.addEventListener('scroll', () => {
    let scrolled = window.scrollY;

    if (scrolled > 0) {
        navbar.classList.remove('bg-black');
        navbar.classList.add('bg-yellow');
        collapse.classList.remove('bg-black');
        collapse.classList.add('bg-yellow');
        navbar.style.height = '70px';
        links.forEach((link) => {
            link.style.color = 'var(--black)';
        });
        logoNavbar.src = 'http://127.0.0.1:5500/media/logo rosso.png';

    } else {
        navbar.classList.add('bg-black');
        navbar.classList.add('bg-yellow');
        collapse.classList.add('bg-black');
        collapse.classList.remove('bg-yellow');
        navbar.style.height = '140px';
        links.forEach((link) => {
            link.style.color = 'var(--yellow)';
        });
        logoNavbar.src = 'http://127.0.0.1:5500/media/logo giallo.png';
    }

});


// Chiamate Asicrone:
// setInterval(): crea un loop infinito in cui possiamo gestire la durata delle singole interazione
// il set Interval() accetta due parametri: il primo è la collback, ilk secondo è l'intervallo di tempo che deve passare tra un interazione e l'altra
// clearInterval(): interrompe il loop infinito creato da setInterval pulendolo()
// setTimeout: esegue una funzione dopo un determinato intervallo di tempo, ma lo fa una sola volta

let firstNumber = document.querySelector('#first-number');
let secondNumber = document.querySelector('#second-number');
let thirdNumber = document.querySelector('#third-number');

let confirm = true;



function createInterval(n, element, time) {
    let counter = 0;

    let interval = setInterval(() => {
        if (counter < n) {
            counter++;
            element.innerHTML = counter;
        } else {
            clearInterval(interval);
        }
    }, time); // 1000ms = 1s

    setTimeout(() => {
        confirm = true;
    }, 8000); // 1000ms = 1s

}


// IntersectionObserver: è una Classe del broswer che si occupa di far scattare una funzione nel momento in cui sul browser è visibile gli elementi HTML che non indichiamo.
// new: keyword che mi permette di generare un oggetto  partendo da una classe


let observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {
        if (entry.isIntersecting && confirm) {
            entry.target.classList.add('show');
            createInterval(100, firstNumber, 100);
            createInterval(200, secondNumber, 50);
            createInterval(300, thirdNumber, 20);
            confirm = false;
        }
    });

});

observer.observe(firstNumber);

let reviews = [
    { user: 'Mario', description: 'Il più bel sito al mondo', rank: 5 },
    { user: 'Giovanni', description: 'non mi piace per niente', rank: 2 },
    { user: 'Luca', description: 'nulla di che', rank: 2 },
    { user: 'Giulia', description: 'Il più bel sito al mondo', rank: 3 }

]

let swiperWrapper = document.querySelector('.swiper-wrapper');

reviews.forEach((review) => {
    let div = document.createElement('div');
    div.classList.add('swiper-slide');
    div.innerHTML = `
     <div class="card-review">
                                <p class="lead text-center">${review.description}</p>
                                <p class="h4 text-center">${review.user}</p>
                                <div class="d-flex justify-content-center">
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                    <i class="fa-solid fa-star"></i>
                                </div>
                            </div>
    `;
    swiperWrapper.appendChild(div);
});


// swiper: è una libreria che ci permette di creare slider in maniera semplice e veloce. Per poterla utilizzare dobbiamo prima importarla nel nostro progetto, sia il file CSS che il file JS. Una volta importata possiamo inizializzarla creando un nuovo oggetto Swiper() e passandogli come parametro il selettore dell'elemento HTML che vogliamo trasformare in uno slider. Possiamo anche passare un oggetto di configurazione per personalizzare lo slider.

const swiper = new Swiper('.swiper', {
    // Optional parameters
    direction: 'horizontal',
    loop: true,

    // Navigation arrows
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },

});




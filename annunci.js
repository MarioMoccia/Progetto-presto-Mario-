// .json: Javascript Object Notification

// API SONO CHIAVI CHE CI PERMETTONO DI RAGGIUNGERE UN .JSON ONLINE

// chiamata asicrone usa la funzionalità fetch() per recuperare dati da un file .json
// estrarre il dato sotto forma di promise e poi manipolarlo con il metodo .then() per convertire la promise nel dato strutturale e di poterlo utilizzare come tale su JS.

// il primo passaggio è fetch() collego il .json ne ottengo una promise
// secondo passaggio alla fetch() con .then() converto la promise in un dato strutturale js
// terzo passaggio con un altro .then() utilizzare il dato ottenuto

// .json() è un metodo che converte la promise in un oggetto js

fetch('./annunci.json').then((response) => response.json()).then((data) => {
    data.sort((a, b) => a.price - b.price);

    let radioWrapper = document.querySelector('#radioWrapper');
    let cardWrapper = document.querySelector('#cardWrapper');


    function radioCreate() {
        let categories = data.map((annunci) => annunci.category);

        // ci sono due metodi: forEach e Set

        //      let uniqueCategories = []

        //       categories.forEach((category) => {
        //           if (!uniqueCategories.includes(category)) {
        //               uniqueCategories.push(category)
        //           }

        //       });

        // set(): classe che reestituisce, partendo da un array, un nuovo oggetto di tipo set il quale contiene solo valori univoci
        // Array.from(): mi permette di convertire un array-like in un array 

        let uniqueCategories = Array.from(new Set(categories));

        uniqueCategories.forEach((category) => {

            let div = document.createElement('div');
            div.classList.add('form-check');
            div.innerHTML = `
            <input class="form-check-input" type="radio" name="categories" id="${category}">
            <label class="form-check-label" for="${category}">
                ${category}
            </label>
            `;
            radioWrapper.appendChild(div);


        });




    }

    radioCreate();

    function troncaParola(string) {
        if (string.length > 15) {
            return string.split(' ')[0] + '...';
        } else {
            return string;
        }
    }

    function showCards(array) {
        cardWrapper.innerHTML = '';
        array.forEach((annuncio) => {
            let div = document.createElement('div');
            div.classList.add('card-custom');
            div.innerHTML = `
                <p class="h2">${troncaParola(annuncio.name)}</p>
                <p class="h3">${annuncio.category}</p>
                <p class="lead">${annuncio.price}</p>
            `;
            cardWrapper.appendChild(div);
        });
    }

    showCards(data);

    function filterByCategory(categoria) {
        // In questa funzione ho bisogno di ottenere un nuovo array partendo da data e gli elementi del nuovo array dovranno soddisfare le condizioni per la quale la loro category sia uguale alla categoria che stiamo passando all funzione
        if (categoria != 'All') {
            let filtered = data.filter((annuncio) => annuncio.category == categoria);
            showCards(filtered);
        } else {
            showCards(data);
        }


    }


    let radioButtons = document.querySelectorAll('.form-check-input');

    radioButtons.forEach((button) => {
        button.addEventListener('click', () => {
            filterByCategory(button.id);

        });
    });

    let priceInput = document.querySelector('#priceInput');
    let priceValue = document.querySelector('#priceValue');

    function setPriceInput() {
        // Dopo aver catturato input voglio settare come proprietà max dello stesso valore più alto tra i price di ogni prodotto. Per farlo avrò quindi bisogno di un array che contengono solo i prezzi, e quel punto lo ordino in maniera crescente/decresente e prendersi l'elemento con il valore più alto.
        let prices = data.map((annuncio) => +annuncio.price);
        prices.sort((a, b) => a - b);
        let maxPrice = Math.ceil(prices.pop());
        priceInput.max = maxPrice;
        priceInput.value = maxPrice;
        priceValue.innerHTML = maxPrice;


    }

    setPriceInput();

    function filterByPrice() {
        let filtered = data.filter((annuncio) => +annuncio.price <= priceInput.value);
        showCards(filtered);

    }

    priceInput.addEventListener('input', () => {
        priceValue.innerHTML = priceInput.value;
        filterByPrice();
    });

    let wordInput = document.querySelector('#wordInput');
    function filterByWord(parola) {
        let filterd = data.filter((annuncio) => annuncio.name.toLowerCase().includes(parola.toLowerCase()));
        showCards(filterd);

    }

    wordInput.addEventListener('input', () => {
        filterByWord(wordInput.value);
    });








});



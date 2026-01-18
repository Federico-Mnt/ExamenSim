const intrebari = [
    {
        intrebare: "În ce condiții rezultă un solid amorf?",
        variante: ["Răcire lentă", "Răcire rapidă a lichidului", "Încălzire lentă"],
        corect: 1
    },
    {
        intrebare: "Temperatura de solidificare este față de temperatura de echilibru solid-lichid:",
        variante: ["Mai mare", "Mai mică", "Egală"],
        corect: 0
    },
    {
        intrebare: "Ce orientare au cristalele columnare la solidificarea lingoului în matriță?",
        variante: ["Perpendicular pe suprafața matriței", "Paralel cu suprafața matriței", "Aleatorie"],
        corect: 0
    }
];

// Preluăm containerul din HTML
const container = document.getElementById("chestionar");

// Vom afișa prima întrebare
let index = 0;

function afiseazaIntrebare() {
    const intrebare = intrebari[index];
    
    let html = `<h2>${intrebare.intrebare}</h2>`;
    
    intrebare.variante.forEach((v, i) => {
        html += `<div>
                    <input type="radio" name="raspuns" id="var${i}" value="${i}">
                    <label for="var${i}">${v}</label>
                 </div>`;
    });
    
    html += `<button onclick="verifica()">Verifică</button>`;
    
    container.innerHTML = html;
}

// Funcție de verificare
function verifica() {
    const radios = document.getElementsByName("raspuns");
    let raspunsSelectat = -1;
    
    radios.forEach(r => {
        if (r.checked) raspunsSelectat = parseInt(r.value);
    });
    
    if (raspunsSelectat === -1) {
        alert("Selectează un răspuns!");
        return;
    }
    
    if (raspunsSelectat === intrebari[index].corect) {
        alert("Răspuns corect!");
    } else {
        alert("Răspuns greșit!");
    }
    
    // trecem la următoarea întrebare
    index++;
    if (index < intrebari.length) {
        afiseazaIntrebare();
    } else {
        container.innerHTML = "<h2>Ai terminat chestionarul!</h2>";
    }
}

// afișăm prima întrebare la încărcarea paginii
afiseazaIntrebare();
const submitBtn = document.getElementById('submitBtn');
const resultDiv = document.getElementById('result');
const messageDiv = document.getElementById('message');

submitBtn.addEventListener('click', function () {
    let eredmeny = 0;
    const osszesKerdesDb = 15;

    // Végigmegyünk az összes kérdésen (q1...q15)
    for (let i = 1; i <= osszesKerdesDb; i++) {
        // 1. Összerakjuk a név alapján azt a szelektort, amit keresünk
        let kerdesNeve = "q" + i; // pl.: "q3"

        // 2. Elkészítjük a teljes CSS-választót
        let szelektor = `input[name="${kerdesNeve}"]:checked`;
        // pl.:  input[name="q3"]:checked

        // 3. Megkeressük a DOM-ban azt az elemet, ami ehhez illik
        let valasz = document.querySelector(szelektor);

        // Ha van bejelölt válasz, megnézzük, helyes-e
        if (valasz && valasz.value === 'correct') {
            eredmeny++;
        }
    }

    // Kiírjuk az eredményt
    resultDiv.textContent = `Eredményed: ${eredmeny} / ${osszesKerdesDb} pont`;

    // Egyszerű üzenet az elért pontszám alapján
    if (eredmeny <= 7) {
        messageDiv.textContent = 'Most nem sikerült túl jól, de ne add fel! Nézd át újra a fogalmakat, menni fog ez!';
    } 
    else if (eredmeny <= 12) {
        messageDiv.textContent = 'Ügyes voltál! Már egész jól mennek a fogalmak, egy kis gyakorlással még jobb leszel.';
    } 
    else {
        messageDiv.textContent = 'Gratulálunk! Nagyon jól sikerült a kvíz, szuperül érted az anyagot!';
    }
});
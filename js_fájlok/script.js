//mobil nézet navigációs sávja -------------------------------------------------------------------------------------kezd
// 1. A szükséges elemek lekérése
const navToggleButton = document.querySelector(".nav-toggle");
const navMenu = document.querySelector(".nav-menu");

// 2. A függvény, ami elvégzi a lenyitást / összecsukást
function kezeldNavToggle() {
    // Toggle = ha nincs rajta az "open", hozzáadjuk HTML class-hoz; ha rajta van, levesszük HTML class-ról
    //A CSS az open class alapján dönti el, hogy a menü látszik-e.
    navMenu.classList.toggle("open");
}

// 3. Eseménykezelő hozzáadása
if (navToggleButton) {
    navToggleButton.addEventListener("click", kezeldNavToggle);
}
//mobil nézet navigációs sávja -------------------------------------------------------------------------------------vége

//TANULÓKÁRTYÁK------------------------------------------------------------------------------------------------------ KEZD
// 1. Kiválasztunk MINDEN kártyát (class="card")
const cards = document.querySelectorAll('.card');

// 2. Végigmegyünk a kártyákon, és az éppen aktuális card-hoz kattintás eseményt adunk
cards.forEach(function(card) {
    card.addEventListener('click', function () {
        // Ha rákattintunk a kártyára, kapcsolgatjuk rajta a "show-answer" osztályt
        card.classList.toggle('show-answer');
    });
});
//TANULÓKÁRTYÁK------------------------------------------------------------------------------------------------------ VÉGE

//ŰRLAP------------------------------------------------------------------------------------------------------ KEZD
const form = document.getElementById("kapcsolatForm");
console.log("FORM:", form);

// Elemek referenciái
const nameInput = document.getElementById("name");
const emailInput = document.getElementById("email");
const phoneInput = document.getElementById("phone");
const ageInput = document.getElementById("age");
const topicSelect = document.getElementById("topic");
const preferredDateInput = document.getElementById("preferredDate");
const contactRadios = document.querySelectorAll('input[name="contactMethod"]');
const termsInput = document.getElementById("terms");
const messageInput = document.getElementById("message");

// Hibaüzenet tárolók (mezőnként külön)
const errorName = document.getElementById("error-name");
const errorEmail = document.getElementById("error-email");
const errorPhone = document.getElementById("error-phone");
const errorAge = document.getElementById("error-age");
const errorTopic = document.getElementById("error-topic");
const errorContact = document.getElementById("error-contact");
const errorTerms = document.getElementById("error-terms");
const errorMessage = document.getElementById("error-message");

form.addEventListener("submit", function (event) {
    let isValid = true;

    // 1. Töröljük az előző hibaüzeneteket és stílusokat
    const errors = document.querySelectorAll('.error-msg');
    errors.forEach(el => el.textContent = '');
    const inputs = document.querySelectorAll('input, select');
    inputs.forEach(el => el.classList.remove('input-error'));

    // --- 2. VALIDÁCIÓK ---
    // Név – nem lehet üres, min. 3 karakter
    if (nameInput.value.trim().length < 3) {
        errorName.textContent = "A név megadása kötelező, legalább 3 karakterrel.";
        nameInput.classList.add("input-error");
        isValid = false;
    }

    // E-mail – kötelező + formátum
    if (emailInput.value.trim() === "") {
        errorEmail.textContent = "Az e-mail cím megadása kötelező.";
        emailInput.classList.add("input-error");
        isValid = false;
    } else if (!emailInput.checkValidity()) { //ez egy HTML5 built-in validáció
        errorEmail.textContent = "Az e-mail cím formátuma nem megfelelő.";
        emailInput.classList.add("input-error");
        isValid = false;
    }

    // Telefonszám - 9-15 karakteres lehet
    const phone = phoneInput.value.trim();

    if (phone.length < 9 || phone.length > 15) {
        errorPhone.textContent = "Érvénytelen telefonszám (9-15 karakter szükséges).";
        phoneInput.classList.add("input-error");
        isValid = false;
    }

    // Életkor – kötelező, legalább 14
    const ageNumber = Number(ageInput.value);
    if (ageInput.value === "" || Number.isNaN(ageNumber) || ageNumber < 14) {
        errorAge.textContent = "Kérjük, add meg az életkorod (min. 14 év).";
        ageInput.classList.add("input-error");
        isValid = false;
    }

    // Téma (select) – nem maradhat üres
    if (topicSelect.value === "") {
        errorTopic.textContent = "Válaszd ki a kérdésed témáját.";
        topicSelect.classList.add("input-error");
        isValid = false;
    }

    // Kapcsolatfelvételi mód (radio) – legalább egy jelölve
    let contactSelected = false;
    contactRadios.forEach((radio) => {
        if (radio.checked) {
            contactSelected = true;
        }
    });
    if (!contactSelected) {
        errorContact.textContent = "Válaszd ki, hogyan vegyük fel veled a kapcsolatot.";
        isValid = false;
    }

    // Adatkezelési feltételek (checkbox)
    if (!termsInput.checked) {
        errorTerms.textContent = "El kell fogadnod az adatkezelési tájékoztatót.";
        termsInput.classList.add("input-error");
        isValid = false;
    }

    // Üzenet / kérdés – min. 10 karakter
    if (messageInput.value.trim().length < 10) {
        errorMessage.textContent = "Kérjük, írd le részletesebben a kérdésed (legalább 10 karakter).";
        messageInput.classList.add("input-error");
        isValid = false;
    }

    // --- DÖNTÉS ---
        
        if (!isValid) {
            event.preventDefault(); // Megállítjuk a küldést, ha hiba van
            console.log("Hiba az űrlapon!");
        } else {
            // Ha minden OK, engedjük tovább a httpbin-re
            console.log("Minden adat rendben, küldés...");
        }
});
//ŰRLAP------------------------------------------------------------------------------------------------------ VÉGE




let jatekosNev = "";

// Jatékos adatainak ellenorzése
function nevMentes() {

    let nev = document.getElementById("jatekosNev").value;
    let email = document.getElementById("email").value;

    // Nev ellenorzése
    let nevMinta = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{4,20}$/;

    if (!nevMinta.test(nev)) {
        alert("A név csak betűket tartalmazhat és 4-20 karakter legyen!");
        return;
    }

    // email ellenőrzése
    let emailMinta = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!emailMinta.test(email)) {
        alert("Hibás e-mail cím!");
        return;
    }

    jatekosNev = nev;

    document.getElementById("jatekosNevKiir").textContent =
        jatekosNev + " pontja";

    document.getElementById("nevBekeres").style.display = "none";
    document.getElementById("jatek").style.display = "block";
}


// Játék futtatása
function jatekFuttat(elem) {

    let jatekosPont = Number(document.getElementById("tePontod").textContent);
    let gepPont = Number(document.getElementById("gepPontja").textContent);

    // Ha valaki elérte a 10 pontot, vege a jatéknak
    if (jatekosPont == 10 || gepPont == 10) {
        return;
    }

    // Előző cucok törlése
    document.querySelectorAll(".jatekos-valasztas").forEach(kep => {
        kep.classList.remove("kivalasztott");
    });

    // Kiválasztott kep piros kerete
    const kepek = document.querySelectorAll(".jatekos-valasztas");

    kepek.forEach(kep => {
        if (kep.getAttribute("onclick").includes(elem)) {
            kep.classList.add("kivalasztott");
        }
    });

    // Gép választása
    let valasztasok = ["ko", "papir", "ollo"];
    let gepValasztas = valasztasok[Math.floor(Math.random() * 3)];

    // Gép képének megváltoztatása
    document.getElementById("gepValasztasKep").src =
        "/fotok/" + gepValasztas + ".png";

    let eredmeny = "";

    // Eredmény kiszamítáasa
    if (elem == gepValasztas) {
        eredmeny = "Döntetlen!";
    }
    else if (
        (elem == "ko" && gepValasztas == "ollo") ||
        (elem == "papir" && gepValasztas == "ko") ||
        (elem == "ollo" && gepValasztas == "papir")
    ) {
        eredmeny = "Nyertél!";
    }
    else {
        eredmeny = "Vesztettél!";
    }

    document.getElementById("eredmeny").textContent = eredmeny;

    // Pontok növelése
    if (eredmeny == "Nyertél!") {
        jatekosPont++;
        document.getElementById("tePontod").textContent = jatekosPont;
    }
    else if (eredmeny == "Vesztettél!") {
        gepPont++;
        document.getElementById("gepPontja").textContent = gepPont;
    }

    // Megnezük ki nyert
    if (jatekosPont == 10) {
        document.getElementById("vegsoEredmeny").textContent =
            "Gratulálok " + jatekosNev + "! Megnyerted a játékot!";
    }
    else if (gepPont == 10) {
        document.getElementById("vegsoEredmeny").textContent =
            "A gép nyert!";
    }
}


// ujrakezdes
function ujrakezdes() {

    document.getElementById("tePontod").textContent = 0;
    document.getElementById("gepPontja").textContent = 0;

    document.getElementById("eredmeny").textContent = "";
    document.getElementById("vegsoEredmeny").textContent = "";

    document.getElementById("gepValasztasKep").src =
        "/fotok/ko.png";

    // Kijeloolések törlése
    document.querySelectorAll(".jatekos-valasztas").forEach(kep => {
        kep.classList.remove("kivalasztott");
    });
}

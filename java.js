



function nevMentes() {
    let nev = document.getElementById("jatekosNev").value;
    let email = document.getElementById("email").value;

    document.getElementById("hibaUzenet").textContent = "";

    let nevMinta = /^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]{4,20}$/;
    let emailMinta = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!nevMinta.test(nev)) {
        document.getElementById("hibaUzenet").textContent =
            "A név csak betűket tartalmazhat és 4-20 karakter legyen!";
    }
    else if (!emailMinta.test(email)) {
        document.getElementById("hibaUzenet").textContent =
            "Hibás e-mail cím!";
    }
    else {
        jatekosNev = nev;

        document.getElementById("jatekosNevKiir").textContent =
            jatekosNev + " pontja";

        document.getElementById("nevBekeres").style.display = "none";
        document.getElementById("jatek").style.display = "block";
    }
}

// Jatek futtatasa
function jatekFuttat(elem) {

    let jatekosPont = Number(document.getElementById("tePontod").textContent);
    let gepPont = Number(document.getElementById("gepPontja").textContent);

    // 10 pontnal vége a játéknak
    if (jatekosPont == 10 || gepPont == 10) {
        return;
    }

    // Előző cucok törlése
    document.querySelectorAll(".jatekos-valasztas").forEach(kep => {
        kep.classList.remove("kivalasztott");
    });

    // piros kerete
    const kepek = document.querySelectorAll(".jatekos-valasztas");

    kepek.forEach(kep => {
        if (kep.getAttribute("onclick").includes(elem)) {
            kep.classList.add("kivalasztott");
        }
    });

    // Gép valaszt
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


// Felhasznalok tombje
let felhasznalok = [
    {
        nev: "superadmin",
        email: "superadmin@admin.hu",
        nyeresSzam: 0,
        veresegSzam: 0
    }
];  

let jatekosNev = "";
let bejelentkezettFelhasznalo = 0;


// Regisztracio
function regisztracio() {
 
    try {
 
        let nev = document.getElementById("jatekosNev").value;
        let email = document.getElementById("email").value;
 
        document.getElementById("hibaUzenet").textContent = "";
        document.getElementById("hibaUzenet").style.color = "red";
 
        // Nev ellenorzese
        if (nev.length < 4 || nev.length > 20) {
            throw "A nev 4-20 karakter legyen!";
        }
 
        if (!/^[a-zA-ZáéíóöőúüűÁÉÍÓÖŐÚÜŰ]+$/.test(nev)) {
            throw "A nev csak betuket tartalmazhat!";
        }
 
        // Email ellenorzese
        if (!email.includes("@") || !email.includes(".")) {
            throw "Hibas email cim!";
        }
 
        let foglalt = false;
 
        // Megnezzuk, hogy foglalt-e a nev vagy az email
        for (let i = 0; i < felhasznalok.length; i++) {
 
            if (felhasznalok[i].nev == nev ||
                felhasznalok[i].email == email) {
 
                foglalt = true;
 
            }
        }
 
        if (foglalt == true) {
            throw "Ez a nev vagy email mar foglalt!";
        }
 
        // Uj felhasznalo hozzaadasa
        felhasznalok.push({
            nev: nev,
            email: email,
            nyeresSzam: 0,
            veresegSzam:0,
           
        });
 
        document.getElementById("hibaUzenet").style.color = "green";
 
        document.getElementById("hibaUzenet").textContent =
            "Sikeres regisztracio! Most mar bejelentkezhetsz.";
 
    }
    catch (hiba) {
 
        document.getElementById("hibaUzenet").style.color = "red";
 
        document.getElementById("hibaUzenet").textContent = hiba;
 
    }
}
 

// Bejelentkezes
function bejelentkezes() {

    try {

        let nev = document.getElementById("jatekosNev").value;
        let email = document.getElementById("email").value;

        document.getElementById("hibaUzenet").textContent = "";
        document.getElementById("hibaUzenet").style.color = "red";

        if (nev == "" || email == "") {
            throw "Minden mezot ki kell tolteni!";
        }

        let talalt = false;

        // Felhasznalo keresese
        for (let i = 0; i < felhasznalok.length; i++) {

            if (felhasznalok[i].nev == nev &&
                felhasznalok[i].email == email) {

                talalt = true;
                bejelentkezettFelhasznalo = i;

            }
        }

        if (talalt == false) {
            throw "Nincs ilyen felhasznalo! Eloszor regisztralj!";
        }

        jatekosNev = nev;

        document.getElementById("jatekosNevKiir").textContent =
            jatekosNev + " pontja";

        // Gyozelmek kiirasa
        document.getElementById("gyozelmek").textContent =
            "Gyozelmek szama: " +
            felhasznalok[bejelentkezettFelhasznalo].nyeresSzam;

        // Veresegek kiirasa
        document.getElementById("veresegek").textContent =
            "Veresegek szama: " +
            felhasznalok[bejelentkezettFelhasznalo].nyeresSzam

        document.getElementById("nevBekeres").style.display = "none";
        document.getElementById("jatek").style.display = "block";

    }
    catch (hiba) {

        document.getElementById("hibaUzenet").style.color = "red";

        document.getElementById("hibaUzenet").textContent = hiba;

    }
}


// Jatek futtatasa
function jatekFuttat(elem) {

    try {

        let jatekosPont = Number(document.getElementById("tePontod").textContent);
        let gepPont = Number(document.getElementById("gepPontja").textContent);

        // Ha valaki elerte a 10 pontot, vege a jateknak
        if (jatekosPont == 10 || gepPont == 10) {
            throw "A jatek mar veget ert! Kezdj uj jatekot!";
        }

        // Korabbi kijelolesek torlese
        let kepek = document.getElementsByClassName("jatekos-valasztas");

        for (let i = 0; i < kepek.length; i++) {
            kepek[i].classList.remove("kivalasztott");
        }

        // Jatekos valasztasanak kijelolese
        if (elem == "ko") {
            kepek[0].classList.add("kivalasztott");
        }
        else if (elem == "papir") {
            kepek[1].classList.add("kivalasztott");
        }
        else if (elem == "ollo") {
            kepek[2].classList.add("kivalasztott");
        }
        else {
            throw "Ervenytelen valasztas!";
        }

        // Gep veletlenszeru valasztasa
        let szam = Math.floor(Math.random() * 3);

        let gepValasztas = "";

        if (szam == 0) {
            gepValasztas = "ko";
        }
        else if (szam == 1) {
            gepValasztas = "papir";
        }
        else {
            gepValasztas = "ollo";
        }

        document.getElementById("gepValasztasKep").src =
            "/fotok/" + gepValasztas + ".png";

        let eredmeny = "";

        // Gyoztes meghatarozasa
        if (elem == gepValasztas) {

            eredmeny = "Dontetlen!";

        }
        else if (elem == "ko" && gepValasztas == "ollo") {

            eredmeny = "Nyertel!";

        }
        else if (elem == "papir" && gepValasztas == "ko") {

            eredmeny = "Nyertel!";

        }
        else if (elem == "ollo" && gepValasztas == "papir") {

            eredmeny = "Nyertel!";

        }
        else {

            eredmeny = "Vesztettel!";

        }

        document.getElementById("eredmeny").textContent = eredmeny;

        // Pontok novelese
        if (eredmeny == "Nyertel!") {

            jatekosPont++;

            document.getElementById("tePontod").textContent = jatekosPont;

        }
        else if (eredmeny == "Vesztettel!") {

            gepPont++;

            document.getElementById("gepPontja").textContent = gepPont;

        }

        // Jatek vege
        if (jatekosPont == 10) {

            document.getElementById("vegsoEredmeny").textContent =
                "Gratulalok " + jatekosNev + "! Megnyerted a jatekot!";

            // Gyozelmek szamanak novelese
            felhasznalok[bejelentkezettFelhasznalo].nyeresSzam++;

            document.getElementById("gyozelmek").textContent =
                "Gyozelmek szama: " +
                felhasznalok[bejelentkezettFelhasznalo].nyeresSzam;

        }
        else if (gepPont == 10) {

            document.getElementById("vegsoEredmeny").textContent =
                "A gep nyert!";

            // Veresegek szamanak novelese
            felhasznalok[bejelentkezettFelhasznalo].veresegSzam++;

            document.getElementById("veresegek").textContent =
                "Veresegek szama: " +
                felhasznalok[bejelentkezettFelhasznalo].veresegSzam;

        }

    }
    catch (hiba) {

        document.getElementById("eredmeny").textContent = hiba;

    }
}


// Ujrakezdes
function ujrakezdes() {

    try {

        document.getElementById("tePontod").textContent = 0;
        document.getElementById("gepPontja").textContent = 0;

        document.getElementById("eredmeny").textContent = "";
        document.getElementById("vegsoEredmeny").textContent = "";

        document.getElementById("gepValasztasKep").src =
            "/fotok/ko.png";

        // Kijelolesek torlese
        let kepek = document.getElementsByClassName("jatekos-valasztas");

        for (let i = 0; i < kepek.length; i++) {
            kepek[i].classList.remove("kivalasztott");
        }

    }
    catch (hiba) {

        document.getElementById("eredmeny").textContent =
            "Hiba tortent az ujrakezdes kozben!";

    }
}

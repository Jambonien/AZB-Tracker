const anzahlAZBAnzeige = document.getElementById("anzahlAZB");
const gesamtDauerAnzeige = document.getElementById("gesamtDauer");
const durchschnittDauerAnzeige = document.getElementById("durchschnittDauer");

const letzterAZBAnzeige = document.getElementById("letzterAZB");

const statusAnzeige = document.getElementById("status");
const timerAnzeige = document.getElementById("timer");

const startButton = document.getElementById("startButton");
const stopButton = document.getElementById("stopButton");
const historyAnzeige = document.getElementById("history");

let startZeit = null;
let timerIntervall = null;
let historie = [];

let gespeicherteHistorie = localStorage.getItem("AZBHistorie");

if (gespeicherteHistorie !== null) {
    historie = JSON.parse(gespeicherteHistorie);
}

function historieAnzeigen() {

    historyAnzeige.innerHTML = "";

    if (historie.length === 0) {
        historyAnzeige.textContent = "Noch keine Einträge vorhanden.";
        return;
    }

    historie.forEach(function(eintrag) {

        let absatz = document.createElement("p");

        let datum = new Date(eintrag.startZeit).toLocaleDateString();
        let beginn = new Date(eintrag.startZeit).toLocaleTimeString();
        let ende = new Date(eintrag.endZeit).toLocaleTimeString();

        absatz.innerHTML =
            "<strong>Datum:</strong> " + datum + "<br>" +
            "<strong>Beginn:</strong> " + beginn + "<br>" +
            "<strong>Ende:</strong> " + ende + "<br>" +
            "<strong>Dauer:</strong> " + zeitFormatieren(eintrag.dauer);

        historyAnzeige.appendChild(absatz);

    });
}


function AZBstarten() {

    startZeit = Date.now();

    localStorage.setItem("aktiverAZB", startZeit);

    statusAnzeige.textContent = "Du begehst aktuell AZB"

    startButton.disabled = true;
    stopButton.disabled = false;

    timerIntervall = setInterval(timerAktualisieren, 1000);
}

function timerAktualisieren() {

    let vergangeneZeit = Date.now() - startZeit;

    let sekunden = Math.floor(vergangeneZeit / 1000) % 60;
    let minuten = Math.floor(vergangeneZeit / 60000) % 60;
    let stunden = Math.floor(vergangeneZeit / 3600000);

    timerAnzeige.textContent =
        String(stunden).padStart (2, "0") + ":" +
        String(minuten).padStart (2, "0") + ":" +
        String(sekunden).padStart (2, "0");
}

function zeitFormatieren(zeit) {

    let sekunden = Math.floor(zeit / 1000) % 60;
    let minuten = Math.floor(zeit / 60000) % 60;
    let stunden = Math.floor(zeit / 3600000);

    return String(stunden).padStart (2, "0") + ":" +
           String(minuten).padStart (2, "0") + ":" +
           String(sekunden).padStart (2, "0");
           
           
}


function statistikAktualisieren() {

    anzahlAZBAnzeige.textContent = historie.length;

    let gesamtDauer = 0;

    historie.forEach(function(eintrag) {

        gesamtDauer = gesamtDauer + eintrag.dauer;

    });

    gesamtDauerAnzeige.textContent = zeitFormatieren(gesamtDauer);

    let durchschnitt = 0;

    if (historie.length > 0) {
        durchschnitt = gesamtDauer / historie.length;
    }

    durchschnittDauerAnzeige.textContent = zeitFormatieren(durchschnitt);

}

function letzterAZBAktualisieren() {

    if (historie.length === 0) {
        letzterAZBAnzeige.textContent = "Noch kein AZB";
        return;
    }

    let letzterEintrag = historie[historie.length - 1];

    let vergangeneZeit = Date.now() - letzterEintrag.endZeit;

    let sekunden = Math.floor(vergangeneZeit / 1000) % 60;
    let minuten = Math.floor(vergangeneZeit / 60000) % 60;
    let stunden = Math.floor(vergangeneZeit / 3600000);

    let formatierteZeit =
        String(stunden).padStart(2, "0") + ":" +
        String(minuten).padStart(2, "0") + ":" +
        String(sekunden).padStart(2, "0");

    letzterAZBAnzeige.textContent = formatierteZeit;

}

function AZBbeenden() {

    clearInterval(timerIntervall);  
    localStorage.removeItem("aktiverAZB");

    let endZeit = Date.now();

    let dauer = endZeit - startZeit;

    historie.push ({
        startZeit: startZeit,
        endZeit: endZeit,
        dauer: dauer
    });

    localStorage.setItem("AZBHistorie", JSON.stringify(historie));
    
    statistikAktualisieren();
    letzterAZBAktualisieren();
    historieAnzeigen();

    statusAnzeige.textContent = "Aktuell wird kein AZB begangen.";

    startButton.disabled = false;
    stopButton.disabled = true;
}

startButton.addEventListener("click", AZBstarten);
stopButton.addEventListener("click", AZBbeenden);

historieAnzeigen();

setInterval(letzterAZBAktualisieren, 1000);

let gespeicherterStart = localStorage.getItem("aktiverAZB");
console.log(historie);

if (gespeicherterStart !== null) {

    startZeit = Number(gespeicherterStart);

    statusAnzeige.textContent = "Du begehst aktuell einen AZB.";

    startButton.disabled = true;
    stopButton.disabled = false;

    timerAktualisieren();

    timerIntervall = setInterval(timerAktualisieren, 1000);

}

statistikAktualisieren();

letzterAZBAktualisieren();
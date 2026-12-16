
document.querySelectorAll(".status-item").forEach(item => {
    item.addEventListener("click", function(event) {
        event.preventDefault();

        const target = document.querySelector(this.getAttribute("href"));
        if (!target) return;

        const videos = document.querySelectorAll(".video-slide");
        
        document.documentElement.classList.add("direkt-sprung");

        videos.forEach(slide => {
            slide.classList.toggle("sprung-ziel", slide === target);
        });

        window.scrollTo({
            top: target.offsetTop,
            behavior: "instant"
        });

        requestAnimationFrame(() => {
            requestAnimationFrame(() => {
                document.documentElement.classList.remove("direkt-sprung");

                videos.forEach(slide => {
                    slide.classList.remove("sprung-ziel");
                });
            });
        });
    });
});




(function () {
    // Reihenfolge wie auf der Home-Seite
    const kuenstler = [
        "AiméeLavignac.html",
        "AlessioBorando.html",
        "AlessioRatazzi.html",
        "AmadeusWaltenspühl.html",
        "AnastasiaTemirkhan.html",
        "AnnikTroxler.html",
        "AnthonyVelen.html",
        "AtelierPol.html",
        "BalmerHählen.html",
        "BenoitBrun.html",
        "BergerAndCo.html",
        "Bergerberg.html",
        "BüroFax.html",
        "burodestruct.html",
        "Cécole+Roger.html",
        "ClaudiaBasel.html",
        "CristineJungo.html",
        "DafiKühne.html",
        "DanielPeter.html",
        "DataOrbit.html",
        "Emphase.html",
        "Erichbrechbuehl.html",
        "ertdfgcvb.html",
        "Johnson:Kingston.html",
        "JoshSchaub.html",
        "Juuni.html",
        "KasparAllenbach.html",
        "KennyBrandenberger.html",
        "LeaHardy.html",
        "LeanderEisenmann.html",
        "LucianoBaragliola.html",
        "LudovigBalland.html",
        "MarkusKraft.html",
        "MartinWoodtli.html",
        "MaximilienPellegrini.html",
        "MichaelSperanza.html",
        "PasqualeHerren.html",
        "PräsensBüro.html",
        "Raffinerie.html",
        "RaphaelaHäfliger.html",
        "RobinEberwein.html",
        "SalzmannGertsch.html",
        "SamSteiner.html",
        "Skaladesign.html",
        "SteinerGrafik.html",
        "StudioBollo.html",
        "StudioEnen.html",
        "StudioKollygujer.html",
        "StudioLaurenzBrunner.html",
        "StudioNicolasSchaltegger.html",
        "StudioSilvanLanz.html",
        "Studio11x1.html",
        "StudioFeixen.html",
        "Supero.html",
        "Tristesse.html",
        "UnstatedInternational.html",
        "ValentinBonzon.html",
        "Weplaydesign.html"
    ];

    // Dateinamen vergleichen: ohne %-Kodierung, ohne Gross-/Kleinschreibung,
    // und é/ü/ä einheitlich normalisiert (macOS speichert sie anders als Windows)
    const norm = s => decodeURIComponent(s).normalize("NFC").toLowerCase();

    const aktuell = norm(location.pathname.split("/").pop());
    const i = kuenstler.findIndex(f => norm(f) === aktuell);
    if (i === -1) return;   // Seite nicht in der Liste: nichts tun

    const n = kuenstler.length;
    const zurueck = kuenstler[(i - 1 + n) % n];   // vom ersten springt es zum letzten
    const weiter  = kuenstler[(i + 1) % n];       // vom letzten springt es zum ersten

    const nav = document.createElement("nav");
    nav.className = "kuenstler-nav";
    nav.setAttribute("aria-label", "Künstler wechseln");
    nav.innerHTML =
        `<a href="./${zurueck}" aria-label="Vorheriger Künstler">←</a>` +
        `<a href="./${weiter}" aria-label="Nächster Künstler">→</a>`;
    document.body.appendChild(nav);
})();

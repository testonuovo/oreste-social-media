document.addEventListener("DOMContentLoaded", function () {

    const sections = document.querySelectorAll("main > section");
    const navigationLinks = document.querySelectorAll(".menu a");
    const internalLinks = document.querySelectorAll('a[href^="#"]');

    // MOSTRA UNA SOLA SEZIONE
    function mostraSezione(id) {

        const targetSection = document.getElementById(id);

        if (!targetSection || !targetSection.matches("main > section")) {
            return;
        }

        // Nasconde tutte le sezioni
        sections.forEach(section => {
            section.classList.remove("active");
        });

        // Mostra la sezione selezionata
        targetSection.classList.add("active");

        // Aggiorna il menu
        navigationLinks.forEach(link => {
            link.classList.remove("active-link");

            if (link.getAttribute("href") === "#" + id) {
                link.classList.add("active-link");
            }
        });

        // Torna all'inizio della pagina
        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    }


    // GESTIONE DEI COLLEGAMENTI INTERNI
    internalLinks.forEach(link => {

        link.addEventListener("click", function (event) {

            const destinazione = this.getAttribute("href").substring(1);
            const sezione = document.getElementById(destinazione);

            if (sezione && sezione.matches("main > section")) {

                event.preventDefault();

                mostraSezione(destinazione);

            }

        });

    });


    // APERTURA DELLA SEZIONE INIZIALE
    const hashIniziale = window.location.hash.substring(1);

    if (hashIniziale && document.getElementById(hashIniziale)?.matches("main > section")) {
        mostraSezione(hashIniziale);
    } else {
        mostraSezione("home");
    }

});
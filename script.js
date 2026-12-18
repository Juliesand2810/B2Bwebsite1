if ("scrollRestoration" in history) { // Tjekker om browseren kan styre, hvor siden husker sin scrollposition.
    history.scrollRestoration = "manual"; // Slår browserens automatiske hop tilbage til tidligere scrollposition fra.
} // Slut på indstillingen af browserens scrollposition.

window.addEventListener("pageshow", () => { // Kører når siden åbnes, genindlæses eller vises efter Tilbage.
    const page = document.documentElement; // Finder hele siden, som browseren ruller.
    const oldScrollBehavior = page.style.scrollBehavior; // Gemmer sidens normale scroll-indstilling.
    page.style.scrollBehavior = "auto"; // Slår glidende rulning fra et øjeblik.
    window.scrollTo(0, 0); // Flytter siden helt op til begyndelsen.
    page.style.scrollBehavior = oldScrollBehavior; // Gendanner sidens normale glidende rulning.
}); // Slut på nulstillingen, der køres når siden vises.

function setupCarousel(carousel, track, previousButton, nextButton, startAtBeginning = false) { // Genbrugsfunktion, der får en række kort til at kunne rulles.
    const firstCard = track?.firstElementChild; // Finder det første kort; ? stopper sikkert hvis rækken mangler.
    if (!carousel || !track || !firstCard || !previousButton || !nextButton) return; // Stopper hvis noget nødvendigt ikke findes på siden.

    const updateButtons = () => { // Tjekker om frem- og tilbageknapperne skal være slået fra.
        previousButton.disabled = carousel.scrollLeft <= 1; // Slår tilbageknappen fra, når rækken allerede er helt til venstre.
        nextButton.disabled = carousel.scrollLeft + carousel.clientWidth >= carousel.scrollWidth - 1; // Slår fremknappen fra, når rækken er nået helt til højre.
    }; // Slut på funktionen, der opdaterer knappernes tilstand.

    const slide = (direction) => { // Flytter rækken én kortbredde i den valgte retning.
        const gap = parseFloat(getComputedStyle(track).columnGap); // Finder afstanden mellem kortene og laver den om til et tal.
        carousel.scrollBy({ // Beder browseren om at rulle karusellen.
            left: direction * (firstCard.getBoundingClientRect().width + gap), // Beregner hvor langt rækken skal flyttes.
            behavior: "smooth", // Gør bevægelsen glidende i stedet for pludselig.
        }); // Slut på beskeden om at rulle karusellen.
    }; // Slut på funktionen, der flytter kortene.

    previousButton.addEventListener("click", () => slide(-1)); // Når man klikker tilbage, flyttes rækken én plads mod venstre.
    nextButton.addEventListener("click", () => slide(1)); // Når man klikker frem, flyttes rækken én plads mod højre.
    carousel.addEventListener("scroll", updateButtons, { passive: true }); // Opdaterer knapperne, når brugeren ruller rækken.
    window.addEventListener("resize", updateButtons); // Opdaterer knapperne igen, hvis vinduets størrelse ændres.

    if (startAtBeginning) { // Gør dette, hvis karusellen altid skal starte helt fra venstre.
        const resetPosition = () => { // Laver en lille funktion, der nulstiller karusellen.
            carousel.scrollLeft = 0; // Flytter karusellen helt til venstre.
            updateButtons(); // Tjekker knappernes tilstand efter flytningen.
        }; // Slut på funktionen, der nulstiller karusellen.

        resetPosition(); // Nulstiller karusellen med det samme.
        window.addEventListener("pageshow", resetPosition); // Nulstiller den også, når siden vises igen.
    } else { // Gør dette for karuseller, der ikke skal tvinges tilbage til starten.
        updateButtons(); // Tjekker knapperne første gang siden vises.
    } // Slut på valget mellem at nulstille og blot opdatere knapperne.
} // Slut på genbrugsfunktionen for karuseller.

setupCarousel( // Starter karusellen med kompetencekortene i sektion 1.
    document.querySelector(".kompetencekarusel"), // Finder området, som kortene ruller inde i.
    document.querySelector(".kompetencekortliste"), // Finder rækken af kompetencekort.
    document.querySelector('[data-slide="previous"]'), // Finder knappen, der viser forrige kompetence.
    document.querySelector('[data-slide="next"]') // Finder knappen, der viser næste kompetence.
); // Slut på opsætningen af kompetencekarusellen.

setupCarousel( // Starter karusellen med kundecases i sektion 3.
    document.querySelector(".kundecasekarusel"), // Finder området, som kundecasekortene ruller inde i.
    document.querySelector(".kundecasekortliste"), // Finder rækken af kundecasekort.
    document.querySelector('[data-partner-slide="previous"]'), // Finder knappen, der viser forrige kundecase.
    document.querySelector('[data-partner-slide="next"]') // Finder knappen, der viser næste kundecase.
); // Slut på opsætningen af kundecasekarusellen.

document.querySelectorAll(".procestrin").forEach((step) => { // Finder alle foldbare procestrin og går igennem dem ét ad gangen.
    step.addEventListener("toggle", () => { // Lytter efter, at et procestrin bliver åbnet eller lukket.
        const action = step.querySelector(".proceshandling"); // Finder teksten "Læs mere" inde i det aktuelle trin.
        if (action) { // Fortsætter kun, hvis teksten faktisk findes.
            action.textContent = step.open ? "Læs mindre" : "Læs mere"; // Viser "Læs mindre", når trinnet er åbent.
        } // Slut på tjekket af, om teksten findes.
    }); // Slut på lytteren, der reagerer på åbning og lukning.
}); // Slut på gennemgangen af alle procestrin.

setupCarousel( // Starter karusellen med billeder fra eventet på Sport- & Event Group-siden.
    document.querySelector(".case-event-carousel"), // Finder området, som eventbillederne ruller inde i.
    document.querySelector(".case-event-track"), // Finder rækken med eventbilleder.
    document.querySelector('[data-case-slide="previous"]'), // Finder knappen, der viser forrige billeder.
    document.querySelector('[data-case-slide="next"]'), // Finder knappen, der viser næste billeder.
    true // Beder karusellen om altid at starte fra det første billede.
); // Slut på opsætningen af eventbillede-karusellen.

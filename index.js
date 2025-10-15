// main.js
import { WeekUpdater } from './JS/update.js';

document.addEventListener("DOMContentLoaded", () => {
    const weekUpdater = new WeekUpdater("semaine-affichage");

    document.getElementById("semaine-suivante")?.addEventListener("click", () => {
        weekUpdater.nextWeek();
    });

    document.getElementById("semaine-precedente")?.addEventListener("click", () => {
        weekUpdater.previousWeek();
    });

    // Initialisation
    weekUpdater.update();
});

// weekUpdater.js
import { getStartOfWeek, formatDateFr } from './fonction.js';

export class WeekUpdater {
    constructor(displayElementId) {
        this.displayElement = document.getElementById(displayElementId);
        this.weekOffset = 0;
    }

    update() {
        const baseDate = new Date();
        baseDate.setDate(baseDate.getDate() + this.weekOffset * 7);
        const startOfWeek = getStartOfWeek(baseDate);
        const endOfWeek = new Date(startOfWeek);
        endOfWeek.setDate(startOfWeek.getDate() + 6);

        if (this.displayElement) {
            this.displayElement.textContent = `Semaine du ${formatDateFr(startOfWeek)} au ${formatDateFr(endOfWeek)}`;
        } else {
            console.warn("Élément d'affichage introuvable.");
        }
    }

    nextWeek() {
        this.weekOffset++;
        this.update();
    }

    previousWeek() {
        this.weekOffset--;
        this.update();
    }

    // resetWeek() {
        // this.weekOffset = 0;
        // this.update();
    // }
}

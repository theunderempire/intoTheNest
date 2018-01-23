import { Injectable } from '@angular/core';

@Injectable()
export class UtilitiesService {

    /**
     * Static Class with generic utilities used throughout
     */
    constructor() { }

    /**
     * Returns a random integer between min and max
     * @param min
     * @param max
     * @return {any}
     */
    static generateRandomNumber(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    }
}

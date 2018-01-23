import { Injectable } from '@angular/core';
import {Coordinate} from './Tile/Coordinate/coordinate';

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

    /**
     * Generates a random Coordinate given the max X and Y dimensions and sets the z to z
     * @param {number} xDimension
     * @param {number} yDimension
     * @param {number} z
     * @return {Coordinate}
     */
    static generateRandomCoordinate(xDimension: number, yDimension: number, z: number) {
        return new Coordinate(
            this.generateRandomNumber(0, xDimension - 1),
            this.generateRandomNumber(0, yDimension - 1),
            z
        );
    }
}

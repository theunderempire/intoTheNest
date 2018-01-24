import {Coordinate} from '../Tile/Coordinate/coordinate';
import {Door} from '../Tile/Objects/Furniture/door';
import {Tile} from '../Tile/tile';

export class Room {
    // TODO: Add name generation
    name: string;

    location: Coordinate;
    height: number;
    width: number;
    tiles: Tile[];
    walls: Tile[];
    doors: Door[];

    /**
     * A single Room
     * @param {Coordinate} location
     */
    constructor(location: Coordinate) {
        this.location = location;
        this.tiles = [];
        this.walls = [];
    }

    /**
     * @TODO: Remove this when screen is working
     * Prints the room do console
     */
    printRoom() {
        for (let y = 0; y < this.height; y++) {

            let row = '';
            for (let x = 0; x < this.width; x++) {
                row += this.tiles[y][x].getIcon() + ' ';
            }
            console.log(row);
        }
    }
}

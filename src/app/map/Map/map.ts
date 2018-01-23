import {MapFactory} from './map-factory';
import {Room} from './Room/room';
import {RoomFactory} from './Room/room-factory';
import {Coordinate} from './Tile/Coordinate/coordinate';
import {Tile} from './Tile/tile';

export class Map {
    /**
     * The width and height of each map
     */
    dimension: number;

    /**
     * The tiles for the map
     */
    tiles: Tile[];

    /**
     * The rooms in the map
     */
    rooms: Room[];

    /**
     * The depth of the current Map
     */
    zLevel: number;

    /**
     * A single Map
     * @param {number} zLevel
     */
    constructor(zLevel: number) {
        this.dimension = 40;
        this.tiles = [];
        this.rooms = [];
        this.zLevel = zLevel;

        // this.printMap();
    }

    /**
     * Prints the current map
     * @TODO: Remove this when screen is working
     */
    printMap() {
        for (let y = 0; y < this.dimension; y++) {

            let row = '';
            for (let x = 0; x < this.dimension; x++) {
                row += this.tiles[y][x].getIcon() + ' ';
            }
            console.log(row);
        }
    }
}

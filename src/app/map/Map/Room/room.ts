import {Coordinate} from '../Tile/Coordinate/coordinate';
import {Tile} from '../Tile/tile';

export class Room {
    // TODO: Add name generation
    name: string;

    location: Coordinate;
    height: number;
    width: number;
    tiles: Tile[];
    perimeter: Tile[];
    interior: Tile[];
    walls: Tile[];
    doors: Tile[];

    /**
     * A single Room
     * @param {Coordinate} location
     */
    constructor(location: Coordinate) {
        this.location = location;
        this.tiles = [];
        this.perimeter = [];
        this.interior = [];
        this.walls = [];
        this.doors = [];
    }

    /**
     * Returns true if the passed tile is part of the interior of the room
     * @param {Tile} tile
     * @return {any}
     */
    isInteriorTile(tile: Tile) {
        // console.log('INCLUDES', this.interior.includes(tile));
        // console.log('index', this.interior.indexOf(tile));
        return this.interior.includes(tile);
    }
}

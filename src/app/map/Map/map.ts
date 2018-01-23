import {Room} from './Room/room';
import {Coordinate} from './Tile/Coordinate/coordinate';

export class Map {
    /**
     * The minimum number of rooms a map can have
     */
    private minRooms: number;

    /**
     * The maximum number of rooms a map can have
     */
    private maxRooms: number;

    /**
     * The rooms in the map
     */
    rooms: Room[];

    constructor() {
        this.minRooms = 2;
        this.maxRooms = 5;

        this.createRooms();
    }

    /**
     * Generates all the rooms for the Map
     */
    createRooms() {
        const room = new Room(new Coordinate(0, 0, 0), 10, 5)
    }
}

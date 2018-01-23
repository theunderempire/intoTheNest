import {Coordinate} from '../Tile/Coordinate/coordinate';
import {Door} from '../Tile/Objects/Furniture/door';
import {Tile} from '../Tile/tile';
import {TileType} from '../Tile/tile-type.enum';
import {UtilitiesService} from '../utilities.service';

export class Room {
    // TODO: Add name generation
    name: string;
    tiles: Tile[];
    walls: Tile[];

    /**
     * A single room
     * @param {Coordinate} location - The coordinate of the top-left corner of the perimeter  of the room
     * @param {number} width - The width of the room including perimeter
     * @param {number} height - The height of the room including perimeter
     */
    constructor(
        private location: Coordinate,
        private width: number,
        private height: number
    ) {
        this.tiles = [];
        this.walls = [];
        this.buildTiles();
    }

    /**
     * Builds the room tiles
     */
    buildTiles() {
        this.generateBlankRoom();
        this.setWalls();
        this.setDoor();

        this.printRoom();
    }

    /**
     * Sets all the tiles to blank FLOOR tiles
     */
    generateBlankRoom() {
        let row;

        for (let i =  0; i < this.height; i++) {

            row = [];
            for (let j = 0; j < this.width; j++) {
                row.push(new Tile(
                    new Coordinate(
                        this.location.x + j,
                        this.location.y + i,
                        this.location.z
                    ),
                    TileType.FLOOR
                ));
            }
            this.tiles.push(row);
        }
    }

    /**
     * Sets the walls of the room
     */
    setWalls() {
        const wallMaxHeight = this.height - 2;
        const wallMaxWidth = this.width - 2;

        this.setHorizontalWall(1, wallMaxWidth, 1);
        this.setHorizontalWall(1, wallMaxWidth, wallMaxHeight);
        this.setVerticalWall(2, wallMaxHeight - 1, wallMaxWidth);
        this.setVerticalWall(2, wallMaxHeight - 1, 1);
    }

    /**
     * Creates a horizontal wall in the room tiles
     * @param xStart
     * @param xEnd
     * @param y
     */
    setHorizontalWall(xStart, xEnd, y) {
        for (let x = xStart; x <= xEnd; x++) {
            this.tiles[y][x].type = TileType.WALL;
            this.walls.push(this.tiles[y][x]);
        }
    }

    /**
     * Creates a vertical wall in the room tiles
     * @param yStart
     * @param yEnd
     * @param x
     */
    setVerticalWall(yStart, yEnd, x) {
        for (let y = yStart; y <= yEnd; y++) {
            this.tiles[y][x].type = TileType.WALL;
            this.walls.push(this.tiles[y][x]);
        }
    }

    /**
     * Puts a door in one of the non-corner wall tiles
     */
    setDoor() {
        let randomDoorTile = this.getRandomWallTile();

        while(this.isCornerTile(randomDoorTile)) {
            randomDoorTile = this.getRandomWallTile();
        }

        randomDoorTile.type = TileType.FLOOR;
        randomDoorTile.setFurniture(new Door());
    }

    /**
     * Returns true if the passed tile is in the corner of the wall
     * @param {Tile} tile
     * @return {boolean}
     */
    isCornerTile(tile: Tile) {
        const location = tile.location;
        const maxX = this.width - 2;
        const maxY = this.height - 2;

        return location.x === 1 && location.y === 1
            || location.x === 1 && location.y === maxY
            || location.x === maxX && location.y === 1
            || location.x === maxX && location.y === maxY;
    }

    /**
     * Returns a random wall Tile
     * @return {Tile}
     */
    getRandomWallTile() {
        return this.walls[UtilitiesService.generateRandomNumber(0, this.walls.length - 1)];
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

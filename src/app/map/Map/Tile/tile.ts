import {Coordinate} from './Coordinate/coordinate';
import {Furniture} from './Objects/Furniture/furniture';
import {Item} from './Objects/Item/item';
import {TileType} from './tile-type.enum';

export class Tile {
    items: Item[];
    furniture: Furniture;
    location: Coordinate;
    type: TileType;

    /**
     * A single location on the map and its contents and type
     * @param {Coordinate} _location
     * @param {TileType} _type
     */
    constructor(public _location: Coordinate, _type: TileType) {
        this.location = _location;
        this.type = _type;
        this.furniture = null;
        this.items = [];
    }

    /**
     * Returns the icon for the Tile
     * @return {string | TileType.type}
     */
    getIcon() {
        return this.furniture && this.furniture.getIcon() ? this.furniture.getIcon() : this.type;
    }

    /**
     * Returns the furniture for this tile
     * @return {Furniture}
     */
    getFurniture() {
        return this.furniture;
    }

    /**
     * Adds a Furniture item to the tile
     * @param {Furniture} furniture
     */
    setFurniture(furniture: Furniture) {
        if (!this.furniture) {
            this.furniture = furniture;
        }
    }

    /**
     * Removes the furniture on a tile
     */
    removeFurniture() {
        this.furniture = null;
    }

    /**
     * Adds an item to the Tile's inventory
     * @param {Item} item
     */
    addItem(item: Item) {
        this.items.push(item);
    }
}

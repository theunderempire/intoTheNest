import {Coordinate} from '../../Coordinate/coordinate';
import {FurnitureType} from './furniture-type.enum';

export class Furniture {
    /**
     * The location the furniture is installed in
     */
    location: Coordinate;

    /**
     * If a creature can walk on the tile this furniture occupies
     */
    isPassable: boolean;

    /**
     * If a creature can interact with the furniture
     */
    canInteract: boolean;

    /**
     * If object can be inspected
     */
    isInspectable: boolean;

    /**
     * The type of furniture this is
     */
    type: FurnitureType;

    /**
     * A generic piece of furniture on the map
     */
    constructor() {
        this.type = FurnitureType.FURNITURE;
        this.isPassable = true;
        this.canInteract = true;
        this.isInspectable = true;
    }

    /**
     * Returns the icon for this piece of Furniture
     * @return {string}
     */
    getIcon() {
        return 'F';
    }
}

import {Furniture} from './furniture';
import {FurnitureType} from './furniture-type.enum';

export class Door extends Furniture {
    /**
     * A door that opens and closes
     */
    constructor() {
        super();
        this.canInteract = true;
        this.isPassable = false;
        this.isInspectable = true;
        this.type = FurnitureType.DOOR_CLOSED;
    }

    /**
     * Toggles whether the door is open or not
     */
    toggleDoorOpen() {
        this.isPassable = !this.isPassable;
        this.type = this.getIcon();
    }

    /**
     * Returns the icon for the door
     * @return {FurnitureType.DOOR_OPEN | FurnitureType.DOOR_CLOSED}
     */
    getIcon() {
        return this.isPassable ? FurnitureType.DOOR_OPEN : FurnitureType.DOOR_CLOSED;
    }
}

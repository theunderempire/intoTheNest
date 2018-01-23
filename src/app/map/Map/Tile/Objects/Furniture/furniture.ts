export class Furniture {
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
     * A generic piece of furniture on the map
     */
    constructor() {}

    /**
     * Returns the icon for this piece of Furniture
     * @return {string}
     */
    getIcon() {
        return 'F';
    }
}

import {Component, OnInit} from '@angular/core';
import {Map} from './Map/map';
import {MapFactory} from './Map/map-factory';

@Component({
    selector: 'app-dungeon',
    templateUrl: './dungeon.component.html',
    styleUrls: ['./dungeon.component.css']
})
export class DungeonComponent implements OnInit {
    /**
     * Creates Maps
     */
    mapFactory: MapFactory;

    /**
     * The Maps for the Dungeon
     */
    maps: Map[];

    /**
     * Displays all the player can see that happens on the map
     */
    constructor() {
        this.maps = [];
        this.mapFactory = new MapFactory();
    }

    ngOnInit() {
        this.maps.push(this.mapFactory.createMap(0));
    }
}

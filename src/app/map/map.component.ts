import {Component, OnInit} from '@angular/core';
import {Map} from './Map/map';

@Component({
    selector: 'app-map',
    templateUrl: './map.component.html',
    styleUrls: ['./map.component.css']
})
export class MapComponent implements OnInit {
    maps: Map[];

    /**
     * Displays all the player can see that happens on the map
     */
    constructor() {
        this.maps = [];
    }

    ngOnInit() {
        this.maps.push(new Map());
    }
}

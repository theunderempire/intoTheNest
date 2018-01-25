import {MapFactory} from './map-factory';

fdescribe('MapFactory', () => {
    let component: MapFactory;

    beforeEach(() => {
        component = new MapFactory();
    });

    it('should create', () => {
        expect(component).toBeTruthy();
        expect(component.roomFactory).toBeTruthy();
        expect(component.minRooms).toEqual(6);
        expect(component.maxRooms).toEqual(9);
        expect(component.dimension).toEqual(40);
    });

    it('createMap', () => {
        const map = component.createMap(0);

        expect(map.rooms.length).toBeGreaterThanOrEqual(6);
        expect(map.rooms.length).toBeLessThanOrEqual(9);
        expect(map.dimension).toEqual(40);
    });
});

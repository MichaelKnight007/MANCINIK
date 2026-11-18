
import {
  Marker,
  type Map as MapLibreMap,
} from "maplibre-gl";

import type {
  MarkerType,
} from "../MapProvider";

type MarkerRecord = {
  marker: Marker;
  type: MarkerType;
};

export type MarkerState = {
  id: string;
  latitude: number;
  longitude: number;
  type: MarkerType;
};

export default class MapLibreMarkers {
  private readonly getMap:
    () => MapLibreMap;

  private readonly markers =
    new Map<string, MarkerRecord>();

  constructor(
    getMap: () => MapLibreMap
  ) {
    this.getMap = getMap;
  }

  addMarker(
    id: string,
    latitude: number,
    longitude: number,
    type: MarkerType = "default"
  ): void {
    this.removeMarker(id);

    const marker =
      new Marker()
        .setLngLat([
          longitude,
          latitude,
        ])
        .addTo(this.getMap());

    this.markers.set(id, {
      marker,
      type,
    });
  }

  removeMarker(id: string): void {
    const record = this.markers.get(id);

    if (!record) {
      return;
    }

    record.marker.remove();
    this.markers.delete(id);
  }

  clearMarkers(): void {
    this.markers.forEach(
      record => record.marker.remove()
    );

    this.markers.clear();
  }

  getMarker(id: string): Marker | null {
    return this.markers.get(id)?.marker ?? null;
  }

  hasMarker(id: string): boolean {
    return this.markers.has(id);
  }

  getMarkerStates(): MarkerState[] {
    return [...this.markers.entries()].map(
      ([id, record]) => {
        const position = record.marker.getLngLat();

        return {
          id,
          latitude: position.lat,
          longitude: position.lng,
          type: record.type,
        };
      }
    );
  }

  restoreMarkerStates(
    states: MarkerState[]
  ): void {
    this.clearMarkers();

    states.forEach(state => {
      this.addMarker(
        state.id,
        state.latitude,
        state.longitude,
        state.type
      );
    });
  }

  restoreMarkers(): void {
    const states = this.getMarkerStates();
    this.restoreMarkerStates(states);
  }
}

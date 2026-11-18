export type MapProviderType =
  | "maplibre"
  | "google"
  | "openlayers";

export interface MapConfig {
  provider: MapProviderType;

  style: string;

  defaultCenter: {
    latitude: number;
    longitude: number;
  };

  defaultZoom: number;

  minZoom: number;

  maxZoom: number;

  pitch: number;

  bearing: number;

  worldCopies: boolean;

  hash: boolean;
}

export const mapConfig: MapConfig = {
  provider: "maplibre",

  style:
    "https://tiles.openfreemap.org/styles/liberty",

  defaultCenter: {
    latitude: 39,
    longitude: 35,
  },

  defaultZoom: 6,

  minZoom: 2,

  maxZoom: 20,

  pitch: 0,

  bearing: 0,

  worldCopies: false,

  hash: false,
};
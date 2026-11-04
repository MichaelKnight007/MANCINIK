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
}

export const mapConfig: MapConfig = {
  provider: "maplibre",

  style: "https://demotiles.maplibre.org/style.json",

  defaultCenter: {
    latitude: 39,
    longitude: 35,
  },

  defaultZoom: 6,
};
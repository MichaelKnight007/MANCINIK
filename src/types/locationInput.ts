export type CoordinateSystem = "WGS84" | "UTM";

export interface LocationInput {
  latitude: string;
  longitude: string;
  elevation: string;

  coordinateSystem: CoordinateSystem;
  precisionMode: boolean;
}

export interface LaunchPointInput extends LocationInput {}

export interface DropPointInput extends LocationInput {}
export type CoordinateSystem = "WGS84" | "UTM";

export interface LaunchPointInput {
  latitude: string;
  longitude: string;
  elevation: string;

  coordinateSystem: CoordinateSystem;
  precisionMode: boolean;
}
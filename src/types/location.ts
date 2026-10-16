export type CoordinateSystem = "WGS84" | "UTM";

export interface LaunchPoint {
  latitude: number;
  longitude: number;
  elevation: number;

  coordinateSystem: CoordinateSystem;
  precisionMode: boolean;
}
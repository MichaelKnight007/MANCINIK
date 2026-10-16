export type CoordinateSystem = "WGS84" | "UTM";

export interface LaunchPoint {
  latitude: string;
  longitude: string;
  elevation: string;

  coordinateSystem: CoordinateSystem;
  precisionMode: boolean;
}
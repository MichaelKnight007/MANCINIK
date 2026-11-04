import {
  useEffect,
  useRef,
} from "react";

import "./MapCanvas.css";

import MapEngine from "../../../map/engine/MapEngine";

export default function MapCanvas() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const engineRef =
    useRef<MapEngine | null>(null);

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const engine =
      new MapEngine();

    engineRef.current =
      engine;

    void engine
      .initialize(
        containerRef.current
      )
      .then(() => {
        engine.onMapClick(
          (
            latitude,
            longitude
          ) => {
            console.log(
              latitude,
              longitude
            );

            engine.addMarker(
              "launch-point",
              latitude,
              longitude
            );
          }
        );
      });

    return () => {
      engine.destroy();

      engineRef.current =
        null;
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="map-canvas"
    />
  );
}
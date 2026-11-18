import {
  useEffect,
  useRef,
} from "react";

import "./MapCanvas.css";

import MapEngine from "../../../map/engine/MapEngine";
import {
  useMapContext,
} from "../../../context/MapContext";

export default function MapCanvas() {
  const containerRef =
    useRef<HTMLDivElement>(null);

  const {
    setEngine,
    setReady,
  } =
    useMapContext();

  useEffect(() => {
    if (!containerRef.current) {
      return;
    }

    const engine =
      new MapEngine();

    void (async () => {
      await engine.initialize(
        containerRef.current!
      );

      setEngine(engine);

      setReady(true);
    })();

    return () => {
      engine.destroy();

      setEngine(null);

      setReady(false);
    };
  }, [
    setEngine,
    setReady,
  ]);

  return (
    <div
      ref={containerRef}
      className="map-canvas"
    />
  );
}
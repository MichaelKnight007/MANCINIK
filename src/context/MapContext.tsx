import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";

import MapEngine from "../map/engine/MapEngine";
import type {
  MapPoint,
} from "../map/engine/FeatureManager";

interface MapContextValue {
  engine: MapEngine | null;

  isReady: boolean;

  launchPoint: MapPoint | null;

  targetPoint: MapPoint | null;

  setEngine: (
    engine: MapEngine | null
  ) => void;

  setReady: (
    ready: boolean
  ) => void;

  clearAllPoints: () => void;
}

const MapContext =
  createContext<MapContextValue | null>(
    null
  );

interface MapProviderProps {
  children: ReactNode;
}

export function MapProvider({
  children,
}: MapProviderProps) {
  const [engine, setEngine] =
    useState<MapEngine | null>(null);

  const [isReady, setIsReady] =
    useState(false);

  const [
    launchPoint,
    setLaunchPoint,
  ] =
    useState<MapPoint | null>(
      null
    );

  const [
    targetPoint,
    setTargetPoint,
  ] =
    useState<MapPoint | null>(
      null
    );

  useEffect(() => {
    if (!engine) {
      return;
    }

    setLaunchPoint(
      engine.getLaunchPoint()
    );

    setTargetPoint(
      engine.getDropPoint()
    );

    const unsubscribeLaunch =
      engine.onLaunchPointChanged(
        point => {
          setLaunchPoint(
            point
          );
        }
      );

    const unsubscribeTarget =
      engine.onDropPointChanged(
        point => {
          setTargetPoint(
            point
          );
        }
      );

    return () => {
      unsubscribeLaunch();

      unsubscribeTarget();
    };
  }, [engine]);

  const setReady =
    useCallback(
      (
        ready: boolean
      ) => {
        setIsReady(
          ready
        );
      },
      []
    );

  const clearAllPoints =
    useCallback(() => {
      engine?.clearAllPoints();
    }, [engine]);

  const value =
    useMemo(
      () => ({
        engine,

        isReady,

        launchPoint,

        targetPoint,

        setEngine,

        setReady,

        clearAllPoints,
      }),
      [
        engine,

        isReady,

        launchPoint,

        targetPoint,

        setReady,

        clearAllPoints,
      ]
    );

  return (
    <MapContext.Provider
      value={value}
    >
      {children}
    </MapContext.Provider>
  );
}

export function useMapContext() {
  const context =
    useContext(
      MapContext
    );

  if (!context) {
    throw new Error(
      "useMapContext must be used inside MapProvider."
    );
  }

  return context;
}
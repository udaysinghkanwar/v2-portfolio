"use client";
import React from "react";
import { motion } from "motion/react";
import dynamic from "next/dynamic";

const World = dynamic(() => import("./Globe").then((m) => m.World), {
  ssr: false,
});

export function GlobeDemo() {
  const globeConfig = {
    pointSize: 4,
    globeColor: "#062056",
    showAtmosphere: true,
    atmosphereColor: "#FFFFFF",
    atmosphereAltitude: 0.1,
    emissive: "#062056",
    emissiveIntensity: 0.1,
    shininess: 0.9,
    polygonColor: "rgba(255,255,255,0.7)",
    ambientLight: "#38bdf8",
    directionalLeftLight: "#ffffff",
    directionalTopLight: "#ffffff",
    pointLight: "#ffffff",
    // Slower cycle = Tweens created ~3× less often than the original 1000ms.
    arcTime: 3000,
    arcLength: 0.9,
    rings: 1,
    maxRings: 3,
    initialPosition: { lat: 22.3193, lng: 114.1694 },
    autoRotate: true,
    autoRotateSpeed: 0.5,
  };
  const colors = ["#06b6d4", "#3b82f6", "#6366f1"];

  // Reduced from 42 → 8 arcs. three-globe leaks one Tween per arc per cycle;
  // fewer arcs = proportionally fewer leaked objects over time.
  const sampleArcs = [
    { order: 1, startLat: 28.6139,  startLng: 77.209,     endLat: 3.139,    endLng: 101.6869,  arcAlt: 0.2, color: colors[0] }, // Delhi → KL
    { order: 2, startLat: 51.5072,  startLng: -0.1276,    endLat: 3.139,    endLng: 101.6869,  arcAlt: 0.3, color: colors[1] }, // London → KL
    { order: 3, startLat: -33.8688, startLng: 151.2093,   endLat: 22.3193,  endLng: 114.1694,  arcAlt: 0.3, color: colors[2] }, // Sydney → HK
    { order: 4, startLat: 40.7128,  startLng: -74.006,    endLat: -22.9068, endLng: -43.1729,  arcAlt: 0.3, color: colors[0] }, // NY → Rio
    { order: 5, startLat: 34.0522,  startLng: -118.2437,  endLat: 48.8566,  endLng: -2.3522,   arcAlt: 0.3, color: colors[1] }, // LA → Paris
    { order: 6, startLat: 37.5665,  startLng: 126.978,    endLat: 35.6762,  endLng: 139.6503,  arcAlt: 0.1, color: colors[2] }, // Seoul → Tokyo
    { order: 7, startLat: 49.2827,  startLng: -123.1207,  endLat: 52.3676,  endLng: 4.9041,    arcAlt: 0.2, color: colors[0] }, // Vancouver → Amsterdam
    { order: 8, startLat: -6.2088,  startLng: 106.8456,   endLat: 51.5072,  endLng: -0.1276,   arcAlt: 0.5, color: colors[1] }, // Jakarta → London
  ];

  return (
    <div className="flex items-center justify-center absolute -left-5 top-36 md:top-40 w-full h-full">
      <div className="max-w-7xl mx-auto w-full relative overflow-hidden px-4 h-96">
        <div className="absolute w-full bottom-0 inset-x-0 h-40 bg-gradient-to-b pointer-events-none select-none from-transparent to-black  z-40" />
        <div className="absolute w-full h-72 md:h-full z-5">
          <World data={sampleArcs} globeConfig={globeConfig} />
        </div>
      </div>
    </div>
  );
}

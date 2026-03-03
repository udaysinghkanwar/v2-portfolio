"use client";
import React, { useEffect, useState } from "react";
import dynamic from "next/dynamic";

// @tsparticles is heavy (~200 KB gzipped). Load it as a separate chunk so it
// doesn't delay parsing of the rest of the page bundle.
const SparklesCore = dynamic(
  () => import("./Sparkles").then((m) => ({ default: m.SparklesCore })),
  { ssr: false, loading: () => null }
);

export function SparklesPreview() {
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReduced(mq.matches);
    const handler = (e) => setReduced(e.matches);
    mq.addEventListener("change", handler);
    return () => mq.removeEventListener("change", handler);
  }, []);

  return (
    <div className="h-screen w-full bg-black-100 flex flex-row items-center justify-center overflow-hidden rounded-md absolute top-0 left-0">
      <div className="w-full h-screen">
        {!reduced && (
          <SparklesCore
            id="tsparticlesfullpage"
            background="transparent"
            minSize={0.6}
            maxSize={1.4}
            particleDensity={50}
            className="w-full h-full"
            particleColor="#FFFFFF"
          />
        )}
      </div>
    </div>
  );
}

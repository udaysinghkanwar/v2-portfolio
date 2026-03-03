"use client";

import { useEffect, useRef, useState } from "react";

/**
 * Mounts children only when the placeholder div approaches the viewport.
 * Keeps them mounted once visible so heavy components (WebGL, canvas) don't
 * re-initialize on scroll-back.
 */
export function LazyMount({
  children,
  rootMargin = "300px",
  className,
}: {
  children: React.ReactNode;
  /** How far outside the viewport to start mounting (CSS margin syntax). */
  rootMargin?: string;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          io.disconnect();
        }
      },
      { rootMargin }
    );

    io.observe(el);
    return () => io.disconnect();
  }, [rootMargin]);

  return (
    <div ref={ref} className={className}>
      {mounted ? children : null}
    </div>
  );
}

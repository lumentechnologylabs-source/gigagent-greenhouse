"use client";

import { useEffect, useState } from "react";

export default function CatSprite() {
  const FRAME_WIDTH = 768;
  const FRAME_HEIGHT = 768;
  const FRAME_COUNT = 4;
  const ANIMATION_SPEED = 150; // ms per frame

  const [frame, setFrame] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setFrame((prev) => (prev + 1) % FRAME_COUNT);
    }, ANIMATION_SPEED);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      style={{
        width: FRAME_WIDTH,
        height: FRAME_HEIGHT,
        backgroundImage: "url('/sprites/spirit-cat.png')",
        backgroundRepeat: "no-repeat",
        backgroundSize: `${FRAME_WIDTH * FRAME_COUNT}px ${FRAME_HEIGHT}px`,
        backgroundPosition: `-${frame * FRAME_WIDTH}px 0px`,
        transform: "scale(0.35)",        // Adjust size visually
        transformOrigin: "top left",
        pointerEvents: "none",
        position: "absolute",
        left: "160px",                   // adjust to position in the map
        bottom: "40px",
      }}
    />
  );
}

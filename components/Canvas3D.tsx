"use client";

import { Canvas } from "@react-three/fiber";
import { Suspense } from "react";
import { View } from "@react-three/drei";
import clsx from "clsx";

interface Canvas3DProps {
  className?: string;
  children?: React.ReactNode;
}

export default function Canvas3D({ className, children }: Canvas3DProps) {
  return (
    <div className={clsx("fixed inset-0 z-0 pointer-events-none", className)}>
      <Canvas
        shadows
        dpr={[1, 2]} // Optimize for pixel ratio (1 on mobile, up to 2 on desktop)
        gl={{ antialias: true, alpha: true }}
        camera={{ position: [0, 0, 5], fov: 50 }}
        style={{ pointerEvents: "none" }} // Allow clicks to pass through by default
      >
        <Suspense fallback={null}>
            {children}
            {/* Ambient light for general visibility */}
            <ambientLight intensity={0.5} />
        </Suspense>
      </Canvas>
    </div>
  );
}

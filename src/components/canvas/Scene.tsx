"use client";

import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Suspense, useEffect, useRef } from "react";
import Environment from "./Environment";
import * as THREE from "three";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

function CameraRig() {
  const { camera, pointer } = useThree();
  const timeline = useRef<gsap.core.Timeline>(null);
  
  useEffect(() => {
    // Initial camera position
    camera.position.set(0, 0, 5);
    camera.rotation.set(0, 0, 0);
    
    // Create GSAP timeline tied to scroll progress
    timeline.current = gsap.timeline({
      scrollTrigger: {
        trigger: "body",
        start: "top top",
        end: "bottom bottom",
        scrub: 1, // Smooth scrubbing
      }
    });
    
    // Animate camera descending through the Z axis
    timeline.current
      // Move from Z: 5 to Z: -50 across the whole page scroll
      .to(camera.position, {
        z: -50,
        ease: "none"
      }, 0)
      // Slight rotation for cinematic feel
      .to(camera.rotation, {
        z: Math.PI / 12,
        x: -Math.PI / 24,
        ease: "power1.inOut"
      }, 0);
      
    return () => {
      ScrollTrigger.getAll().forEach(t => t.kill());
    };
  }, [camera]);

  // Mouse interactivity: Apply a small offset based on cursor position
  useFrame(() => {
    // We only want to apply the mouse parallax on top of the GSAP animation
    // Lerp the camera rotation slightly towards the mouse pointer
    const targetX = (pointer.x * Math.PI) / 20;
    const targetY = (pointer.y * Math.PI) / 20;
    
    // Apply a subtle spring-like rotation offset
    camera.rotation.y += 0.02 * (targetX - camera.rotation.y);
    camera.rotation.x += 0.02 * (-targetY - camera.rotation.x);
  });
  
  return null;
}

export default function Scene() {
  return (
    <div className="fixed top-0 left-0 w-full h-full z-[-1] pointer-events-none bg-background">
      <Canvas
        camera={{ position: [0, 0, 5], fov: 60 }}
        gl={{ antialias: true, alpha: true, powerPreference: "high-performance" }}
        dpr={[1, 2]}
      >
        <Suspense fallback={null}>
          <CameraRig />
          <Environment />
        </Suspense>
      </Canvas>
    </div>
  );
}

import { useEffect, useRef } from 'react';
import * as THREE from 'three';
import WAVES from 'vanta/dist/vanta.waves.min';

export default function AnimatedBackground() {
  const vantaRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    let effect: any;
    if (vantaRef.current) {
      effect = WAVES({
        el: vantaRef.current,
        THREE,
        color: 0x6366f1,
        shininess: 30,
        waveHeight: 12,
        waveSpeed: 0.7,
        zoom: 0.85,
        mouseControls: false,
        touchControls: false,
        gyroControls: false,
      });
    }

    return () => {
      if (effect) {
        effect.destroy();
      }
    };
  }, []);

  return <div ref={vantaRef} className="fixed inset-0 -z-10" />;
}

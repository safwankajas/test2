import { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

const MOBILE_STARS = Array.from({ length: 45 }, (_, i) => ({
  left: `${((i * 37.3) % 100).toFixed(2)}%`,
  top: `${((i * 53.7) % 100).toFixed(2)}%`,
  size: i % 5 === 0 ? 2.5 : i % 3 === 0 ? 2 : 1.5,
  opacity: i % 4 === 0 ? 0.75 : 0.45,
}));

const Stars = (props) => {
  const ref = useRef();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(5001), { radius: 1.2 })
  );
  useFrame((state, delta) => {
    ref.current.rotation.x -= delta / 10;
    ref.current.rotation.y -= delta / 15;
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={sphere} stride={3} frustumCulled {...props}>
        <PointMaterial
          transparent
          color='#f272c8'
          size={0.002}
          sizeAttenuation={true}
          depthWrite={false}
        />
      </Points>
    </group>
  );
};

const StarsCanvas = () => {
  const [isMobile, setIsMobile] = useState(() =>
    typeof window !== 'undefined'
      ? window.matchMedia('(max-width: 767px)').matches
      : false
  );

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 767px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Avoid running a second simultaneous WebGL context on mobile/iPhone Safari
  // (keeps GPU memory low so the 3D avatar never stalls or reloads on scroll).
  if (isMobile) {
    return (
      <div
        aria-hidden='true'
        className='w-full h-full absolute inset-0 z-0 pointer-events-none overflow-hidden'
      >
        {MOBILE_STARS.map((star, idx) => (
          <span
            key={idx}
            className='absolute rounded-full bg-[#f272c8]'
            style={{
              left: star.left,
              top: star.top,
              width: star.size,
              height: star.size,
              opacity: star.opacity,
            }}
          />
        ))}
      </div>
    );
  }

  return (
    <div className='w-full h-auto absolute inset-0 z-0 pointer-events-none'>
      <Canvas camera={{ position: [0, 0, 1] }}>
        <Suspense fallback={null}>
          <Stars />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;

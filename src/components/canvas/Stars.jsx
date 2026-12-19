import { useState, useRef, useEffect, Suspense } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Points, PointMaterial } from '@react-three/drei';
import * as random from 'maath/random/dist/maath-random.esm';

// Keep array length divisible by stride (3) so bounding sphere never produces NaN
const DESKTOP_STARS_ARRAY_LEN = 5001; // 1,667 stars

const Stars = ({ arrayLength, ...props }) => {
  const ref = useRef();
  const [sphere] = useState(() =>
    random.inSphere(new Float32Array(arrayLength), { radius: 1.2 })
  );
  useFrame((state, delta) => {
    if (!ref.current) return;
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
      ? window.matchMedia('(max-width: 1023px)').matches
      : false
  );
  const [inView, setInView] = useState(true);
  const inViewRef = useRef(true);

  useEffect(() => {
    const mq = window.matchMedia('(max-width: 1023px)');
    const onChange = (e) => setIsMobile(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Pause the starfield render loop once scrolled past Home so it never
  // competes with scrolling or the 3D avatar in lower sections.
  useEffect(() => {
    const onScroll = () => {
      const visible = window.scrollY < window.innerHeight * 1.1;
      if (visible !== inViewRef.current) {
        inViewRef.current = visible;
        setInView(visible);
      }
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  // Keep mobile/tablet Home (< lg, matching the poster card breakpoint) completely
  // free of the second WebGL starfield canvas for faster load and zero scroll lag.
  if (isMobile) return null;

  return (
    <div className='w-full h-full absolute inset-0 z-0 pointer-events-none'>
      <Canvas
        frameloop={inView ? 'always' : 'never'}
        dpr={[1, 2]}
        camera={{ position: [0, 0, 1] }}
        resize={{ scroll: false }}
        gl={{ antialias: false, powerPreference: 'low-power' }}
        onCreated={({ gl }) => {
          gl.domElement.addEventListener(
            'webglcontextlost',
            (event) => event.preventDefault(),
            false
          );
        }}
      >
        <Suspense fallback={null}>
          <Stars arrayLength={DESKTOP_STARS_ARRAY_LEN} />
        </Suspense>
      </Canvas>
    </div>
  );
};

export default StarsCanvas;

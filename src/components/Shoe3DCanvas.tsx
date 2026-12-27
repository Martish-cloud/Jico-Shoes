import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { GLTFLoader, type GLTF } from 'three/examples/jsm/loaders/GLTFLoader.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';
import { Rotate3d, Sparkles } from 'lucide-react';
import { cn } from '../utils/format';

export type ShoeVariantName = 'midnight' | 'street' | 'beach';

interface VariantDef {
  name: string;
}

interface VariantMapping {
  material: number;
  variants: number | number[];
}

interface VariantsExtension {
  variants?: VariantDef[];
  mappings?: VariantMapping[];
}

interface ExtendedGLTFParser {
  getDependency: (type: string, index: number) => Promise<THREE.Material>;
  assignFinalMaterial?: (mesh: THREE.Mesh) => void;
}

interface Shoe3DCanvasProps {
  variant: ShoeVariantName;
  scrollProgressRef?: React.MutableRefObject<number>;
  autoRotate?: boolean;
  showFps?: boolean;
  className?: string;
  onReady?: () => void;
  onError?: (reason: string) => void;
}

function detectWebGL(): boolean {
  try {
    const test = document.createElement('canvas');
    return Boolean(
      window.WebGLRenderingContext &&
        (test.getContext('webgl2') || test.getContext('webgl')),
    );
  } catch {
    return false;
  }
}

/**
 * Real interactive WebGL PBR sneaker renderer loading the CC BY 4.0 Shopify
 * `MaterialsVariantsShoe.glb` model from Khronos glTF-Sample-Assets.
 *
 * Features:
 * - KHR_materials_variants live material switching ('midnight', 'street', 'beach')
 * - RoomEnvironment studio reflections + ACES Filmic tone mapping
 * - Damped 360-degree OrbitControls (zoom disabled so page scrolling is never hijacked)
 * - Scroll-linked turntable rotation via mutable ref (zero React re-renders per frame)
 * - Subtle pointer parallax, sinusoidal float, champagne studio lighting & ambient motes
 * - Automatic pause when scrolled offscreen or tab is hidden + full GPU cleanup
 */
export const Shoe3DCanvas: React.FC<Shoe3DCanvasProps> = ({
  variant,
  scrollProgressRef,
  autoRotate = true,
  showFps = false,
  className,
  onReady,
  onError,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [progress, setProgress] = useState(0);
  const [loaded, setLoaded] = useState(false);
  const [webglError, setWebglError] = useState<string | null>(null);
  const [fps, setFps] = useState<number | null>(null);

  const variantRef = useRef<ShoeVariantName>(variant);
  const autoRotateRef = useRef<boolean>(autoRotate);
  const showFpsRef = useRef<boolean>(showFps);
  const applyVariantFnRef = useRef<((name: ShoeVariantName) => Promise<void>) | null>(null);

  useEffect(() => {
    variantRef.current = variant;
    if (applyVariantFnRef.current) {
      void applyVariantFnRef.current(variant);
    }
  }, [variant]);

  useEffect(() => {
    autoRotateRef.current = autoRotate;
  }, [autoRotate]);

  useEffect(() => {
    showFpsRef.current = showFps;
    if (!showFps) setFps(null);
  }, [showFps]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    if (!detectWebGL()) {
      const msg = 'WebGL is unavailable on this device.';
      setWebglError(msg);
      onError?.(msg);
      return;
    }

    const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const isNarrow = window.innerWidth < 768;

    let disposed = false;
    let inView = true;
    let tabVisible = document.visibilityState !== 'hidden';
    let rafId = 0;

    // 1. Renderer
    const renderer = new THREE.WebGLRenderer({
      antialias: !isNarrow,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isNarrow ? 1.5 : 2));
    renderer.setSize(container.clientWidth || 640, container.clientHeight || 480);
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.18;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.shadowMap.enabled = !isNarrow;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    container.appendChild(renderer.domElement);

    // 2. Scene & Camera
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
      34,
      (container.clientWidth || 640) / (container.clientHeight || 480),
      0.1,
      50,
    );
    camera.position.set(0.5, 0.72, 4.4);

    // 3. Studio Environment (PMREM + RoomEnvironment)
    const environment = new RoomEnvironment();
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const envTarget = pmremGenerator.fromScene(environment, 0.04);
    scene.environment = envTarget.texture;
    pmremGenerator.dispose();

    // 4. Studio Lighting (Warm Cream Key + Soft Sage Fill + Muted Gold & Burgundy Rim)
    const ambientLight = new THREE.AmbientLight('#fbf8f2', 0.42);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight('#fff0d8', 2.6);
    keyLight.position.set(4.2, 5.2, 4.0);
    keyLight.castShadow = !isNarrow;
    keyLight.shadow.mapSize.set(1024, 1024);
    keyLight.shadow.bias = -0.0004;
    scene.add(keyLight);

    const fillLight = new THREE.DirectionalLight('#dce5d9', 1.25);
    fillLight.position.set(-4.0, 2.0, 2.5);
    scene.add(fillLight);

    const rimLight = new THREE.DirectionalLight('#b99a62', 2.35);
    rimLight.position.set(-2.5, 3.0, -4.5);
    scene.add(rimLight);

    const underGlow = new THREE.PointLight('#702638', 2.2, 7);
    underGlow.position.set(0, -1.3, 0.8);
    scene.add(underGlow);

    // 5. Architectural Pedestal Ring & Soft Shadow Catcher
    const pedestalGroup = new THREE.Group();
    pedestalGroup.position.y = -0.82;

    const ringGeo = new THREE.RingGeometry(1.18, 1.215, 96);
    const ringMat = new THREE.MeshBasicMaterial({
      color: '#b99a62',
      transparent: true,
      opacity: 0.42,
      side: THREE.DoubleSide,
    });
    const ringMesh = new THREE.Mesh(ringGeo, ringMat);
    ringMesh.rotation.x = -Math.PI / 2;
    pedestalGroup.add(ringMesh);

    const outerRingGeo = new THREE.RingGeometry(1.52, 1.54, 96);
    const outerRingMat = new THREE.MeshBasicMaterial({
      color: '#f4ebdd',
      transparent: true,
      opacity: 0.16,
      side: THREE.DoubleSide,
    });
    const outerRingMesh = new THREE.Mesh(outerRingGeo, outerRingMat);
    outerRingMesh.rotation.x = -Math.PI / 2;
    pedestalGroup.add(outerRingMesh);

    const shadowPlaneGeo = new THREE.CircleGeometry(1.45, 64);
    const shadowPlaneMat = new THREE.ShadowMaterial({ opacity: 0.32 });
    const shadowPlane = new THREE.Mesh(shadowPlaneGeo, shadowPlaneMat);
    shadowPlane.rotation.x = -Math.PI / 2;
    shadowPlane.position.y = -0.01;
    shadowPlane.receiveShadow = true;
    pedestalGroup.add(shadowPlane);

    scene.add(pedestalGroup);

    // 6. Subtle Ambient Champagne Dust Motes
    const moteCount = isNarrow ? 26 : 54;
    const motePositions = new Float32Array(moteCount * 3);
    for (let i = 0; i < moteCount; i += 1) {
      motePositions[i * 3] = (Math.random() - 0.5) * 6.5;
      motePositions[i * 3 + 1] = (Math.random() - 0.5) * 3.8;
      motePositions[i * 3 + 2] = (Math.random() - 0.5) * 4.5;
    }
    const moteGeo = new THREE.BufferGeometry();
    moteGeo.setAttribute('position', new THREE.BufferAttribute(motePositions, 3));
    const moteMat = new THREE.PointsMaterial({
      color: '#d3ba8a',
      size: 0.028,
      transparent: true,
      opacity: 0.45,
      depthWrite: false,
    });
    const motes = new THREE.Points(moteGeo, moteMat);
    scene.add(motes);

    // 7. OrbitControls (Free 360 drag, zoom disabled for natural scrolling)
    const controls = new OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.06;
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.minPolarAngle = Math.PI * 0.24;
    controls.maxPolarAngle = Math.PI * 0.62;
    controls.target.set(0, -0.02, 0);
    controls.update();

    let userInteracting = false;
    const onControlStart = () => {
      userInteracting = true;
    };
    const onControlEnd = () => {
      userInteracting = false;
    };
    controls.addEventListener('start', onControlStart);
    controls.addEventListener('end', onControlEnd);

    // 8. Shoe Root Group (allows independent float + scroll rotation + entrance animation)
    const shoePivot = new THREE.Group();
    scene.add(shoePivot);

    // Pointer parallax tracking (subtle, damped)
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };
    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || userInteracting) return;
      const rect = container.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointerTarget.x = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointerTarget.y = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Entrance & variant-switch pop impulse
    let entranceT = reducedMotion ? 1 : 0;
    let pulseScale = 0;

    // 9. Load Khronos / Shopify MaterialsVariantsShoe.glb
    const loader = new GLTFLoader();
    loader.load(
      '/models/MaterialsVariantsShoe.glb',
      async (gltf: GLTF) => {
        if (disposed) return;

        const root = gltf.scene;
        const box = new THREE.Box3().setFromObject(root);
        const size = new THREE.Vector3();
        const center = new THREE.Vector3();
        box.getSize(size);
        box.getCenter(center);

        const maxDim = Math.max(size.x, size.y, size.z) || 1;
        const targetSpan = isNarrow ? 2.25 : 2.62;
        const scale = targetSpan / maxDim;

        root.scale.setScalar(scale);
        root.position.sub(center.multiplyScalar(scale));
        root.position.y += 0.02;

        // Present dramatic 3/4 side silhouette initially
        shoePivot.rotation.set(0.08, -0.52, 0.04);

        root.traverse((child: THREE.Object3D) => {
          if (child instanceof THREE.Mesh) {
            child.castShadow = !isNarrow;
            child.receiveShadow = true;
          }
        });

        shoePivot.add(root);

        // Wire KHR_materials_variants extension per official Khronos/Three.js spec
        const gltfUserExt = gltf.userData?.gltfExtensions as
          | Record<string, VariantsExtension>
          | undefined;
        const variantsDef = gltfUserExt?.KHR_materials_variants;
        const parser = gltf.parser as unknown as ExtendedGLTFParser;

        const applyVariant = async (name: ShoeVariantName) => {
          if (!variantsDef?.variants || disposed) return;
          const variantIndex = variantsDef.variants.findIndex(
            (v) => v.name.toLowerCase() === name.toLowerCase(),
          );
          if (variantIndex === -1) return;

          const pending: Array<Promise<void>> = [];
          root.traverse((child: THREE.Object3D) => {
            if (!(child instanceof THREE.Mesh)) return;
            const meshExt = child.userData?.gltfExtensions as
              | Record<string, VariantsExtension>
              | undefined;
            const meshVariants = meshExt?.KHR_materials_variants;
            if (!meshVariants?.mappings) return;

            if (!child.userData.originalMaterial) {
              child.userData.originalMaterial = child.material;
            }

            const mapping = meshVariants.mappings.find((m) =>
              Array.isArray(m.variants)
                ? m.variants.includes(variantIndex)
                : Number(m.variants) === variantIndex,
            );

            if (mapping) {
              pending.push(
                parser.getDependency('material', mapping.material).then((material) => {
                  if (disposed) return;
                  child.material = material;
                  if (typeof parser.assignFinalMaterial === 'function') {
                    parser.assignFinalMaterial(child);
                  }
                }),
              );
            } else {
              child.material = child.userData.originalMaterial as THREE.Material;
            }
          });

          await Promise.all(pending);
          pulseScale = 0.045;
        };

        applyVariantFnRef.current = applyVariant;
        await applyVariant(variantRef.current);

        if (!disposed) {
          setProgress(100);
          setLoaded(true);
          onReady?.();
        }
      },
      (event: ProgressEvent<EventTarget>) => {
        if (disposed) return;
        if (event.total > 0) {
          setProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)));
        }
      },
      (error: unknown) => {
        if (disposed) return;
        const msg =
          error instanceof Error ? error.message : 'Unable to load 3D footwear asset.';
        setWebglError(msg);
        onError?.(msg);
      },
    );

    // 10. Resize handling
    const handleResize = () => {
      if (!container || disposed) return;
      const w = container.clientWidth || 1;
      const h = container.clientHeight || 1;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // 11. Visibility & Intersection pausing for optimal GPU/battery usage
    const io = new IntersectionObserver(
      (entries) => {
        inView = entries.some((e) => e.isIntersecting);
      },
      { threshold: 0.02 },
    );
    io.observe(container);

    const onVisibility = () => {
      tabVisible = document.visibilityState !== 'hidden';
    };
    document.addEventListener('visibilitychange', onVisibility);

    // 12. Render Loop
    const clock = new THREE.Clock();
    let elapsed = 0;
    let frameCounter = 0;
    let fpsAccumulator = 0;
    let autoSpinAngle = 0;

    const animate = () => {
      if (disposed) return;
      rafId = window.requestAnimationFrame(animate);

      if (!inView || !tabVisible) {
        clock.getDelta();
        return;
      }

      const delta = Math.min(clock.getDelta(), 0.05);
      elapsed += delta;

      // FPS sampling (updates UI at most twice per second)
      if (showFpsRef.current) {
        frameCounter += 1;
        fpsAccumulator += delta;
        if (fpsAccumulator >= 0.5) {
          setFps(Math.round(frameCounter / fpsAccumulator));
          frameCounter = 0;
          fpsAccumulator = 0;
        }
      }

      // Smooth pointer parallax
      pointerCurrent.x += (pointerTarget.x - pointerCurrent.x) * Math.min(1, delta * 4);
      pointerCurrent.y += (pointerTarget.y - pointerCurrent.y) * Math.min(1, delta * 4);

      // Entrance sweep
      if (entranceT < 1) {
        entranceT = Math.min(1, entranceT + delta * 0.95);
      }
      const easeOut = 1 - Math.pow(1 - entranceT, 3);

      // Elastic pulse decay when switching material variant
      if (pulseScale > 0.0005) {
        pulseScale *= Math.pow(0.06, delta);
      } else {
        pulseScale = 0;
      }

      // Scroll-controlled 3D turntable rotation
      const scrollP = scrollProgressRef?.current ?? 0;

      if (!reducedMotion && autoRotateRef.current && !userInteracting) {
        autoSpinAngle += delta * 0.28;
      }

      const baseScale = (0.76 + easeOut * 0.24) + pulseScale;
      shoePivot.scale.setScalar(baseScale);

      const floatY = reducedMotion ? 0 : Math.sin(elapsed * 1.45) * 0.085;
      shoePivot.position.y = (1 - easeOut) * -0.45 + floatY;

      shoePivot.rotation.y =
        -0.52 +
        (1 - easeOut) * 1.15 +
        autoSpinAngle +
        scrollP * Math.PI * 1.35 +
        pointerCurrent.x * 0.24;

      shoePivot.rotation.x =
        0.08 +
        scrollP * 0.22 +
        (reducedMotion ? 0 : Math.sin(elapsed * 0.9) * 0.03) +
        pointerCurrent.y * 0.14;

      shoePivot.rotation.z =
        0.04 + (reducedMotion ? 0 : Math.cos(elapsed * 0.8) * 0.025);

      // Subtle ring counter-rotation & ambient motes
      if (!reducedMotion) {
        motes.rotation.y = elapsed * 0.04 + scrollP * 0.4;
        ringMat.opacity = 0.26 + Math.sin(elapsed * 1.6) * 0.08;
      }

      controls.update();
      renderer.render(scene, camera);
    };

    animate();

    return () => {
      disposed = true;
      applyVariantFnRef.current = null;
      window.cancelAnimationFrame(rafId);
      window.removeEventListener('pointermove', onPointerMove);
      document.removeEventListener('visibilitychange', onVisibility);
      controls.removeEventListener('start', onControlStart);
      controls.removeEventListener('end', onControlEnd);
      resizeObserver.disconnect();
      io.disconnect();
      controls.dispose();

      // Dispose GPU resources cleanly
      scene.traverse((obj: THREE.Object3D) => {
        if (obj instanceof THREE.Mesh) {
          obj.geometry.dispose();
          if (Array.isArray(obj.material)) {
            obj.material.forEach((m: THREE.Material) => m.dispose());
          } else {
            obj.material.dispose();
          }
        }
      });
      moteGeo.dispose();
      moteMat.dispose();
      envTarget.dispose();
      if (typeof environment.dispose === 'function') {
        environment.dispose();
      }
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [onError, onReady, scrollProgressRef]);

  if (webglError) {
    return (
      <div className={cn('relative flex items-center justify-center', className)}>
        <img
          src="/images/hero-sneaker.jpg"
          alt="JICO SHOES studio sneaker fallback"
          className="w-full h-full object-cover"
        />
        <div className="absolute bottom-3 left-3 bg-obsidian/85 border border-champagne/30 px-3 py-1.5 text-[10px] font-mono uppercase tracking-widest text-champagne">
          Studio Fallback · {webglError}
        </div>
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      className={cn(
        'relative w-full h-full cursor-grab active:cursor-grabbing select-none touch-pan-y',
        className,
      )}
      aria-label="Interactive 3D sneaker model — drag to rotate 360 degrees"
    >
      {/* Instant visual backdrop while the 7.47 MB GLB downloads */}
      {!loaded && (
        <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-burgundy-deep/95 backdrop-blur-sm transition-opacity duration-500">
          <img
            src="/images/hero-sneaker.jpg"
            alt="Loading JICO SHOES interactive 3D sneaker"
            className="w-2/3 max-w-sm opacity-40 object-contain mb-6"
          />
          <div className="flex items-center gap-2 text-[10px] font-mono uppercase tracking-[0.26em] text-champagne-light mb-3">
            <Rotate3d className="w-3.5 h-3.5 animate-spin" />
            JICO SHOES · Loading 3D Asset · {progress}%
          </div>
          <div className="w-52 h-[2px] bg-cream/15 overflow-hidden rounded-full">
            <div
              className="h-full bg-champagne transition-all duration-200"
              style={{ width: `${Math.max(progress, 6)}%` }}
            />
          </div>
          <p className="text-[9px] font-mono text-cream/50 uppercase tracking-widest mt-3">
            MaterialsVariantsShoe.glb · CC BY 4.0 Shopify
          </p>
        </div>
      )}

      {/* Subtle floating live 3D indicator */}
      {loaded && (
        <div className="pointer-events-none absolute top-3 right-3 z-20 flex items-center gap-2">
          {showFps && fps !== null && (
            <span className="bg-burgundy-deep/85 border border-champagne/40 px-2.5 py-1 text-[10px] font-mono text-champagne-light backdrop-blur-sm">
              {fps} FPS
            </span>
          )}
          <span className="bg-forest-deep/85 border border-sage/30 px-2.5 py-1 text-[10px] font-mono uppercase tracking-[0.18em] text-cream backdrop-blur-sm inline-flex items-center gap-1.5">
            <Sparkles className="w-3 h-3 text-champagne-light" />
            Live 3D GLB
          </span>
        </div>
      )}
    </div>
  );
};

export default Shoe3DCanvas;

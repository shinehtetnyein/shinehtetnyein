import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';
import { useReducedMotion } from '../../hooks/useReducedMotion';

// Pre-allocated scratch math helpers (zero GC inside animation loop)
const _dummyObj = new THREE.Object3D();
const _tempColor = new THREE.Color();

interface ParticleMeta {
  radius: number;
  theta: number;
  phi: number;
  speed: number;
  scale: number;
  phase: number;
}

const HeroScene: React.FC = () => {
  const mountRef = useRef<HTMLDivElement>(null);
  const reducedMotion = useReducedMotion();
  const [webglUnavailable, setWebglUnavailable] = useState(false);

  useEffect(() => {
    const container = mountRef.current;
    if (!container) return;

    // Probe WebGL2 and detect software WebGL (SwiftShader, llvmpipe, etc.)
    let isSoftwareGl = false;
    try {
      const probe = document.createElement('canvas').getContext('webgl2');
      if (!probe) {
        setWebglUnavailable(true);
        return;
      }
      const ext = probe.getExtension('WEBGL_debug_renderer_info');
      const param = ext ? ext.UNMASKED_RENDERER_WEBGL : probe.RENDERER;
      const gpu = String(probe.getParameter(param) || '');
      probe.getExtension('WEBGL_lose_context')?.loseContext();
      isSoftwareGl = /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || 600;
    const height = container.clientHeight || 520;
    const isCompactViewport = window.innerWidth < 768;

    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2('#080A12', 0.042);

    const camera = new THREE.PerspectiveCamera(42, width / height, 0.1, 100);
    camera.position.set(0, 0.15, isCompactViewport ? 7.6 : 6.4);

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: !isSoftwareGl,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.12;
    renderer.setPixelRatio(
      isSoftwareGl ? 1 : Math.min(window.devicePixelRatio, isCompactViewport ? 1.5 : 2),
    );
    renderer.setSize(width, height);
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    // Procedural Studio Environment Map (RoomEnvironment)
    const pmremGenerator = new THREE.PMREMGenerator(renderer);
    const roomEnv = new RoomEnvironment();
    const envTarget = pmremGenerator.fromScene(roomEnv, 0.04);
    scene.environment = envTarget.texture;
    roomEnv.dispose();
    pmremGenerator.dispose();

    // 3-Point Studio Lighting + Electric Blue / Purple Accents
    const hemiLight = new THREE.HemisphereLight(0xa78bfa, 0x080a12, 0.85);
    scene.add(hemiLight);

    const keyLight = new THREE.DirectionalLight(0xf8fafc, 1.8);
    keyLight.position.set(5, 6, 5);
    scene.add(keyLight);

    const indigoPoint = new THREE.PointLight(0x6366f1, 18, 22, 1.8);
    indigoPoint.position.set(-3.4, 2.2, 3.2);
    scene.add(indigoPoint);

    const cobaltPoint = new THREE.PointLight(0x3b82f6, 15, 22, 1.8);
    cobaltPoint.position.set(3.5, -2.0, 2.4);
    scene.add(cobaltPoint);

    const violetRim = new THREE.PointLight(0xa78bfa, 12, 18, 1.8);
    violetRim.position.set(0, 3.2, -3.6);
    scene.add(violetRim);

    // Track disposable resources
    const geometries: THREE.BufferGeometry[] = [];
    const materials: THREE.Material[] = [];

    // 1. Composite Hero Kinetic Sculpture (THREE.Group)
    const sculpture = new THREE.Group();
    scene.add(sculpture);

    // Part A: Faceted Obsidian-Indigo Crystal Core
    const coreGeo = new THREE.IcosahedronGeometry(1.06, 2);
    geometries.push(coreGeo);
    const coreMat = new THREE.MeshPhysicalMaterial({
      color: 0x151b30,
      metalness: 0.42,
      roughness: 0.14,
      clearcoat: 1.0,
      clearcoatRoughness: 0.08,
      iridescence: 0.85,
      iridescenceIOR: 1.38,
      emissive: new THREE.Color(0x312e81),
      emissiveIntensity: 0.42,
    });
    materials.push(coreMat);
    const coreMesh = new THREE.Mesh(coreGeo, coreMat);
    sculpture.add(coreMesh);

    // Part B: Procedural Displaced Outer Geodesic Cage (onBeforeCompile)
    const shellGeo = new THREE.IcosahedronGeometry(1.36, 3);
    geometries.push(shellGeo);
    const shellUniforms = { uTime: { value: 0 } };
    const shellMat = new THREE.MeshStandardMaterial({
      color: 0x6366f1,
      emissive: new THREE.Color(0x3b82f6),
      emissiveIntensity: 0.45,
      metalness: 0.75,
      roughness: 0.25,
      wireframe: true,
      transparent: true,
      opacity: 0.48,
    });
    shellMat.onBeforeCompile = (shader) => {
      shader.uniforms.uTime = shellUniforms.uTime;
      shader.vertexShader = `uniform float uTime;\n` + shader.vertexShader;
      shader.vertexShader = shader.vertexShader.replace(
        '#include <begin_vertex>',
        `#include <begin_vertex>
         float wave = sin(position.x * 2.4 + uTime * 1.4) * cos(position.y * 2.4 - uTime * 1.1) * 0.055;
         transformed += normal * wave;`,
      );
    };
    materials.push(shellMat);
    const shellMesh = new THREE.Mesh(shellGeo, shellMat);
    sculpture.add(shellMesh);

    // Part C: Three Tilted Precision Gyroscopic Rings
    const ringConfigs = [
      { radius: 1.85, tube: 0.022, color: 0x6366f1, metalness: 0.9, roughness: 0.18, tilt: [0.45, 0.25, 0] },
      { radius: 2.15, tube: 0.016, color: 0x3b82f6, metalness: 0.72, roughness: 0.42, tilt: [-0.62, 0.48, 0.3] },
      { radius: 2.42, tube: 0.012, color: 0xa78bfa, metalness: 0.85, roughness: 0.22, tilt: [1.05, -0.35, 0.5] },
    ] as const;

    const ringMeshes: THREE.Mesh[] = [];
    ringConfigs.forEach((cfg) => {
      const rGeo = new THREE.TorusGeometry(cfg.radius, cfg.tube, 18, 96);
      geometries.push(rGeo);
      const rMat = new THREE.MeshStandardMaterial({
        color: cfg.color,
        metalness: cfg.metalness,
        roughness: cfg.roughness,
        emissive: new THREE.Color(cfg.color),
        emissiveIntensity: 0.22,
      });
      materials.push(rMat);
      const rMesh = new THREE.Mesh(rGeo, rMat);
      rMesh.rotation.set(cfg.tilt[0], cfg.tilt[1], cfg.tilt[2]);
      sculpture.add(rMesh);
      ringMeshes.push(rMesh);
    });

    // Part D: Floating Satellite Polyhedra (Accent Silhouettes)
    const satOctaGeo = new THREE.OctahedronGeometry(0.14, 0);
    const satBoxGeo = new THREE.BoxGeometry(0.18, 0.18, 0.18);
    geometries.push(satOctaGeo, satBoxGeo);

    const satMatA = new THREE.MeshPhysicalMaterial({
      color: 0xa78bfa,
      metalness: 0.85,
      roughness: 0.16,
      clearcoat: 0.8,
      emissive: new THREE.Color(0x6366f1),
      emissiveIntensity: 0.25,
    });
    const satMatB = new THREE.MeshStandardMaterial({
      color: 0x3b82f6,
      metalness: 0.65,
      roughness: 0.4,
      emissive: new THREE.Color(0x1d4ed8),
      emissiveIntensity: 0.25,
    });
    materials.push(satMatA, satMatB);

    const satellites: { mesh: THREE.Mesh; radius: number; speed: number; offset: number; yAmp: number }[] = [];
    const satCount = 5;
    for (let i = 0; i < satCount; i++) {
      const mesh = new THREE.Mesh(i % 2 === 0 ? satOctaGeo : satBoxGeo, i % 2 === 0 ? satMatA : satMatB);
      sculpture.add(mesh);
      satellites.push({
        mesh,
        radius: 1.9 + (i % 3) * 0.28,
        speed: 0.32 + i * 0.08,
        offset: (i * Math.PI * 2) / satCount,
        yAmp: 0.45 + (i % 2) * 0.35,
      });
    }

    // 2. Instanced Spatial Particle Lattice
    const particleCount = isCompactViewport ? 56 : 110;
    const particleGeo = new THREE.OctahedronGeometry(0.032, 0);
    geometries.push(particleGeo);
    const particleMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      roughness: 0.35,
      metalness: 0.6,
      emissive: new THREE.Color(0x6366f1),
      emissiveIntensity: 0.35,
    });
    materials.push(particleMat);

    const particles = new THREE.InstancedMesh(particleGeo, particleMat, particleCount);
    particles.frustumCulled = false;

    const palette = [0x6366f1, 0x3b82f6, 0xa78bfa, 0x94a3b8];
    const particleMeta: ParticleMeta[] = [];

    for (let i = 0; i < particleCount; i++) {
      const radius = 2.7 + ((i * 73) % 100) * 0.025;
      const theta = ((i * 137.5) % 360) * (Math.PI / 180);
      const phi = Math.acos(1 - (2 * (i + 0.5)) / particleCount);
      const scale = 0.65 + ((i * 29) % 10) * 0.07;

      particleMeta.push({
        radius,
        theta,
        phi,
        speed: 0.04 + (i % 5) * 0.015,
        scale,
        phase: i * 0.4,
      });

      _dummyObj.position.set(
        radius * Math.sin(phi) * Math.cos(theta),
        radius * Math.cos(phi) * 0.72,
        radius * Math.sin(phi) * Math.sin(theta) - 0.6,
      );
      _dummyObj.scale.setScalar(scale);
      _dummyObj.updateMatrix();
      particles.setMatrixAt(i, _dummyObj.matrix);

      _tempColor.setHex(palette[i % palette.length]);
      particles.setColorAt(i, _tempColor);
    }
    particles.instanceMatrix.needsUpdate = true;
    if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
    particles.computeBoundingSphere();
    scene.add(particles);

    // Pre-warm shaders when hardware WebGL is active
    if (!isSoftwareGl) {
      renderer.compile(scene, camera);
    }

    // Pointer parallax state
    const pointerTarget = { x: 0, y: 0 };
    const pointerCurrent = { x: 0, y: 0 };

    const onPointerMove = (e: PointerEvent) => {
      if (reducedMotion || e.pointerType !== 'mouse') return;
      pointerTarget.x = (e.clientX / window.innerWidth) * 2 - 1;
      pointerTarget.y = -(e.clientY / window.innerHeight) * 2 + 1;
    };
    window.addEventListener('pointermove', onPointerMove, { passive: true });

    // Handle Resize
    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 600;
      const h = container.clientHeight || 520;
      camera.aspect = w / h;
      camera.position.z = window.innerWidth < 768 ? 7.6 : 6.4;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };
    window.addEventListener('resize', onResize);

    // WebGL Context Loss Guard
    const onContextLost = (event: Event) => {
      event.preventDefault();
    };
    const onContextRestored = () => {
      renderer.render(scene, camera);
    };
    renderer.domElement.addEventListener('webglcontextlost', onContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', onContextRestored);

    // Animation / Paced Software WebGL Loop
    let frameId = 0;
    let disposed = false;
    const clock = new THREE.Clock();

    function afterDraw(cb: () => void) {
      if (disposed) return;
      const gl = renderer.getContext() as WebGL2RenderingContext;
      if (gl && typeof gl.fenceSync === 'function') {
        const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
        gl.flush();
        const poll = () => {
          if (disposed) {
            if (sync) gl.deleteSync(sync);
            return;
          }
          const state = sync ? gl.getSyncParameter(sync, gl.SYNC_STATUS) : gl.SIGNALED;
          if (state === gl.UNSIGNALED) {
            frameId = window.setTimeout(poll, 5);
          } else {
            if (sync) gl.deleteSync(sync);
            frameId = window.setTimeout(cb, 80);
          }
        };
        frameId = window.setTimeout(poll, 5);
      } else {
        frameId = window.setTimeout(cb, 80);
      }
    }

    const updateScene = (elapsed: number, delta: number) => {
      shellUniforms.uTime.value = elapsed;

      // Damped mouse response
      pointerCurrent.x = THREE.MathUtils.damp(pointerCurrent.x, pointerTarget.x, 3.6, delta);
      pointerCurrent.y = THREE.MathUtils.damp(pointerCurrent.y, pointerTarget.y, 3.6, delta);

      sculpture.rotation.y = elapsed * 0.22 + pointerCurrent.x * 0.35;
      sculpture.rotation.x = Math.sin(elapsed * 0.45) * 0.08 + pointerCurrent.y * 0.22;
      sculpture.position.y = Math.sin(elapsed * 0.8) * 0.08;

      coreMesh.rotation.y = -elapsed * 0.16;
      coreMesh.rotation.z = elapsed * 0.11;

      ringMeshes[0].rotation.z = elapsed * 0.28;
      ringMeshes[1].rotation.x = -0.62 + elapsed * 0.2;
      ringMeshes[2].rotation.y = -0.35 - elapsed * 0.24;

      for (let i = 0; i < satellites.length; i++) {
        const s = satellites[i];
        const angle = elapsed * s.speed + s.offset;
        s.mesh.position.set(
          Math.cos(angle) * s.radius,
          Math.sin(angle * 1.3) * s.yAmp,
          Math.sin(angle) * s.radius,
        );
        s.mesh.rotation.x = elapsed * 0.7 + i;
        s.mesh.rotation.y = elapsed * 0.5 + i;
      }

      // Smooth camera drift
      camera.position.x = THREE.MathUtils.damp(camera.position.x, pointerCurrent.x * 0.45, 2.8, delta);
      camera.position.y = THREE.MathUtils.damp(camera.position.y, 0.15 + pointerCurrent.y * 0.3, 2.8, delta);
      camera.lookAt(0, 0, 0);

      // Gentle orbital particle motion (skip per-frame matrix rebuild when software WebGL + slow)
      for (let i = 0; i < particleCount; i++) {
        const p = particleMeta[i];
        const t = elapsed * p.speed + p.theta;
        _dummyObj.position.set(
          p.radius * Math.sin(p.phi) * Math.cos(t),
          p.radius * Math.cos(p.phi) * 0.72 + Math.sin(elapsed * 0.7 + p.phase) * 0.06,
          p.radius * Math.sin(p.phi) * Math.sin(t) - 0.6,
        );
        _dummyObj.rotation.set(elapsed * 0.4 + p.phase, elapsed * 0.3, 0);
        _dummyObj.scale.setScalar(p.scale);
        _dummyObj.updateMatrix();
        particles.setMatrixAt(i, _dummyObj.matrix);
      }
      particles.instanceMatrix.needsUpdate = true;
    };

    if (reducedMotion) {
      updateScene(1.2, 0.016);
      renderer.render(scene, camera);
    } else {
      const tick = () => {
        if (disposed) return;
        const delta = Math.min(clock.getDelta(), 0.05);
        const elapsed = clock.getElapsedTime();
        updateScene(elapsed, delta);
        renderer.render(scene, camera);
        if (isSoftwareGl) {
          afterDraw(tick);
        } else {
          frameId = requestAnimationFrame(tick);
        }
      };
      tick();
    }

    return () => {
      disposed = true;
      cancelAnimationFrame(frameId);
      clearTimeout(frameId);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('resize', onResize);
      renderer.domElement.removeEventListener('webglcontextlost', onContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', onContextRestored);

      geometries.forEach((g) => g.dispose());
      materials.forEach((m) => m.dispose());
      envTarget.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [reducedMotion]);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="w-full h-full flex items-center justify-center relative overflow-hidden"
      >
        <div className="w-72 h-72 rounded-full bg-gradient-to-br from-[#6366F1]/25 via-[#3B82F6]/15 to-[#A78BFA]/20 border border-[#6366F1]/30 blur-[1px]" />
      </div>
    );
  }

  return (
    <div
      ref={mountRef}
      aria-label="Interactive 3D geometric orb visualization"
      className="w-full h-full relative"
    />
  );
};

export default HeroScene;

import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';

interface HeroCanvasProps {
  reducedMotion: boolean;
  isDark: boolean;
}

interface FloaterItem {
  mesh: THREE.Mesh;
  baseX: number;
  baseY: number;
  baseZ: number;
  speed: number;
  rotSpeed: number;
}

export function HeroCanvas({ reducedMotion, isDark }: HeroCanvasProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [webglUnavailable, setWebglUnavailable] = useState(false);
  const reducedMotionRef = useRef(reducedMotion);

  useEffect(() => {
    reducedMotionRef.current = reducedMotion;
  }, [reducedMotion]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true, powerPreference: 'high-performance' });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 24;

    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
    renderer.domElement.style.display = 'block';
    renderer.domElement.style.width = '100%';
    renderer.domElement.style.height = '100%';
    container.appendChild(renderer.domElement);

    const handleContextLost = (e: Event) => {
      e.preventDefault();
      setWebglUnavailable(true);
    };
    const handleContextRestored = () => {
      setWebglUnavailable(false);
    };
    renderer.domElement.addEventListener('webglcontextlost', handleContextLost);
    renderer.domElement.addEventListener('webglcontextrestored', handleContextRestored);

    // Lighting (three-point crimson studio rig)
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.6 : 0.85);
    scene.add(ambientLight);

    const pointLightCrimson = new THREE.PointLight(0xe63946, 3.5, 45);
    pointLightCrimson.position.set(8, 10, 12);
    scene.add(pointLightCrimson);

    const rimLight = new THREE.PointLight(0x8b0d1a, 2.8, 35);
    rimLight.position.set(-10, -8, 8);
    scene.add(rimLight);

    const keyLight = new THREE.DirectionalLight(0xf5f2ed, 1.2);
    keyLight.position.set(0, 15, 15);
    scene.add(keyLight);

    // Procedural DIGIT 'D' monogram group
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    const outerMaterial = new THREE.MeshPhongMaterial({
      color: 0x8b0d1a,
      emissive: 0x3d0007,
      specular: 0xe63946,
      shininess: 90,
    });

    const innerMaterial = new THREE.MeshPhongMaterial({
      color: 0xe63946,
      emissive: 0x660a14,
      specular: 0xffffff,
      shininess: 120,
    });

    const coreMaterial = new THREE.MeshPhongMaterial({
      color: 0xf5f2ed,
      emissive: 0xe63946,
      specular: 0xffffff,
      shininess: 100,
    });

    const curve1 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-3.5, -4.5, 0),
        new THREE.Vector3(-3.5, 4.5, 0),
        new THREE.Vector3(1.5, 4.5, 1.0),
        new THREE.Vector3(4.8, 0, 0.5),
        new THREE.Vector3(1.5, -4.5, -0.8),
        new THREE.Vector3(-3.5, -4.5, 0),
      ],
      true
    );
    const geom1 = new THREE.TubeGeometry(curve1, 80, 0.55, 16, true);
    const mesh1 = new THREE.Mesh(geom1, outerMaterial);
    emblemGroup.add(mesh1);

    const curve2 = new THREE.CatmullRomCurve3(
      [
        new THREE.Vector3(-1.8, -2.8, 0.4),
        new THREE.Vector3(-1.8, 2.8, 0.4),
        new THREE.Vector3(1.2, 2.8, -0.4),
        new THREE.Vector3(2.8, 0, 0.2),
        new THREE.Vector3(1.2, -2.8, 0.5),
        new THREE.Vector3(-1.8, -2.8, 0.4),
      ],
      true
    );
    const geom2 = new THREE.TubeGeometry(curve2, 70, 0.38, 14, true);
    const mesh2 = new THREE.Mesh(geom2, innerMaterial);
    emblemGroup.add(mesh2);

    const coreGeom = new THREE.SphereGeometry(0.85, 32, 32);
    const coreMesh = new THREE.Mesh(coreGeom, coreMaterial);
    coreMesh.position.set(0.6, 0, 0);
    emblemGroup.add(coreMesh);

    // Floating ambient polyhedral geometries
    const floaters: FloaterItem[] = [];
    const floaterGeoms: THREE.BufferGeometry[] = [
      new THREE.BoxGeometry(0.7, 0.7, 0.7),
      new THREE.TorusGeometry(0.6, 0.18, 12, 24),
      new THREE.ConeGeometry(0.5, 1.0, 16),
      new THREE.SphereGeometry(0.45, 16, 16),
    ];

    const floaterMat = new THREE.MeshPhongMaterial({
      color: isDark ? 0x1c1717 : 0x3b2c2c,
      emissive: 0x140205,
      specular: 0xe63946,
      shininess: 80,
    });

    for (let i = 0; i < 22; i++) {
      const g = floaterGeoms[i % floaterGeoms.length];
      const mesh = new THREE.Mesh(g, floaterMat);
      const zPos = -6 + Math.random() * 8;
      const xPos = (Math.random() - 0.5) * 28;
      const yPos = (Math.random() - 0.5) * 16;
      mesh.position.set(xPos, yPos, zPos);
      mesh.rotation.set(Math.random() * Math.PI, Math.random() * Math.PI, 0);
      scene.add(mesh);
      floaters.push({
        mesh,
        baseX: xPos,
        baseY: yPos,
        baseZ: zPos,
        speed: 0.4 + Math.random() * 0.8,
        rotSpeed: (Math.random() - 0.5) * 0.02,
      });
    }

    let mouseX = 0;
    let mouseY = 0;
    let targetRotX = 0;
    let targetRotY = 0;

    const onMouseMove = (event: MouseEvent) => {
      if (reducedMotionRef.current) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      mouseY = y;
      targetRotY = x * 0.45;
      targetRotX = -y * 0.35;
    };
    window.addEventListener('mousemove', onMouseMove, { passive: true });

    const resizeObserver = new ResizeObserver(() => {
      if (!container) return;
      const w = container.clientWidth || window.innerWidth;
      const h = container.clientHeight || window.innerHeight;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    });
    resizeObserver.observe(container);

    const clock = new THREE.Clock();
    let rafId = 0;

    const animate = () => {
      rafId = requestAnimationFrame(animate);
      if (!reducedMotionRef.current) {
        const elapsedTime = clock.getElapsedTime();
        emblemGroup.rotation.y += (targetRotY - emblemGroup.rotation.y) * 0.06;
        emblemGroup.rotation.x += (targetRotX - emblemGroup.rotation.x) * 0.06;
        emblemGroup.position.y = Math.sin(elapsedTime * 1.2) * 0.35;

        mesh1.rotation.z = Math.sin(elapsedTime * 0.6) * 0.08;
        mesh2.rotation.y = Math.cos(elapsedTime * 0.9) * 0.12;

        for (let i = 0; i < floaters.length; i++) {
          const f = floaters[i];
          f.mesh.position.y = f.baseY + Math.sin(elapsedTime * f.speed + i) * 0.6;
          f.mesh.position.x =
            f.baseX + Math.cos(elapsedTime * f.speed * 0.8 + i) * 0.4 + mouseX * 0.5;
          f.mesh.rotation.x += f.rotSpeed;
          f.mesh.rotation.y += f.rotSpeed;
        }
      }
      renderer.render(scene, camera);
    };
    animate();

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      geom1.dispose();
      geom2.dispose();
      coreGeom.dispose();
      floaterGeoms.forEach((g) => g.dispose());
      outerMaterial.dispose();
      innerMaterial.dispose();
      coreMaterial.dispose();
      floaterMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentElement === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [isDark]);

  if (webglUnavailable) {
    return (
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-30"
      >
        <div className="h-72 w-72 rounded-full border-4 border-[#92131e]/50 shadow-[0_0_90px_rgba(230,57,70,0.35)]" />
      </div>
    );
  }

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-auto absolute inset-0 h-full w-full bg-transparent"
    />
  );
}

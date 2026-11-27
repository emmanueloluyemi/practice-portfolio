import { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { STUDIO_LOGO } from '../data/studioData';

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

function buildLogoTextures(img: HTMLImageElement, isDark: boolean) {
  const width = 1024;
  const height = Math.max(256, Math.round((img.naturalHeight / img.naturalWidth) * width));

  const sourceCanvas = document.createElement('canvas');
  sourceCanvas.width = width;
  sourceCanvas.height = height;
  const srcCtx = sourceCanvas.getContext('2d');
  if (!srcCtx) return null;

  srcCtx.drawImage(img, 0, 0, width, height);
  const srcData = srcCtx.getImageData(0, 0, width, height);
  const pixels = srcData.data;

  // Sample background color from top-left corner
  const bgR = pixels[0];
  const bgG = pixels[1];
  const bgB = pixels[2];

  const frontCanvas = document.createElement('canvas');
  frontCanvas.width = width;
  frontCanvas.height = height;
  const frontCtx = frontCanvas.getContext('2d');

  const depthCanvas = document.createElement('canvas');
  depthCanvas.width = width;
  depthCanvas.height = height;
  const depthCtx = depthCanvas.getContext('2d');

  if (!frontCtx || !depthCtx) return null;

  const frontImg = frontCtx.createImageData(width, height);
  const depthImg = depthCtx.createImageData(width, height);

  for (let i = 0; i < pixels.length; i += 4) {
    const r = pixels[i];
    const g = pixels[i + 1];
    const b = pixels[i + 2];
    const a = pixels[i + 3];

    const dist = Math.sqrt((r - bgR) ** 2 + (g - bgG) ** 2 + (b - bgB) ** 2);

    let alpha = 255;
    if (dist < 24) {
      alpha = 0;
    } else if (dist < 62) {
      alpha = Math.round(((dist - 24) / 38) * 255);
    }
    alpha = Math.round((alpha * a) / 255);

    const isCrimson = r > g + 35 && r > b + 35;

    // Front face colors (keep crimson vivid; subtly lift pure black in dark mode for crisp edge legibility)
    if (isDark) {
      if (isCrimson) {
        frontImg.data[i] = Math.min(255, Math.round(r * 1.35));
        frontImg.data[i + 1] = Math.min(255, Math.round(g * 1.4));
        frontImg.data[i + 2] = Math.min(255, Math.round(b * 1.4));
      } else {
        frontImg.data[i] = Math.min(255, r + 34);
        frontImg.data[i + 1] = Math.min(255, g + 30);
        frontImg.data[i + 2] = Math.min(255, b + 32);
      }
    } else {
      frontImg.data[i] = r;
      frontImg.data[i + 1] = g;
      frontImg.data[i + 2] = b;
    }
    frontImg.data[i + 3] = alpha;

    // Extrusion depth slices tinted in metallic crimson/graphite
    if (isCrimson) {
      depthImg.data[i] = 165;
      depthImg.data[i + 1] = 24;
      depthImg.data[i + 2] = 38;
    } else {
      depthImg.data[i] = isDark ? 68 : 42;
      depthImg.data[i + 1] = isDark ? 36 : 36;
      depthImg.data[i + 2] = isDark ? 40 : 38;
    }
    depthImg.data[i + 3] = alpha;
  }

  frontCtx.putImageData(frontImg, 0, 0);
  depthCtx.putImageData(depthImg, 0, 0);

  // Soft crimson rim glow silhouette canvas
  const glowCanvas = document.createElement('canvas');
  glowCanvas.width = width;
  glowCanvas.height = height;
  const glowCtx = glowCanvas.getContext('2d');
  if (!glowCtx) return null;

  glowCtx.save();
  glowCtx.shadowColor = isDark ? 'rgba(255, 83, 91, 0.75)' : 'rgba(146, 19, 30, 0.35)';
  glowCtx.shadowBlur = 28;
  glowCtx.drawImage(frontCanvas, 0, 0);
  glowCtx.restore();

  const frontTexture = new THREE.CanvasTexture(frontCanvas);
  frontTexture.colorSpace = THREE.SRGBColorSpace;
  frontTexture.anisotropy = 4;

  const depthTexture = new THREE.CanvasTexture(depthCanvas);
  depthTexture.colorSpace = THREE.SRGBColorSpace;

  const glowTexture = new THREE.CanvasTexture(glowCanvas);
  glowTexture.colorSpace = THREE.SRGBColorSpace;

  return {
    frontTexture,
    depthTexture,
    glowTexture,
    aspect: width / height,
  };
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
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: 'high-performance',
      });
    } catch {
      setWebglUnavailable(true);
      return;
    }

    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || window.innerHeight;

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 1000);
    camera.position.z = 22;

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

    // Three-point crimson studio lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, isDark ? 0.95 : 1.05);
    scene.add(ambientLight);

    const pointLightCrimson = new THREE.PointLight(0xe63946, 3.2, 45);
    pointLightCrimson.position.set(8, 10, 14);
    scene.add(pointLightCrimson);

    const rimLight = new THREE.PointLight(0x8b0d1a, 2.8, 35);
    rimLight.position.set(-10, -8, 10);
    scene.add(rimLight);

    const keyLight = new THREE.DirectionalLight(0xf5f2ed, 1.2);
    keyLight.position.set(0, 14, 16);
    scene.add(keyLight);

    // Group holding the actual 3D extruded DS logo
    const emblemGroup = new THREE.Group();
    scene.add(emblemGroup);

    const disposableGeoms: THREE.BufferGeometry[] = [];
    const disposableMats: THREE.Material[] = [];
    const disposableTextures: THREE.Texture[] = [];

    let cancelled = false;
    const logoImg = new Image();
    logoImg.src = STUDIO_LOGO;

    logoImg.onload = () => {
      if (cancelled) return;
      const built = buildLogoTextures(logoImg, isDark);
      if (!built) return;

      const { frontTexture, depthTexture, glowTexture, aspect } = built;
      disposableTextures.push(frontTexture, depthTexture, glowTexture);

      const logoWidth = 14.5;
      const logoHeight = logoWidth / aspect;

      const planeGeom = new THREE.PlaneGeometry(logoWidth, logoHeight);
      disposableGeoms.push(planeGeom);

      // Soft crimson rim glow backdrop layer
      const glowMat = new THREE.MeshBasicMaterial({
        map: glowTexture,
        transparent: true,
        opacity: isDark ? 0.85 : 0.45,
        depthWrite: false,
        side: THREE.DoubleSide,
      });
      disposableMats.push(glowMat);
      const glowMesh = new THREE.Mesh(planeGeom, glowMat);
      glowMesh.position.z = -0.62;
      emblemGroup.add(glowMesh);

      // Stacked 3D extrusion layers for true dimensional depth
      const depthMat = new THREE.MeshStandardMaterial({
        map: depthTexture,
        transparent: true,
        alphaTest: 0.15,
        roughness: 0.35,
        metalness: 0.65,
        side: THREE.DoubleSide,
      });
      disposableMats.push(depthMat);

      const sliceCount = 14;
      const totalDepth = 0.56;
      for (let s = 1; s <= sliceCount; s++) {
        const sliceMesh = new THREE.Mesh(planeGeom, depthMat);
        sliceMesh.position.z = -(s / sliceCount) * totalDepth;
        emblemGroup.add(sliceMesh);
      }

      // Crisp front face of the actual DS logo
      const frontMat = new THREE.MeshStandardMaterial({
        map: frontTexture,
        transparent: true,
        alphaTest: 0.1,
        roughness: 0.25,
        metalness: 0.35,
        side: THREE.DoubleSide,
      });
      disposableMats.push(frontMat);

      const frontMesh = new THREE.Mesh(planeGeom, frontMat);
      frontMesh.position.z = 0.02;
      emblemGroup.add(frontMesh);

      // Clean back face so full 3D rotation looks finished from behind
      const backMesh = new THREE.Mesh(planeGeom, frontMat);
      backMesh.position.z = -totalDepth - 0.02;
      emblemGroup.add(backMesh);
    };

    // Floating ambient polyhedral geometries around the logo
    const floaters: FloaterItem[] = [];
    const floaterGeoms: THREE.BufferGeometry[] = [
      new THREE.BoxGeometry(0.65, 0.65, 0.65),
      new THREE.TorusGeometry(0.55, 0.16, 12, 24),
      new THREE.ConeGeometry(0.45, 0.9, 16),
      new THREE.SphereGeometry(0.42, 16, 16),
    ];

    const floaterMat = new THREE.MeshPhongMaterial({
      color: isDark ? 0x1c1717 : 0x3b2c2c,
      emissive: 0x140205,
      specular: 0xe63946,
      shininess: 80,
    });

    for (let i = 0; i < 20; i++) {
      const g = floaterGeoms[i % floaterGeoms.length];
      const mesh = new THREE.Mesh(g, floaterMat);
      const zPos = -7 + Math.random() * 8;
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
    let targetRotX = 0;
    let targetRotY = 0;

    const onMouseMove = (event: MouseEvent) => {
      if (reducedMotionRef.current) return;
      const rect = container.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = ((event.clientX - rect.left) / rect.width) * 2 - 1;
      const y = -(((event.clientY - rect.top) / rect.height) * 2 - 1);
      mouseX = x;
      targetRotY = x * 0.48;
      targetRotX = -y * 0.3;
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
        const idleYaw = Math.sin(elapsedTime * 0.6) * 0.24;
        const idlePitch = Math.cos(elapsedTime * 0.45) * 0.07;

        emblemGroup.rotation.y += (targetRotY + idleYaw - emblemGroup.rotation.y) * 0.06;
        emblemGroup.rotation.x += (targetRotX + idlePitch - emblemGroup.rotation.x) * 0.06;
        emblemGroup.position.y = Math.sin(elapsedTime * 1.15) * 0.4;
        const pulseScale = 1 + Math.sin(elapsedTime * 1.4) * 0.02;
        emblemGroup.scale.set(pulseScale, pulseScale, 1);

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
      cancelled = true;
      cancelAnimationFrame(rafId);
      window.removeEventListener('mousemove', onMouseMove);
      resizeObserver.disconnect();
      renderer.domElement.removeEventListener('webglcontextlost', handleContextLost);
      renderer.domElement.removeEventListener('webglcontextrestored', handleContextRestored);

      disposableGeoms.forEach((g) => g.dispose());
      disposableMats.forEach((m) => m.dispose());
      disposableTextures.forEach((t) => t.dispose());
      floaterGeoms.forEach((g) => g.dispose());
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
        className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-20"
      >
        <img
          src={STUDIO_LOGO}
          alt=""
          className="max-h-64 w-auto rounded-2xl object-contain"
        />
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

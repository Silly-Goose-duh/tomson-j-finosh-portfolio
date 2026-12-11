import * as THREE from 'three';

export interface HeroSceneHandle {
  destroy: () => void;
}

/**
 * A restrained WebGL layer for the hero: a quiet particle shell and three
 * wireframe orbits representing engineering, building and strategy.
 * This module is dynamically imported so `three` never blocks first paint.
 */
export function mountHeroScene(container: HTMLElement): HeroSceneHandle {
  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(42, 1, 0.1, 100);
  camera.position.set(0, 0, 7.2);

  const renderer = new THREE.WebGLRenderer({
    alpha: true,
    antialias: true,
    powerPreference: 'low-power',
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.setClearColor(0x000000, 0);
  renderer.domElement.className = 'hero-canvas';
  renderer.domElement.setAttribute('aria-hidden', 'true');
  container.appendChild(renderer.domElement);

  const group = new THREE.Group();
  scene.add(group);

  const cream = new THREE.Color(0xe3e0b4);

  const particleCount = 420;
  const positions = new Float32Array(particleCount * 3);
  for (let i = 0; i < particleCount; i += 1) {
    const radius = 2.1 + Math.random() * 1.7;
    const theta = Math.random() * Math.PI * 2;
    const phi = Math.acos(2 * Math.random() - 1);
    positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
    positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta);
    positions[i * 3 + 2] = radius * Math.cos(phi);
  }
  const particleGeometry = new THREE.BufferGeometry();
  particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
  const particleMaterial = new THREE.PointsMaterial({
    color: cream,
    size: 0.022,
    transparent: true,
    opacity: 0.65,
    depthWrite: false,
  });
  const particles = new THREE.Points(particleGeometry, particleMaterial);
  group.add(particles);

  const ringMaterial = new THREE.MeshBasicMaterial({
    color: cream,
    wireframe: true,
    transparent: true,
    opacity: 0.2,
    depthWrite: false,
  });
  const rings: THREE.Mesh[] = [];
  const tilts: [number, number, number][] = [
    [0.35, 0.1, 0],
    [1.2, 0.5, 0.6],
    [-0.6, 0.9, -0.4],
  ];
  tilts.forEach(([x, y, z]) => {
    const geometry = new THREE.TorusGeometry(2.15, 0.012, 6, 128);
    const ring = new THREE.Mesh(geometry, ringMaterial);
    ring.rotation.set(x, y, z);
    rings.push(ring);
    group.add(ring);
  });

  const coreGeometry = new THREE.IcosahedronGeometry(1.05, 1);
  const coreMaterial = new THREE.MeshBasicMaterial({
    color: cream,
    wireframe: true,
    transparent: true,
    opacity: 0.12,
    depthWrite: false,
  });
  const core = new THREE.Mesh(coreGeometry, coreMaterial);
  group.add(core);

  const target = { x: 0, y: 0 };
  const onPointer = (event: PointerEvent) => {
    target.x = (event.clientX / window.innerWidth - 0.5) * 0.5;
    target.y = (event.clientY / window.innerHeight - 0.5) * 0.35;
  };
  window.addEventListener('pointermove', onPointer, { passive: true });

  let width = container.clientWidth || 1;
  let height = container.clientHeight || 1;
  const resize = () => {
    width = container.clientWidth || 1;
    height = container.clientHeight || 1;
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
    renderer.setSize(width, height, false);
  };
  resize();
  const observer = new ResizeObserver(resize);
  observer.observe(container);

  let frame = 0;
  let hidden = document.hidden;
  const onVisibility = () => { hidden = document.hidden; };
  document.addEventListener('visibilitychange', onVisibility);

  const clock = new THREE.Clock();
  const animate = () => {
    frame = requestAnimationFrame(animate);
    if (hidden) return;
    const elapsed = clock.getElapsedTime();
    group.rotation.y += (target.x - group.rotation.y) * 0.035;
    group.rotation.x += (target.y - group.rotation.x) * 0.035;
    particles.rotation.y = elapsed * 0.018;
    core.rotation.y = -elapsed * 0.06;
    core.rotation.z = elapsed * 0.03;
    rings.forEach((ring, index) => {
      ring.rotation.z += 0.0012 + index * 0.0004;
    });
    renderer.render(scene, camera);
  };
  animate();

  return {
    destroy: () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('pointermove', onPointer);
      document.removeEventListener('visibilitychange', onVisibility);
      observer.disconnect();
      particleGeometry.dispose();
      particleMaterial.dispose();
      ringMaterial.dispose();
      rings.forEach((ring) => ring.geometry.dispose());
      coreGeometry.dispose();
      coreMaterial.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}

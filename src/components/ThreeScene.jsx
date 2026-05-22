import { useEffect, useRef } from "react";
import * as THREE from "three";

export default function ThreeScene() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x020617);

    const camera = new THREE.PerspectiveCamera(45, canvas.clientWidth / canvas.clientHeight, 0.1, 1000);
    camera.position.set(0, 0, 6);

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.setSize(canvas.clientWidth, canvas.clientHeight, false);
    renderer.setClearColor(0x020617, 0);

    const ambientLight = new THREE.AmbientLight(0xffffff, 0.35);
    scene.add(ambientLight);

    const hemiLight = new THREE.HemisphereLight(0x3b82f6, 0x020617, 0.4);
    scene.add(hemiLight);

    const pointLight = new THREE.PointLight(0x7c3aed, 1.2, 12);
    pointLight.position.set(4, 4, 4);
    scene.add(pointLight);

    const pointLight2 = new THREE.PointLight(0x2dd4bf, 0.9, 12);
    pointLight2.position.set(-4, -2, 3);
    scene.add(pointLight2);

    const knotGeometry = new THREE.TorusKnotGeometry(1.2, 0.35, 128, 24);
    const knotMaterial = new THREE.MeshStandardMaterial({
      color: 0x38bdf8,
      emissive: 0x0f172a,
      metalness: 0.45,
      roughness: 0.2,
      emissiveIntensity: 0.65,
    });
    const knot = new THREE.Mesh(knotGeometry, knotMaterial);
    scene.add(knot);

    const orbGeometry = new THREE.IcosahedronGeometry(0.58, 3);
    const orbMaterial = new THREE.MeshStandardMaterial({
      color: 0x8b5cf6,
      emissive: 0x4338ca,
      metalness: 0.85,
      roughness: 0.18,
      emissiveIntensity: 0.9,
    });
    const orb = new THREE.Mesh(orbGeometry, orbMaterial);
    orb.position.set(1.6, 0.8, 0);
    scene.add(orb);

    const ringGeometry = new THREE.TorusGeometry(2.2, 0.02, 16, 140);
    const ringMaterial = new THREE.LineBasicMaterial({ color: 0x38bdf8, transparent: true, opacity: 0.22 });
    const ring = new THREE.LineSegments(new THREE.WireframeGeometry(ringGeometry), ringMaterial);
    ring.rotation.x = Math.PI * 0.5;
    scene.add(ring);

    let frameId;
    let elapsed = 0;

    const animate = () => {
      elapsed += 0.016;
      knot.rotation.x += 0.01;
      knot.rotation.y += 0.013;
      orb.rotation.y += 0.008;
      orb.rotation.x += 0.006;
      ring.rotation.z += 0.002;
      orbMaterial.emissiveIntensity = 0.8 + Math.sin(elapsed * 0.8) * 0.2;
      renderer.render(scene, camera);
      frameId = requestAnimationFrame(animate);
    };

    const handleResize = () => {
      const width = canvas.clientWidth;
      const height = canvas.clientHeight;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.setSize(width, height, false);
      renderer.setPixelRatio(window.devicePixelRatio);
    };

    window.addEventListener("resize", handleResize);
    animate();

    return () => {
      window.removeEventListener("resize", handleResize);
      cancelAnimationFrame(frameId);
      scene.remove(knot);
      scene.remove(orb);
      scene.remove(ring);
      knotGeometry.dispose();
      knotMaterial.dispose();
      orbGeometry.dispose();
      orbMaterial.dispose();
      ringGeometry.dispose();
      renderer.dispose();
    };
  }, []);

  return <canvas ref={canvasRef} className="h-full w-full block" />;
}

import * as THREE from "three";

const canvas = document.getElementById("architecture-scene");
const host = canvas?.parentElement;
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (canvas && host && !reducedMotion) {
  try {
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, 1, 0.1, 30);
    camera.position.z = 5.4;

    const renderer = new THREE.WebGLRenderer({ canvas, alpha: true, antialias: true });
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.5));
    renderer.setClearColor(0x050608, 0);

    const structure = new THREE.Group();
    scene.add(structure);

    const coreGeometry = new THREE.IcosahedronGeometry(1.25, 1);
    const coreMaterial = new THREE.MeshBasicMaterial({
      color: 0x244b70,
      wireframe: true,
      transparent: true,
      opacity: 0.28
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    structure.add(core);

    const points = [];
    const count = 18;
    const radius = 1.42;
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < count; i++) {
      const y = 1 - (i / (count - 1)) * 2;
      const ring = Math.sqrt(1 - y * y);
      const angle = goldenAngle * i;
      points.push(new THREE.Vector3(Math.cos(angle) * ring * radius, y * radius, Math.sin(angle) * ring * radius));
    }

    const nodeGeometry = new THREE.BufferGeometry().setFromPoints(points);
    const nodeMaterial = new THREE.PointsMaterial({
      color: 0x8dbef2,
      size: 0.055,
      transparent: true,
      opacity: 0.66,
      sizeAttenuation: true
    });
    structure.add(new THREE.Points(nodeGeometry, nodeMaterial));

    const linePositions = [];
    points.forEach((point, index) => {
      points.slice(index + 1).forEach(other => {
        if (point.distanceTo(other) < 1.15) {
          linePositions.push(point.x, point.y, point.z, other.x, other.y, other.z);
        }
      });
    });
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute("position", new THREE.Float32BufferAttribute(linePositions, 3));
    const lineMaterial = new THREE.LineBasicMaterial({ color: 0x315779, transparent: true, opacity: 0.13 });
    structure.add(new THREE.LineSegments(lineGeometry, lineMaterial));

    const anchorGeometry = new THREE.SphereGeometry(0.075, 12, 12);
    const anchorMaterial = new THREE.MeshBasicMaterial({ color: 0x8dbef2 });
    const anchor = new THREE.Mesh(anchorGeometry, anchorMaterial);
    anchor.position.set(0, 0, 0);
    structure.add(anchor);

    const target = { x: 0, y: 0 };
    const pointer = { x: 0, y: 0 };
    host.addEventListener("pointermove", event => {
      const rect = host.getBoundingClientRect();
      pointer.x = ((event.clientX - rect.left) / rect.width - 0.5) * 0.24;
      pointer.y = ((event.clientY - rect.top) / rect.height - 0.5) * 0.18;
    }, { passive: true });
    host.addEventListener("pointerleave", () => { pointer.x = 0; pointer.y = 0; }, { passive: true });

    const resize = () => {
      const width = Math.max(1, host.clientWidth);
      const height = Math.max(1, host.clientHeight);
      renderer.setSize(width, height, false);
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
    };
    const resizeObserver = new ResizeObserver(resize);
    resizeObserver.observe(host);
    resize();

    let frame = 0;
    let previous = 0;
    const render = time => {
      frame = requestAnimationFrame(render);
      const delta = Math.min((time - previous) / 1000 || 0, 0.04);
      previous = time;
      target.x += (pointer.y - target.x) * 0.035;
      target.y += (pointer.x - target.y) * 0.035;
      structure.rotation.x += (target.x - structure.rotation.x) * 0.025;
      structure.rotation.y += delta * 0.075 + (target.y - (structure.rotation.y % (Math.PI * 2))) * 0.006;
      core.rotation.z -= delta * 0.025;
      renderer.render(scene, camera);
    };
    frame = requestAnimationFrame(render);

    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { cancelAnimationFrame(frame); frame = 0; }
      else if (!frame) frame = requestAnimationFrame(render);
    });
  } catch (error) {
    canvas.hidden = true;
    console.warn("A cena 3D não pôde ser inicializada neste navegador.", error);
  }
}

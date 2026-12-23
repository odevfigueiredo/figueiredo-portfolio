import * as THREE from 'three';

export function mountPlanet(mount, nodes, reducedMotion) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0.25, 7.8);

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const root = new THREE.Group();
  root.rotation.set(-0.04, -0.25, -0.075);
  scene.add(root);

  scene.add(new THREE.AmbientLight(0xffffff, 1.12));

  const roseLight = new THREE.PointLight(0xff3320, 15, 12);
  roseLight.position.set(-2.6, 2.1, 3.5);
  scene.add(roseLight);

  const rimLight = new THREE.PointLight(0xffaa84, 9, 12);
  rimLight.position.set(3.4, -0.8, 4.4);
  scene.add(rimLight);

  const topLight = new THREE.PointLight(0xff5944, 9, 10);
  topLight.position.set(0.2, 2.9, 1.5);
  scene.add(topLight);

  const planet = new THREE.Mesh(
    new THREE.SphereGeometry(1.12, 96, 96),
    new THREE.MeshPhysicalMaterial({
      map: createPlanetTexture(),
      color: 0xffffff,
      emissive: 0x470703,
      emissiveIntensity: 0.5,
      metalness: 0.16,
      roughness: 0.34,
      clearcoat: 0.75,
    }),
  );
  root.add(planet);

  const atmosphere = new THREE.Mesh(
    new THREE.SphereGeometry(1.3, 96, 96),
    new THREE.MeshBasicMaterial({
      color: 0xff2c1c,
      transparent: true,
      opacity: 0.16,
      blending: THREE.AdditiveBlending,
      side: THREE.BackSide,
      depthWrite: false,
    }),
  );
  root.add(atmosphere);

  const ringTilt = -Math.PI / 2.76;
  const ringBaseTurn = -0.14;
  const ring = new THREE.Mesh(
    new THREE.RingGeometry(1.38, 2.54, 256),
    new THREE.MeshBasicMaterial({
      map: createSaturnRingTexture(),
      transparent: true,
      opacity: 0.92,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  // Map the texture along the radius so the luminous bands follow the ring.
  const { position, uv } = ring.geometry.attributes;
  for (let i = 0; i < position.count; i++) {
    const radius = Math.hypot(position.getX(i), position.getY(i));
    uv.setXY(i, radius > 1.96 ? 1 : 0, 0.5);
  }
  ring.rotation.set(ringTilt, 0, ringBaseTurn);
  ring.renderOrder = 1;
  root.add(ring);

  const ringGlow = new THREE.Mesh(
    new THREE.TorusGeometry(1.96, 0.018, 12, 240),
    new THREE.MeshBasicMaterial({
      color: 0xff9687,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  ringGlow.rotation.copy(ring.rotation);
  ringGlow.renderOrder = 2;
  root.add(ringGlow);

  const outerRim = new THREE.Mesh(
    new THREE.TorusGeometry(2.49, 0.007, 8, 240),
    new THREE.MeshBasicMaterial({ color: 0xff533c, transparent: true, opacity: 0.84 }),
  );
  outerRim.rotation.copy(ring.rotation);
  root.add(outerRim);

  const starGeometry = new THREE.BufferGeometry();
  const starPositions = new Float32Array(240 * 3);
  for (let index = 0; index < 240; index += 1) {
    starPositions[index * 3] = (Math.random() - 0.5) * 9;
    starPositions[index * 3 + 1] = (Math.random() - 0.5) * 6;
    starPositions[index * 3 + 2] = -2 - Math.random() * 5;
  }
  starGeometry.setAttribute('position', new THREE.BufferAttribute(starPositions, 3));
  const starField = new THREE.Points(
    starGeometry,
    new THREE.PointsMaterial({
      color: 0xffb9b0,
      size: 0.018,
      transparent: true,
      opacity: 0.62,
      blending: THREE.AdditiveBlending,
      depthWrite: false,
    }),
  );
  scene.add(starField);


  const point = new THREE.Vector3();
  let width, height, frameId, previous;
  let elapsed = 0;
  let visible = true;
  let lost = false;

  function draw() {
    planet.rotation.y = elapsed * 0.24;
    atmosphere.rotation.y = elapsed * 0.1;
    starField.rotation.z = elapsed * 0.018;
    ring.rotation.z = ringBaseTurn + elapsed * 0.055;
    ringGlow.rotation.z = ring.rotation.z;
    root.rotation.y = -0.25 + Math.sin(elapsed * 0.32) * 0.055;
    renderer.render(scene, camera);

    // Project all eight icons from the same plane as the luminous track.
    // Keep the glyphs upright even when the ring turns under them.
    nodes.forEach((node, index) => {
      const angle = Math.PI * 2 * (index / nodes.length + elapsed / 21) + 0.16;
      point.set(2.08 * Math.cos(angle), 2.08 * Math.sin(angle), 0);
      point.applyMatrix4(ring.matrixWorld);
      const depth = point.z / 2;
      point.project(camera);
      const x = point.x * width * 0.5;
      const y = -point.y * height * 0.5;
      node.style.transform = `translate3d(${x}px, ${y}px, 0) scale(${1 + depth * 0.17})`;
      node.style.zIndex = Math.round(20 + depth * 10);
      node.style.opacity = Math.min(1, 0.95 + depth * 0.17);
    });
  }

  function animate(now) {
    elapsed += Math.min(0.1, (now - previous) / 1000);
    previous = now;
    draw();
    frameId = requestAnimationFrame(animate);
  }

  function sync() {
    cancelAnimationFrame(frameId);
    if (lost || !visible || document.hidden) return;
    draw();
    if (!reducedMotion.matches) {
      previous = performance.now();
      frameId = requestAnimationFrame(animate);
    }
  }

  function resize() {
    width = Math.max(1, mount.clientWidth);
    height = Math.max(1, mount.clientHeight);
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.position.z = 7.95 / camera.aspect;
    camera.updateProjectionMatrix();
    sync();
  }

  const observer = new ResizeObserver(resize);
  const visibility = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    sync();
  });
  const onLost = event => {
    event.preventDefault();
    lost = true;
    mount.parentElement.dataset.renderer = 'fallback';
    sync();
  };
  const onRestored = () => {
    lost = false;
    mount.parentElement.dataset.renderer = 'webgl';
    resize();
  };

  mount.parentElement.dataset.renderer = 'webgl';
  observer.observe(mount);
  visibility.observe(mount);
  document.addEventListener('visibilitychange', sync);
  reducedMotion.addEventListener('change', sync);
  canvas.addEventListener('webglcontextlost', onLost);
  canvas.addEventListener('webglcontextrestored', onRestored);
  resize();

  return () => {
    cancelAnimationFrame(frameId);
    observer.disconnect();
    visibility.disconnect();
    document.removeEventListener('visibilitychange', sync);
    reducedMotion.removeEventListener('change', sync);
    canvas.removeEventListener('webglcontextlost', onLost);
    canvas.removeEventListener('webglcontextrestored', onRestored);
    canvas.remove();
    scene.traverse(object => {
      object.geometry?.dispose();
      if (object.material) {
        const materials = Array.isArray(object.material) ? object.material : [object.material];
        materials.forEach(material => {
          material.map?.dispose();
          material.dispose();
        });
      }
    });
    renderer.dispose();
  };
}

function createPlanetTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 512;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, 0, canvas.height);
  gradient.addColorStop(0, '#ff956e');
  gradient.addColorStop(0.42, '#d8291a');
  gradient.addColorStop(0.72, '#701016');
  gradient.addColorStop(1, '#260308');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 54; index += 1) {
    const y = (index * 37) % canvas.height;
    context.fillStyle = `rgba(255,255,255,${0.04 + (index % 5) * 0.018})`;
    context.fillRect(0, y, canvas.width, 3 + (index % 4));
  }

  // Seamless highlights on the rotating cloud belts.
  for (let i = 0; i < 90; i++) {
    const x = (i * 173) % canvas.width;
    const y = (i * 271) % canvas.height;
    for (const offset of [-canvas.width, 0, canvas.width]) {
      const streak = context.createLinearGradient(x + offset - 150, 0, x + offset + 150, 0);
      streak.addColorStop(0, 'transparent');
      streak.addColorStop(0.5, i % 2 ? 'rgba(255,162,118,.3)' : 'rgba(51,0,0,.38)');
      streak.addColorStop(1, 'transparent');
      context.fillStyle = streak;
      context.fillRect(x + offset - 150, y, 300, 2 + i % 11);
    }
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  texture.wrapT = THREE.RepeatWrapping;
  return texture;
}

function createSaturnRingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 96;
  const context = canvas.getContext('2d');
  const gradient = context.createLinearGradient(0, 0, canvas.width, 0);
  gradient.addColorStop(0, 'rgba(253,51,35,0)');
  gradient.addColorStop(0.16, 'rgba(253,51,35,0.78)');
  gradient.addColorStop(0.5, 'rgba(255,76,53,0.76)');
  gradient.addColorStop(0.84, 'rgba(255,42,30,0.6)');
  gradient.addColorStop(1, 'rgba(255,42,30,0)');
  context.fillStyle = gradient;
  context.fillRect(0, 0, canvas.width, canvas.height);

  for (let index = 0; index < 72; index += 1) {
    const x = (index * 41) % canvas.width;
    context.fillStyle = `rgba(255,255,255,${0.03 + (index % 6) * 0.02})`;
    context.fillRect(x, 0, 6 + (index % 6) * 3, canvas.height);
  }

  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

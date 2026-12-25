import * as THREE from 'three';

export function mountPlanet(mount, nodes, reducedMotion) {
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('webgl2', { alpha: true, antialias: true });
  if (!context) return;

  const scene = new THREE.Scene();
  const camera = new THREE.PerspectiveCamera(40, 1, 0.1, 100);
  camera.position.set(0, 0, 7.95);

  const renderer = new THREE.WebGLRenderer({ canvas, context, alpha: true, antialias: true });
  renderer.setClearColor(0x000000, 0);
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 1.75));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  mount.appendChild(renderer.domElement);

  const root = new THREE.Group();
  root.rotation.set(0, 0, 0.23);
  scene.add(root);

  const globe = new THREE.SphereGeometry(1.22, 96, 64);
  const vertexShader = `
    varying vec2 vUv;
    varying vec3 vNormal, vEye;
    void main() {
      vec4 pos = modelViewMatrix * vec4(position, 1.0);
      vUv = uv;
      vNormal = normalMatrix * normal;
      vEye = -pos.xyz;
      gl_Position = projectionMatrix * pos;
    }
  `;
  const belts = createPlanetTexture();
  const planet = new THREE.Mesh(globe, new THREE.ShaderMaterial({
    uniforms: { belts: { value: belts } },
    vertexShader,
    fragmentShader: `
      uniform sampler2D belts;
      varying vec2 vUv;
      varying vec3 vNormal, vEye;
      void main() {
        vec3 n = normalize(vNormal);
        vec3 light = normalize(vec3(-0.75, 0.85, 0.22));
        float sun = max(0., dot(n, light));
        float rim = 1.0 - max(0., dot(n, normalize(vEye)));
        vec3 cloud = texture2D(belts, vUv).rgb;
        vec3 color = cloud * (0.048 + 1.35 * pow(sun, 0.85));
        color += vec3(0.013, 0.0004, 0.003);
        color += vec3(1.25, 0.075, 0.018) * pow(rim, 2.6) * (0.35 + sun);
        color += vec3(1.0, 0.56, 0.22) * pow(rim, 5.) * sun;
        gl_FragColor = vec4(color, 1.);
        #include <colorspace_fragment>
      }
    `,
  }));
  root.add(planet);

  // Fade the halo to zero at the silhouette of the outer shell.
  const atmosphere = new THREE.Mesh(new THREE.SphereGeometry(1.48, 64, 48),
    new THREE.ShaderMaterial({
      vertexShader,
      fragmentShader: `
        varying vec3 vNormal, vEye;
        void main() {
          vec3 n = normalize(vNormal);
          float angle = max(0., -dot(n, normalize(vEye)));
          float intensity = pow(min(angle / 0.57, 1.), 5.) * (0.62 + n.y * 0.24 - n.x * 0.21);
          gl_FragColor = vec4(1., 0.155, 0.045, intensity);
        }
      `,
      transparent: true, side: THREE.BackSide,
      depthWrite: false, blending: THREE.AdditiveBlending,
    }));
  root.add(atmosphere);

  const ringTilt = -1.16;
  const ringBaseTurn = -0.09;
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
  ring.rotation.set(ringTilt, 0, 0);
  ring.renderOrder = 1;
  root.add(ring);

  const ringGlow = new THREE.Mesh(
    new THREE.TorusGeometry(2.13, 0.009, 12, 240),
    new THREE.MeshBasicMaterial({
      color: 0xff9687,
      transparent: true,
      opacity: 0.8,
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

  // Each badge is a camera-facing quad on the actual ring. The opaque sphere
  // writes depth first, so the GPU clips even partially covered badges.
  const orbit = new THREE.Group();
  ring.add(orbit);
  nodes.forEach((node, index) => {
    const sprite = new THREE.Sprite(new THREE.SpriteMaterial({
      map: badgeTexture(node), transparent: true, depthTest: true, depthWrite: false,
    }));
    const angle = Math.PI * 2 * index / nodes.length;
    sprite.name = node.title;
    sprite.position.set(2.13 * Math.cos(angle), 2.13 * Math.sin(angle), 0);
    sprite.userData.angle = angle;
    sprite.renderOrder = 4;
    orbit.add(sprite);
  });
  let width, height, frameId, previous;
  let elapsed = 0;
  let visible = true;
  let lost = false;

  function draw() {
    planet.rotation.y = elapsed * 0.24;
    atmosphere.rotation.y = elapsed * 0.1;
    starField.rotation.z = elapsed * 0.018;
    orbit.rotation.z = ringBaseTurn + elapsed * Math.PI * 2 / 26;
    // Leave a gap where perspective brings the badges closest together.
    for (const badge of orbit.children) {
      const side = Math.cos(badge.userData.angle + orbit.rotation.z);
      badge.scale.setScalar(0.407 - 0.062 * side ** 4);
    }
    root.rotation.y = Math.sin(elapsed * 0.32) * 0.045;
    renderer.render(scene, camera);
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
    belts.dispose();
    scene.traverse(object => {
      if (!object.isSprite) object.geometry?.dispose();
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

// The same React Icons paths supply both the CSS fallback and WebGL textures.
function badgeTexture(node) {
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 192;
  const ctx = canvas.getContext('2d');
  const color = node.style.color;
  const base = ctx.createLinearGradient(0, 0, 0, 192);
  base.addColorStop(0, '#2b222c');
  base.addColorStop(0.6, '#100f18');
  base.addColorStop(1, '#080811');
  ctx.beginPath();
  ctx.arc(96, 96, 91, 0, 2 * Math.PI);
  ctx.fillStyle = base;
  ctx.fill();
  ctx.lineWidth = 4;
  ctx.strokeStyle = '#ffb5a888';
  ctx.stroke();

  ctx.save();
  ctx.translate(40, 40);
  const svg = node.querySelector('svg');
  const scale = 112 / svg.viewBox.baseVal.width;
  ctx.scale(scale, scale);
  ctx.fillStyle = color;
  ctx.shadowColor = color;
  ctx.shadowBlur = 11;
  svg.querySelectorAll('path').forEach(path => ctx.fill(new Path2D(path.getAttribute('d'))));
  ctx.restore();
  if (node.title === 'React Native') {
    ctx.beginPath();
    ctx.roundRect(128, 101, 41, 67, 8);
    ctx.fillStyle = '#131018';
    ctx.fill();
    ctx.lineWidth = 6;
    ctx.strokeStyle = '#fff';
    ctx.stroke();
    ctx.fillStyle = '#fff';
    ctx.fillRect(144, 154, 10, 6);
  }
  const map = new THREE.CanvasTexture(canvas);
  map.colorSpace = THREE.SRGBColorSpace;
  return map;
}

// A periodic field keeps the cloud bands continuous across the seam.
function createPlanetTexture() {
  const canvas = document.createElement('canvas');
  const width = canvas.width = 1024;
  const height = canvas.height = 512;
  const ctx = canvas.getContext('2d');
  const pixels = ctx.createImageData(width, height);
  const { sin, cos, PI } = Math;
  const warp = new Float32Array(width);
  const waves = new Float32Array(width);
  for (let x = 0; x < width; x++) {
    const a = 2 * PI * x / width;
    warp[x] = 4 * sin(a * 4) + 2.5 * sin(a * 9 + 1.3) + sin(a * 21);
    waves[x] = sin(a * 29 + 2 * cos(a * 11)) + 0.6 * cos(a * 53);
  }
  for (let y = 0; y < height; y++) {
    const turbulence = 0.42 + 0.17 * sin(y * 0.12);
    for (let x = 0; x < width; x++) {
      const v = y + turbulence * warp[x] + waves[x] * 0.6;
      const flow = 0.35 * sin(v * 0.21) + 0.27 * sin(v * 0.082)
        + 0.18 * cos(v * 0.63 + sin(v * 0.15)) + 0.11 * sin(v * 1.6)
        + 0.065 * sin(3 * v + waves[x]) + 0.035 * waves[x];
      const light = Math.max(0, flow);
      const i = (y * width + x) * 4;
      pixels.data[i] = 198 + 93 * flow;
      pixels.data[i + 1] = 30 + 20 * flow + 126 * light * light;
      pixels.data[i + 2] = 28 + 83 * light * light;
      pixels.data[i + 3] = 255;
    }
  }
  ctx.putImageData(pixels, 0, 0);
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  texture.wrapS = THREE.RepeatWrapping;
  return texture;
}

function createSaturnRingTexture() {
  const canvas = document.createElement('canvas');
  canvas.width = 1024;
  canvas.height = 4;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createLinearGradient(0, 0, canvas.width, 0);
  for (const [r, color] of [
    [0, '#ff171000'], [.15, '#ff352578'], [.31, '#ff4e3099'],
    [.35, '#ffbea1bb'], [.37, '#d4141230'], [.42, '#e8291400'],
    [.45, '#ff583766'], [.58, '#ff2618cc'], [.64, '#ff9a6ad9'],
    [.69, '#ff34249c'], [.78, '#ff402244'], [.83, '#ff421800'],
    [.9, '#ff482766'], [1, '#ff3d1900'],
  ]) gradient.addColorStop(r, color);
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, canvas.width, 4);
  for (let i = 0; i < 135; i++) {
    ctx.fillStyle = i % 4 ? '#26000852' : '#ffb19677';
    ctx.fillRect(35 + (i * 173) % 950, 0, 1 + i % 5, 4);
  }
  const texture = new THREE.CanvasTexture(canvas);
  texture.colorSpace = THREE.SRGBColorSpace;
  return texture;
}

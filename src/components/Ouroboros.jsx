import { useEffect, useRef } from "react";
import * as THREE from "three";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";

// An obsidian snake eating its own tail, turning forever in the dark.
// Drawn live with three.js: a tube bent into a ring, thinned toward the tail,
// with a head that closes over the tail tip. Scales slide along the body so it crawls.

const R = 2.15;            // ring radius
const BODY = 0.34;         // body thickness
const GAP = 0.05;          // how much of the circle the head and tail overlap

// Scale pattern drawn once on a canvas and used as a bump and roughness map
function scaleTexture() {
  const c = document.createElement("canvas");
  c.width = 512; c.height = 256;
  const g = c.getContext("2d");
  g.fillStyle = "#808080"; g.fillRect(0, 0, c.width, c.height);
  const w = 32, h = 22;
  for (let row = -1; row < c.height / h + 1; row++) {
    for (let col = -1; col < c.width / w + 1; col++) {
      const x = col * w + (row % 2 ? w / 2 : 0), y = row * h;
      const grad = g.createRadialGradient(x, y + h * 0.15, 1, x, y + h * 0.4, w * 0.62);
      grad.addColorStop(0, "#d8d8d8"); grad.addColorStop(0.7, "#7a7a7a"); grad.addColorStop(1, "#262626");
      g.fillStyle = grad;
      g.beginPath();
      g.moveTo(x - w / 2, y); g.quadraticCurveTo(x, y + h * 1.25, x + w / 2, y); g.quadraticCurveTo(x, y - h * 0.3, x - w / 2, y);
      g.fill();
    }
  }
  const t = new THREE.CanvasTexture(c);
  t.wrapS = t.wrapT = THREE.RepeatWrapping;
  t.repeat.set(70, 3);
  return t;
}

class Ring extends THREE.Curve {
  getPoint(t, target = new THREE.Vector3()) {
    const a = (GAP + t * (1 - GAP)) * Math.PI * 2;
    // a slow S-curve in depth so the body feels alive, not a perfect torus
    return target.set(Math.cos(a) * R, Math.sin(a) * R, Math.sin(a * 5) * 0.12);
  }
}

// thin at the tail (t=0), full through the body, a neck, then the head end
const girth = (t) => {
  const tail = THREE.MathUtils.smoothstep(t, 0, 0.35);
  const neck = 1 - 0.18 * THREE.MathUtils.smoothstep(t, 0.86, 0.95);
  return (0.18 + 0.82 * tail) * neck;
};

export default function Ouroboros({ className }) {
  const host = useRef(null);

  useEffect(() => {
    const el = host.current;
    let renderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "high-performance" });
    } catch (e) {
      el.classList.add("no-gl");
      return;
    }
    const still = matchMedia("(prefers-reduced-motion: reduce)").matches;
    renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.25;
    el.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    // a soft studio reflection so the black skin reads as polished obsidian
    const pmrem = new THREE.PMREMGenerator(renderer);
    const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environment = envTex;
    scene.environmentIntensity = 0.45;
    scene.fog = new THREE.FogExp2(0x060606, 0.075);
    const camera = new THREE.PerspectiveCamera(32, 1, 0.1, 60);
    camera.position.set(0, 0, 11.5);

    // ---- the snake ----
    const snake = new THREE.Group();
    const path = new Ring();
    const SEG = 420, RAD = 40;
    const geo = new THREE.TubeGeometry(path, SEG, BODY, RAD, false);
    const pos = geo.attributes.position, p = new THREE.Vector3(), c = new THREE.Vector3();
    for (let i = 0; i <= SEG; i++) {
      const t = i / SEG;
      path.getPointAt(t, c);
      const k = girth(t);
      for (let j = 0; j <= RAD; j++) {
        const idx = i * (RAD + 1) + j;
        p.fromBufferAttribute(pos, idx).sub(c).multiplyScalar(k).add(c);
        // flatten the belly a touch so it reads as a snake, not a pipe
        pos.setXYZ(idx, p.x, p.y, p.z);
      }
    }
    geo.computeVertexNormals();

    const scales = scaleTexture();
    const skin = new THREE.MeshStandardMaterial({
      color: 0x1d1b18, metalness: 0.85, roughness: 0.3,
      bumpMap: scales, bumpScale: 1.4, roughnessMap: scales,
    });
    snake.add(new THREE.Mesh(geo, skin));

    // head: an elongated skull that closes over the tail tip
    const end = path.getPointAt(1), tan = path.getTangentAt(1);
    const head = new THREE.Group();
    const skull = new THREE.Mesh(new THREE.SphereGeometry(1, 48, 32), skin);
    skull.scale.set(BODY * 0.95, BODY * 1.9, BODY * 0.78);
    skull.position.y = BODY * 0.9;
    const jaw = new THREE.Mesh(new THREE.SphereGeometry(1, 40, 24), skin);
    jaw.scale.set(BODY * 0.8, BODY * 1.55, BODY * 0.55);
    jaw.position.set(0, BODY * 0.75, -BODY * 0.38);
    head.add(skull, jaw);
    const eyeMat = new THREE.MeshBasicMaterial({ color: 0x9b1218 });
    [-1, 1].forEach((s) => {
      const eye = new THREE.Mesh(new THREE.SphereGeometry(BODY * 0.13, 16, 12), eyeMat);
      eye.position.set(s * BODY * 0.72, BODY * 1.15, BODY * 0.38);
      head.add(eye);
    });
    head.position.copy(end);
    head.quaternion.setFromUnitVectors(new THREE.Vector3(0, 1, 0), tan);
    snake.add(head);

    // the eyes throw a faint red light on the coils next to them
    const ember = new THREE.PointLight(0x8a0d14, 4, 2.6, 2);
    ember.position.copy(end).add(new THREE.Vector3(0, 0, 0.6));
    snake.add(ember);

    snake.rotation.set(-0.55, 0.32, 0);
    snake.position.y = 0.38;
    scene.add(snake);

    // ---- light: one hard key from above, a cold rim from behind ----
    scene.add(new THREE.AmbientLight(0x1a1a1a, 1));
    const key = new THREE.DirectionalLight(0xe8e5dd, 2.4);
    key.position.set(-3, 6, 5);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x9fb3c8, 3.2);
    rim.position.set(4, -2, -6);
    scene.add(rim);
    const top = new THREE.SpotLight(0xffffff, 60, 30, 0.42, 0.9, 1.6);
    top.position.set(0, 9, 3);
    scene.add(top);

    // ---- dust hanging in the light ----
    const N = 520, dust = new Float32Array(N * 3);
    for (let i = 0; i < N; i++) {
      dust[i * 3] = (Math.random() - 0.5) * 14;
      dust[i * 3 + 1] = (Math.random() - 0.5) * 9;
      dust[i * 3 + 2] = (Math.random() - 0.5) * 8;
    }
    const dustGeo = new THREE.BufferGeometry();
    dustGeo.setAttribute("position", new THREE.BufferAttribute(dust, 3));
    const motes = new THREE.Points(dustGeo, new THREE.PointsMaterial({ color: 0xb9b4aa, size: 0.022, transparent: true, opacity: 0.5, depthWrite: false }));
    scene.add(motes);

    // ---- size, pointer, loop ----
    const resize = () => {
      const w = el.clientWidth, h = el.clientHeight;
      renderer.setSize(w, h, false);
      camera.aspect = w / h;
      // keep the whole ring on screen on tall phones
      camera.position.z = w / h < 0.8 ? 16 : 11;
      // same depth of fog whatever the distance, so phones are not lost in haze
      scene.fog.density = 0.075 * 11 / camera.position.z;
      camera.updateProjectionMatrix();
    };
    const ro = new ResizeObserver(resize);
    ro.observe(el);
    resize();

    const aim = { x: 0, y: 0 }, now = { x: 0, y: 0 };
    const onMove = (e) => { aim.x = (e.clientX / innerWidth - 0.5) * 2; aim.y = (e.clientY / innerHeight - 0.5) * 2; };
    addEventListener("pointermove", onMove, { passive: true });

    let raf = 0, last = performance.now(), time = 0, visible = true;
    const io = new IntersectionObserver(([e]) => { visible = e.isIntersecting; });
    io.observe(el);

    const frame = (ms) => {
      raf = requestAnimationFrame(frame);
      const dt = Math.min(0.05, (ms - last) / 1000); last = ms;
      if (!visible || document.hidden) return;
      time += dt;
      // the snake turns after its own tail; the scales crawl the same way
      snake.rotation.z -= dt * 0.11;
      scales.offset.x -= dt * 0.045;
      snake.rotation.x = -0.55 + Math.sin(time * 0.21) * 0.12;
      snake.rotation.y = 0.32 + Math.sin(time * 0.17) * 0.16;
      ember.intensity = 3.4 + Math.sin(time * 2.3) * 0.8 + Math.sin(time * 7.1) * 0.3;
      motes.rotation.y += dt * 0.012;
      motes.position.y = Math.sin(time * 0.1) * 0.25;
      now.x += (aim.x - now.x) * 0.03; now.y += (aim.y - now.y) * 0.03;
      camera.position.x = now.x * 0.6; camera.position.y = -now.y * 0.4;
      camera.lookAt(0, -0.35, 0);
      renderer.render(scene, camera);
    };
    if (still) { renderer.render(scene, camera); } else raf = requestAnimationFrame(frame);
    el.classList.add("on");

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect(); io.disconnect();
      removeEventListener("pointermove", onMove);
      scene.traverse((o) => { o.geometry?.dispose(); });
      skin.dispose(); eyeMat.dispose(); scales.dispose(); dustGeo.dispose(); envTex.dispose(); pmrem.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    };
  }, []);

  return <div ref={host} className={`ouroboros ${className || ""}`} aria-hidden="true" />;
}

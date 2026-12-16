import * as THREE from 'three';
import { Car, CITY_SIZE, HALF, clampToCity } from './car.js';

// ---------- Renderer / cena ----------
const hud = document.getElementById('hud');
async function makeRenderer() {
  const opts = { antialias: true };
  try {
    const r = new THREE.WebGPURenderer(opts);
    await Promise.race([r.init(), new Promise((_, rej) => setTimeout(() => rej(new Error('WebGPU init demorou demais')), 5000))]);
    return r;
  } catch (e) {
    console.warn('WebGPU falhou, usando WebGL2:', e);
    const r = new THREE.WebGPURenderer({ ...opts, forceWebGL: true });
    await r.init();
    return r;
  }
}
const renderer = await makeRenderer();
renderer.shadowMap.enabled = true;
renderer.setPixelRatio(Math.min(devicePixelRatio, 2));
renderer.setSize(innerWidth, innerHeight);
document.body.appendChild(renderer.domElement);
const backend = renderer.backend?.isWebGPUBackend ? 'WebGPU' : 'WebGL2 (fallback)';

const scene = new THREE.Scene();
scene.background = new THREE.Color(0xf2f4f7);
const camera = new THREE.PerspectiveCamera(70, innerWidth / innerHeight, 0.1, 500);
addEventListener('resize', () => {
  camera.aspect = innerWidth / innerHeight; camera.updateProjectionMatrix();
  renderer.setSize(innerWidth, innerHeight);
});

// ---------- Mundo: template branco 100x100 ----------
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(CITY_SIZE, CITY_SIZE),
  new THREE.MeshStandardMaterial({ color: 0xffffff, roughness: 1 })
);
ground.rotation.x = -Math.PI / 2;
ground.receiveShadow = true;
scene.add(ground);

const grid = new THREE.GridHelper(CITY_SIZE, 10, 0xcfd4da, 0xe3e6ea);
grid.position.y = 0.01;
scene.add(grid);

scene.add(new THREE.HemisphereLight(0xffffff, 0xcccccc, 1.0));
const sun = new THREE.DirectionalLight(0xffffff, 2.0);
sun.position.set(30, 50, 20);
sun.castShadow = true;
sun.shadow.mapSize.set(2048, 2048);
Object.assign(sun.shadow.camera, { left: -HALF, right: HALF, top: HALF, bottom: -HALF, near: 1, far: 150 });
scene.add(sun);

// ---------- Input ----------
const down = new Set(), pressed = new Set();
let mdx = 0, mdy = 0;
addEventListener('keydown', (e) => {
  if (e.code === 'Space') e.preventDefault();
  if (!e.repeat) pressed.add(e.code);
  down.add(e.code);
});
addEventListener('keyup', (e) => down.delete(e.code));
addEventListener('blur', () => down.clear());
renderer.domElement.addEventListener('click', () => renderer.domElement.requestPointerLock?.());
addEventListener('mousemove', (e) => {
  if (document.pointerLockElement === renderer.domElement) { mdx += e.movementX; mdy += e.movementY; }
});
const input = {
  isDown: (c) => down.has(c),
  wasPressed: (c) => pressed.delete(c),
};

// ---------- Protagonista ----------
const player = {
  mesh: new THREE.Mesh(
    new THREE.BoxGeometry(0.7, 1.8, 0.7),
    new THREE.MeshStandardMaterial({ color: 0x2f6fed, roughness: 0.6 })
  ),
  pos: new THREE.Vector3(6, 0, 6),
  velY: 0,
  onGround: true,
  sync() { this.mesh.position.set(this.pos.x, this.pos.y + 0.9, this.pos.z); },
  update(dt, camYaw) {
    const fx = -Math.sin(camYaw), fz = -Math.cos(camYaw);
    const rx = Math.cos(camYaw), rz = -Math.sin(camYaw);
    let mx = 0, mz = 0;
    if (input.isDown('KeyW')) { mx += fx; mz += fz; }
    if (input.isDown('KeyS')) { mx -= fx; mz -= fz; }
    if (input.isDown('KeyD')) { mx += rx; mz += rz; }
    if (input.isDown('KeyA')) { mx -= rx; mz -= rz; }
    const len = Math.hypot(mx, mz);
    if (len > 0) {
      const speed = input.isDown('ShiftLeft') ? 8 : 5;
      mx /= len; mz /= len;
      this.pos.x = clampToCity(this.pos.x + mx * speed * dt);
      this.pos.z = clampToCity(this.pos.z + mz * speed * dt);
      this.mesh.rotation.y = Math.atan2(mx, mz);
    }
    if (this.onGround && input.isDown('Space')) { this.velY = 7; this.onGround = false; }
    this.velY -= 22 * dt;
    this.pos.y += this.velY * dt;
    if (this.pos.y <= 0) { this.pos.y = 0; this.velY = 0; this.onGround = true; }
    this.sync();
  },
};
player.mesh.castShadow = true;
scene.add(player.mesh);
player.sync();

const car = new Car(scene);

// ---------- Estado / loop ----------
let driving = false, firstPerson = false;
let yaw = 0.8, pitch = 0.35, chaseYaw = Math.PI;
const camTarget = new THREE.Vector3(), tmp = new THREE.Vector3();
const UP = new THREE.Vector3(0, 1, 0);

function toggleVehicle() {
  if (!driving) {
    if (player.pos.distanceTo(car.pos) < 4) { driving = true; player.mesh.visible = false; }
  } else {
    driving = false; firstPerson = false;
    player.pos.copy(car.pos).addScaledVector(car.left, 2.4);
    player.pos.y = 0; player.velY = 0;
    player.mesh.visible = true; player.sync();
    yaw = car.heading + Math.PI;
  }
}

const clock = new THREE.Clock();
renderer.setAnimationLoop(() => {
  const dt = Math.min(clock.getDelta(), 0.05);

  if (input.wasPressed('KeyF')) toggleVehicle();
  if (driving && input.wasPressed('KeyV')) firstPerson = !firstPerson;

  const dx = mdx, dy = mdy; mdx = mdy = 0;
  car.update(dt, input, driving);

  if (!driving) {
    yaw -= dx * 0.0025;
    pitch = THREE.MathUtils.clamp(pitch + dy * 0.0025, -0.2, 1.3);
    player.update(dt, yaw);
    tmp.set(Math.sin(yaw) * Math.cos(pitch), Math.sin(pitch), Math.cos(yaw) * Math.cos(pitch)).multiplyScalar(6);
    camTarget.set(player.pos.x, player.pos.y + 1.6, player.pos.z);
    camera.position.copy(camTarget).add(tmp);
    camera.lookAt(camTarget);
  } else if (firstPerson) {
    tmp.set(0.4, 1.2, 0.2).applyAxisAngle(UP, car.heading).add(car.pos);
    camera.position.copy(tmp);
    camera.rotation.set(0, car.heading + Math.PI, 0);
  } else {
    const target = car.heading + Math.PI;
    chaseYaw += Math.atan2(Math.sin(target - chaseYaw), Math.cos(target - chaseYaw)) * Math.min(1, 4 * dt);
    tmp.set(Math.sin(chaseYaw) * 9, 3.8, Math.cos(chaseYaw) * 9).add(car.pos);
    camera.position.lerp(tmp, Math.min(1, 8 * dt));
    camTarget.set(car.pos.x, 1.2, car.pos.z);
    camera.lookAt(camTarget);
  }

  hud.textContent = `${backend}\n` + (driving
    ? `Velocidade: ${(Math.abs(car.speed) * 3.6).toFixed(0)} km/h\nW/S acelera/freia  A/D direção  Espaço freio de mão\nV câmera  F sair`
    : `WASD andar  Espaço pular  Shift correr\nF entrar no carro (chegue perto)\nClique na tela p/ girar a câmera`);

  renderer.render(scene, camera);
  pressed.clear();
});

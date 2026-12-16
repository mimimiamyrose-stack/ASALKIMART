import * as THREE from 'three';

export const CITY_SIZE = 100; // metros
export const HALF = CITY_SIZE / 2;
export const clampToCity = (v, margin = 1) => Math.max(-HALF + margin, Math.min(HALF - margin, v));

// Modelo estilo "bicicleta" com aderência lateral: dá drift de verdade com o freio de mão.
const WHEELBASE = 2.6;

export class Car {
  constructor(scene) {
    this.group = new THREE.Group();
    const bodyMat = new THREE.MeshStandardMaterial({ color: 0xd8342c, roughness: 0.4, metalness: 0.3 });
    const body = new THREE.Mesh(new THREE.BoxGeometry(1.9, 0.7, 4.2), bodyMat);
    body.position.y = 0.65;
    const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.6, 0.6, 2.0),
      new THREE.MeshStandardMaterial({ color: 0x222831, roughness: 0.2, metalness: 0.5 }));
    cabin.position.set(0, 1.25, -0.3);
    body.castShadow = cabin.castShadow = true;
    this.group.add(body, cabin);

    this.frontWheels = [];
    const wGeo = new THREE.CylinderGeometry(0.38, 0.38, 0.3, 16);
    wGeo.rotateZ(Math.PI / 2);
    const wMat = new THREE.MeshStandardMaterial({ color: 0x111111 });
    for (const [x, z, front] of [[0.95, 1.35, true], [-0.95, 1.35, true], [0.95, -1.35, false], [-0.95, -1.35, false]]) {
      const pivot = new THREE.Group();
      pivot.position.set(x, 0.38, z);
      const w = new THREE.Mesh(wGeo, wMat);
      w.castShadow = true;
      pivot.add(w);
      this.group.add(pivot);
      if (front) this.frontWheels.push(pivot);
    }
    scene.add(this.group);

    this.pos = new THREE.Vector3(0, 0, 0);
    this.heading = 0;           // rotação em Y; frente do carro = +Z local
    this.vel = new THREE.Vector3();
    this.steer = 0;
    this.speed = 0;             // m/s com sinal (frente positivo)
    this.sync();
  }

  get forward() { return new THREE.Vector3(Math.sin(this.heading), 0, Math.cos(this.heading)); }
  get left() { return new THREE.Vector3(Math.cos(this.heading), 0, -Math.sin(this.heading)); }

  update(dt, input, driving) {
    const f = this.forward, l = this.left;
    let vF = this.vel.dot(f);
    let vL = this.vel.dot(l);

    const gas = driving && input.isDown('KeyW');
    const back = driving && input.isDown('KeyS');
    const hand = driving && input.isDown('Space');
    const steerIn = driving ? (input.isDown('KeyA') ? 1 : 0) - (input.isDown('KeyD') ? 1 : 0) : 0;

    // motor / freio / ré
    if (gas) vF += (vF < 0 ? 30 : 13 * Math.max(0, 1 - vF / 42)) * dt;
    if (back) vF += (vF > 0.5 ? -28 : -7 * Math.max(0, 1 + vF / 12)) * dt;
    // resistências
    vF -= vF * 0.12 * dt;
    if (!gas && !back) vF -= Math.sign(vF) * Math.min(Math.abs(vF), 3.0 * dt);
    if (hand) vF -= vF * 1.2 * dt;

    // aderência lateral (menor no freio de mão => drift)
    vL *= Math.exp(-(hand ? 1.2 : 7.5) * dt);

    // direção: ângulo máximo cai com a velocidade
    const maxSteer = 0.6 / (1 + Math.abs(vF) * 0.09);
    this.steer += (steerIn * maxSteer - this.steer) * Math.min(1, 7 * dt);
    const yawRate = (vF * Math.tan(this.steer)) / WHEELBASE;
    this.heading += yawRate * dt;

    // recompõe velocidade na nova orientação
    const nf = this.forward, nl = this.left;
    this.vel.copy(nf.multiplyScalar(vF)).addScaledVector(nl, vL);

    this.pos.addScaledVector(this.vel, dt);
    const cx = clampToCity(this.pos.x, 2.2), cz = clampToCity(this.pos.z, 2.2);
    if (cx !== this.pos.x) { this.pos.x = cx; this.vel.x *= -0.3; }
    if (cz !== this.pos.z) { this.pos.z = cz; this.vel.z *= -0.3; }

    this.speed = vF;
    this.lateral = vL;
    this.sync();
  }

  sync() {
    this.group.position.copy(this.pos);
    this.group.rotation.y = this.heading;
    this.group.rotation.z = THREE.MathUtils.clamp(-(this.lateral || 0) * 0.012, -0.08, 0.08); // leve inclinação em curva
    for (const w of this.frontWheels) w.rotation.y = this.steer;
  }
}

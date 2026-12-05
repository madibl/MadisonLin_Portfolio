// @ts-check

import * as T from "three";
import * as Loaders from "CS559-Framework/loaders.js";

let pidgeyCount = 0;

export class FlyingPidgey extends Loaders.GltfGrObject {
  constructor(params = {}) {
    super({
      gltf: "assets/pidgey.glb",
      name: `Pidgey-${++pidgeyCount}`,
      norm: params.norm || 1.5,
    });

    this.u = 0;

    this.centerX = params.x || 0;
    this.centerZ = params.z || 0;
    this.height = params.y || 5;

    this.size = params.size || 4;
    this.speed = params.speed || 4000;

    // make it rideable
    this.ridePoint = new T.Object3D();
    this.ridePoint.translateY(1);
    this.objects[0].add(this.ridePoint);
    this.rideable = this.ridePoint;
  }

  stepWorld(delta, timeOfDay) {
    this.u += delta / this.speed;

    const t = this.u * Math.PI * 2;

    // figure 8
    const x = this.size * Math.sin(t);
    const z = this.size * Math.sin(t) * Math.cos(t);

    const y =
      this.height +
      0.5 * Math.sin(t * 2);

    this.objects[0].position.set(
      this.centerX + x,
      y,
      this.centerZ + z
    );

    // face direction of motion
    const dx = this.size * Math.cos(t);
    const dz =
      this.size *
      (Math.cos(2 * t) - Math.sin(2 * t)) *
      0.5;

    const angle = Math.atan2(dz, dx);

    this.objects[0].rotation.y = -angle + Math.PI / 2;

    // optional: slight wing tilt while flying
    this.objects[0].rotation.z = 0.1 * Math.sin(t * 2);
  }
}

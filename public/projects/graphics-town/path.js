// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";
import * as Loaders from "CS559-Framework/loaders.js";

import { MeshStandardNodeMaterial } from "three/webgpu";
import * as tsl from "three/tsl";
import { color, uv, mul, fract, step, mix } from "three/tsl";

let pathCount = 0;

const pathMat = new MeshStandardNodeMaterial();

const scaledUV = mul(uv(), 4);

// grid lines
const lineX = step(0.08, fract(scaledUV.x));
const lineY = step(0.08, fract(scaledUV.y));

// both must be inside the brick area
const brickMask = lineX.mul(lineY);

pathMat.colorNode = mix(
  color("#9b8650"), // darker grout/lines
  color("#d8c58a"), // main tile color
  brickMask
);

// color mix
pathMat.colorNode = mix(
  color("#bfa06a"), // grout
  color("#d8c58a"), // brick
  brickMask
);
const edgeMat = new T.MeshStandardMaterial({
  color: "#9b8650",
  roughness: 1.0,
});

const plane = new T.PlaneGeometry(1, 1);

function makePathTile(x, z, width = 1, depth = 1) {
    const tile = new T.Mesh(plane, pathMat);
    tile.rotation.x = -Math.PI / 2;
    tile.scale.set(width, depth, 1);
    tile.position.set(x, 0.02, z);
    return tile;
}

export class CeruleanPath extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super(`CeruleanPath-${++pathCount}`, group);

    this.x = params.x || 0;
    this.z = params.z || 0;
    this.y = params.bias || 0.08;

    this.width = 12;
    this.depth = 7;
    this.tileSize = 1;

    const w = this.width / 2;
    const d = this.depth / 2;

    // Main rectangular loop path

    // front and back horizontal paths
    for (let x = -w; x <= w; x += this.tileSize) {
      group.add(makePathTile(x, -d, 1, 1));
      group.add(makePathTile(x, d, 1, 1));
    }

    // left and right vertical paths
    for (let z = -d; z <= d; z += this.tileSize) {
      group.add(makePathTile(-w, z, 1, 1));
      group.add(makePathTile(w, z, 1, 1));
    }

    // Extra decorative paths
    // These do not affect Pikachu's movement.
    // They just make the town look more like Cerulean.

    // path for small side loop
    for (let z = d - 5; z <= d + 4; z += this.tileSize) {
      group.add(makePathTile(w+5, z, 1, 1));
    }
    for (let x = w; x <= w + 5; x += this.tileSize) {
      group.add(makePathTile(x, -2, 1, 1));
    }

    // horizontal path on top
    for (let x = -18; x <= 8; x += this.tileSize) {
      group.add(makePathTile(x, -11, 1, 1));
    }

    // path extending upward from loop
    for (let z = -d; z >= -d - 7; z -= this.tileSize) {
      group.add(makePathTile(-5.75, z, 1.5, 1));
    }



    group.position.set(this.x, this.y, this.z);
  }

  /**
   * Position on rectangular loop.
   * u goes from 0 to 1 around the loop.
   */
  eval(u) {
    u = ((u % 1) + 1) % 1;

    const w = this.width / 2;
    const d = this.depth / 2;

    const perimeter = 2 * this.width + 2 * this.depth;
    let dist = u * perimeter;

    let localX;
    let localZ;

    // front edge left to right
    if (dist < this.width) {
      localX = -w + dist;
      localZ = -d;
    }

    // right edge: front to back
    else if (dist < this.width + this.depth) {
      dist -= this.width;
      localX = w;
      localZ = -d + dist;
    }

    // back edge right to left
    else if (dist < 2 * this.width + this.depth) {
      dist -= this.width + this.depth;
      localX = w - dist;
      localZ = d;
    }

    // left edge back to front
    else {
      dist -= 2 * this.width + this.depth;
      localX = -w;
      localZ = d - dist;
    }

    return [
      this.x + localX,
      this.y,
      this.z + localZ,
    ];
  }

  tangent(u) {
    u = ((u % 1) + 1) % 1;

    const perimeter = 2 * this.width + 2 * this.depth;
    let dist = u * perimeter;

    if (dist < this.width) {
      return [1, 0, 0];
    } else if (dist < this.width + this.depth) {
      return [0, 0, 1];
    } else if (dist < 2 * this.width + this.depth) {
      return [-1, 0, 0];
    } else {
      return [0, 0, -1];
    }
  }
}

export class TrackPikachu extends Loaders.ObjGrObject {
  constructor(track, params = {}) {
    super({
        obj: "assets/Pikachu.obj",
        mtl: "assets/Pikachu.mtl",
        name: "Pikachu",
        norm: params.norm || 0
    });

    this.track = track;
    this.u = params.u || 0;
    this.speed = params.speed || 2500;

    this.ridePoint = new T.Object3D();
    this.ridePoint.translateY(1.2);
    this.objects[0].add(this.ridePoint);
    this.rideable = this.ridePoint;

    this.objects[0].scale.set(
      params.scale || 0.6,
      params.scale || 0.6,
      params.scale || 0.6
    );
  }

  stepWorld(delta, timeOfDay) {
    this.u += delta / this.speed;

    const pos = this.track.eval(this.u);
    this.objects[0].position.set(pos[0], pos[1] + 0.05, pos[2]);

    const dir = this.track.tangent(this.u);
    const zAngle = Math.atan2(dir[2], dir[0]);

    this.objects[0].rotation.y = -zAngle + Math.PI / 2;
  }
}

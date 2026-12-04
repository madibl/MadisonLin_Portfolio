import { GrObject } from "CS559-Framework/GrObject.js";
import * as T from "three";

const loader = new T.TextureLoader();
const waterTex = loader.load("textures/water.png");

waterTex.wrapS = T.RepeatWrapping;
waterTex.wrapT = T.RepeatWrapping;
waterTex.repeat.set(2, 2);

const waterMat = new T.MeshPhongMaterial({
    map: waterTex,
});
const waterGeom = new T.BoxGeometry(1, 1, 1);

function makeWaterTile(x, z, size = 1) {
  const tile = new T.Mesh(waterGeom, waterMat);
  tile.scale.set(size, 0.05, size);
  tile.position.set(x, 0.02, z);
  return tile;
}

let waterCount = 0;

export class WaterPatch extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super(`Water-${++waterCount}`, group);

    const x = params.x || 0;
    const z = params.z || 0;
    const width = params.width || 6;
    const depth = params.depth || 6;
    const tileSize = params.tileSize || 1;

    this.tiles = [];

    for (let i = 0; i < width; i++) {
      for (let j = 0; j < depth; j++) {
        const tx = x + i * tileSize;
        const tz = z + j * tileSize;

        const tile = makeWaterTile(tx, tz, tileSize);
        group.add(tile);
        this.tiles.push(tile);
      }
    }

    group.position.y = 0;
  }

  // OPTIONAL: animate waves
  stepWorld(delta, timeOfDay) {
    const t = performance.now() / 1000;

    this.tiles.forEach((tile, i) => {
      tile.position.y =
        0.02 + 0.01 * Math.sin(t * 2 + i);
    });
  }
}


export class River extends GrObject {
  constructor(params = {}) {
    const group = new T.Group();
    super(`River-${++waterCount}`, group);

    const x = params.x || 0;
    const z = params.z || 0;
    const tileSize = params.tileSize || 1;
    const width = params.width || 2;

    // points define the river path in XZ space
    const points = params.points || [
      [-18, -8],
      [-10, -8],
      [-10, -8],
      [-8, -10],
      [-8, -14],
      [10, -14],
    ];

    this.tiles = [];

    for (let p = 0; p < points.length - 1; p++) {
      const [x1, z1] = points[p];
      const [x2, z2] = points[p + 1];

      const dx = Math.sign(x2 - x1);
      const dz = Math.sign(z2 - z1);

      const steps = Math.max(
        Math.abs(x2 - x1),
        Math.abs(z2 - z1)
      );

      for (let s = 0; s <= steps; s++) {
        const cx = x1 + dx * s;
        const cz = z1 + dz * s;

        // make river thicker by adding side tiles
        for (let w = 0; w < width; w++) {
          let tx = cx;
          let tz = cz;

          if (dx !== 0) {
            // horizontal river segment: thickness along z
            tz = cz + w;
          } else {
            // vertical river segment: thickness along x
            tx = cx + w;
          }

          const tile = makeWaterTile(tx, tz, tileSize);
          group.add(tile);
          this.tiles.push(tile);
        }
      }
    }

    group.position.set(x, 0, z);
  }

  stepWorld(delta, timeOfDay) {
    const t = performance.now() / 1000;

    this.tiles.forEach((tile, i) => {
      tile.position.y = 0.02 + 0.01 * Math.sin(t * 2 + i * 0.5);
    });

    waterTex.offset.x += 0.0002 * delta;
    waterTex.offset.y += 0.0001 * delta;
  }
}

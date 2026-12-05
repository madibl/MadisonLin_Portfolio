// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";

let gymCtr = 0;

const box = new T.BoxGeometry(1, 1, 1);

function makeCutCornerBox(width, depth, height, cut, material) {
    const w = width / 2;
    const d = depth / 2;

    const shape = new T.Shape();
    shape.moveTo(-w + cut, -d);
    shape.lineTo(w - cut, -d);
    shape.lineTo(w, -d + cut);
    shape.lineTo(w, d - cut);
    shape.lineTo(w - cut, d);
    shape.lineTo(-w + cut, d);
    shape.lineTo(-w, d - cut);
    shape.lineTo(-w, -d + cut);
    shape.lineTo(-w + cut, -d);

    const geom = new T.ExtrudeGeometry(shape, {
        depth: height,
        bevelEnabled: false,
    });

    // Make footprint lie in XZ and extrusion go vertically.
    geom.rotateX(Math.PI / 2);

    const mesh = new T.Mesh(geom, material);
    return mesh;
}

const wallMat = new T.MeshPhongMaterial({ color: "#2c77a8" });
const darkWallMat = new T.MeshPhongMaterial({ color: "#1f4f78" });
const roofMat = new T.MeshPhongMaterial({ color: "#8b4f22" });
const roofLightMat = new T.MeshPhongMaterial({ color: "#b8773b" });
const doorMat = new T.MeshPhongMaterial({ color: "#f0d28a" });
const signMat = new T.MeshPhongMaterial({ color: "#d9d2c0" });
const trimMat = new T.MeshPhongMaterial({ color: "#4a2b18" });
const windowMat = new T.MeshPhongMaterial({
    color: "#7fd4ff",
    shininess: 80,
    specular: "#ffffff",
});

export class PokemonGym extends GrObject {
    /**
     * @param {Object} params
     */
    constructor(params = {}) {
        const group = new T.Group();
        super(`PokemonGym-${++gymCtr}`, group);

        const x = params.x || 0;
        const y = params.y || 0;
        const z = params.z || 0;
        const scale = params.scale || 1;
        const rotateY = params.rotateY || Math.PI;

        // Blue lower building base
        const base = makeCutCornerBox(3.8, 2.1, 0.9, 0.28, wallMat);
        base.position.y = 0.9;
        group.add(base);

        // Dark blue front band
        const frontBand = new T.Mesh(box, darkWallMat);
        frontBand.scale.set(3.2, 0.45, 0.08);
        frontBand.position.set(0, 0.45, -1.08);
        group.add(frontBand);

        // Brown roof layer
        const roof = makeCutCornerBox(4.2, 2.45, 0.42, 0.35, roofMat);
        roof.position.y = 1.3;
        group.add(roof);

        // Lighter center roof cap
        const roofCap = makeCutCornerBox(3.6, 2, 0.22, 0.35, roofLightMat);
        roofCap.position.y = 1.4;
        group.add(roofCap);

        // Front entrance piece
        const entrance = makeCutCornerBox(1.15, 0.35, 0.75, 0.12, roofMat);
        entrance.position.set(0, 0.75, -1.22);
        group.add(entrance);

        const door = new T.Mesh(box, doorMat);
        door.scale.set(0.55, 0.58, 0.08);
        door.position.set(0, 0.32, -1.43);
        group.add(door);

        // Small blue doorway top
        const doorTop = new T.Mesh(box, darkWallMat);
        doorTop.scale.set(0.75, 0.18, 0.1);
        doorTop.position.set(0, 0.72, -1.44);
        group.add(doorTop);

        // Gym sign above door
        const sign = new T.Mesh(box, signMat);
        sign.scale.set(0.7, 0.45, 0.08);
        sign.position.set(0, 1.35, -1.32);
        group.add(sign);

        const signBorder = new T.Mesh(box, trimMat);
        signBorder.scale.set(0.8, 0.53, 0.04);
        signBorder.position.set(0, 1.35, -1.35);
        group.add(signBorder);

        sign.position.z = -1.39;

        const circle = new T.Mesh(
        new T.CircleGeometry(0.18, 24),
        new T.MeshPhongMaterial({ color: "#2c77a8", side: T.DoubleSide })
        );
        circle.position.set(0, 1.35, -1.44);
        group.add(circle);

        // Windows
        const leftWindow = new T.Mesh(box, windowMat);
        leftWindow.scale.set(0.55, 0.35, 0.07);
        leftWindow.position.set(-1.2, 0.45, -1.12);
        group.add(leftWindow);

        const rightWindow = new T.Mesh(box, windowMat);
        rightWindow.scale.set(0.55, 0.35, 0.07);
        rightWindow.position.set(1.2, 0.45, -1.12);
        group.add(rightWindow);

        // Side windows
        const sideWindowL = new T.Mesh(box, windowMat);
        sideWindowL.scale.set(0.07, 0.32, 0.55);
        sideWindowL.position.set(-1.92, 0.48, 0);
        group.add(sideWindowL);

        const sideWindowR = new T.Mesh(box, windowMat);
        sideWindowR.scale.set(0.07, 0.32, 0.55);
        sideWindowR.position.set(1.92, 0.48, 0);
        group.add(sideWindowR);

        group.position.set(x, y, z);
        group.scale.set(scale, scale, scale);
        group.rotation.y = rotateY;
    }
}

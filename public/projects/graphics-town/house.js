// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";

let ceruleanHouseCount = 0;

const box = new T.BoxGeometry(1, 1, 1);
const coneRoof = new T.ConeGeometry(1, 0.7, 4);

const wallMat = new T.MeshPhongMaterial({ color: "#c49a5a" });
const roofMat = new T.MeshPhongMaterial({ color: "#1aa6b8" });
const darkRoofMat = new T.MeshPhongMaterial({ color: "#117b8a" });
const doorMat = new T.MeshPhongMaterial({ color: "#d65a1f" });
const windowMat = new T.MeshPhongMaterial({
    color: "#9ee8ff",
    shininess: 80,
    specular: "#ffffff",
});
const trimMat = new T.MeshPhongMaterial({ color: "#6b3f1d" });
const bushMat = new T.MeshPhongMaterial({ color: "#2f8f3a" });
const chimneyMat = new T.MeshPhongMaterial({ color: "#7a3f24" });

export class CeruleanHouse extends GrObject {
    /**
     * @param {Object} params
     */
    constructor(params = {}) {
        const group = new T.Group();
        super(`CeruleanHouse-${++ceruleanHouseCount}`, group);

        const x = params.x || 0;
        const y = params.y || 0;
        const z = params.z || 0;
        const scale = params.scale || 1;
        const rotateY = params.rotateY || Math.PI;

        // main tan body
        const body = new T.Mesh(box, wallMat);
        body.scale.set(2.2, 1.25, 1.6);
        body.position.set(0, 0.625, 0);
        group.add(body);

        // teal roof
        // trapezoid shape (front face of roof)
        const trap = new T.Shape();
        trap.moveTo(-1.25, 0);     // bottom left
        trap.lineTo(1.25, 0);      // bottom right
        trap.lineTo(0.6, 0.6);  // top right (smaller)
        trap.lineTo(-0.6, 0.6); // top left
        trap.lineTo(-1.25, 0);

        // extrude into 3D
        const trapGeom = new T.ExtrudeGeometry(trap, {
            depth: 1.6,
            bevelEnabled: false
        });

        const roof = new T.Mesh(trapGeom, roofMat);

        // position + scale to sit on house
        roof.position.set(0, 1.25, -0.8);
        roof.scale.set(1, 1, 1);
        group.add(roof);


        // front orange door
        const door = new T.Mesh(box, doorMat);
        door.scale.set(0.42, 0.75, 0.08);
        door.position.set(-0.35, 0.38, -0.83);
        group.add(door);

        // small door knob
        const knob = new T.Mesh(new T.SphereGeometry(0.04, 12, 12), trimMat);
        knob.position.set(-0.18, 0.38, -0.89);
        group.add(knob);

        // front window
        const frontWindow = new T.Mesh(box, windowMat);
        frontWindow.scale.set(0.48, 0.36, 0.07);
        frontWindow.position.set(0.55, 0.65, -0.84);
        group.add(frontWindow);

        // side window
        const sideWindow = new T.Mesh(box, windowMat);
        sideWindow.scale.set(0.07, 0.36, 0.48);
        sideWindow.position.set(1.12, 0.68, 0.15);
        group.add(sideWindow);

        // brown base trim
        const baseTrim = new T.Mesh(box, trimMat);
        baseTrim.scale.set(2.35, 0.12, 1.75);
        baseTrim.position.set(0, 0.08, 0);
        group.add(baseTrim);

        // chimney
        const chimney = new T.Mesh(box, chimneyMat);
        chimney.scale.set(0.28, 0.65, 0.28);
        chimney.position.set(-0.72, 1.7, 0.35);
        group.add(chimney);

        // chimney cap
        const chimneyCap = new T.Mesh(box, trimMat);
        chimneyCap.scale.set(0.36, 0.12, 0.36);
        chimneyCap.position.set(-0.72, 2.05, 0.35);
        group.add(chimneyCap);

        // bushes in front, like the sprite houses
        const bushGeom = new T.SphereGeometry(0.23, 16, 8);

        const bush1 = new T.Mesh(bushGeom, bushMat);
        bush1.scale.set(1, 0.75, 1);
        bush1.position.set(-1.25, 0.15, -0.78);
        group.add(bush1);

        const bush2 = new T.Mesh(bushGeom, bushMat);
        bush2.scale.set(1, 0.75, 1);
        bush2.position.set(1.25, 0.15, -0.78);
        group.add(bush2);

        group.position.set(x, y, z);
        group.scale.set(scale, scale, scale);
        group.rotation.y = rotateY;
    }
}

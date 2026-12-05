// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";

let shopCtr = 0;

const box = new T.BoxGeometry(1, 1, 1);
const wallMat = new T.MeshPhongMaterial({ color: "#adadad" });
const roofMat = new T.MeshPhongMaterial({ color: "#4d3d7a" });
const doorMat = new T.MeshPhongMaterial({ color: "#958efb" });
const awningMat = new T.MeshPhongMaterial({ color: "#ffe867" });
const windowMat = new T.MeshPhongMaterial({
    color: "#9ee8ff",
    shininess: 80,
    specular: "#ffffff",
});
const trimMat = new T.MeshPhongMaterial({ color: "#6b3f1d" });
const bushMat = new T.MeshPhongMaterial({ color: "#2f8f3a" });

export class Shop extends GrObject {
    /**
     * @param {Object} params
     */
    constructor(params = {}) {
        const group = new T.Group();
        super(`CeruleanHouse-${++shopCtr}`, group);

        const x = params.x || 0;
        const y = params.y || 0;
        const z = params.z || 0;
        const scale = params.scale || 1;
        const rotateY = params.rotateY || Math.PI;

        // main tan body
        const body = new T.Mesh(box, wallMat);
        body.scale.set(2.2, 2, 1.6);
        body.position.set(0, 0.625, 0);
        group.add(body);

        // purple roof
        const roof = new T.Mesh(box, roofMat);
        roof.scale.set(2.35, 0.12, 1.75);
        roof.position.set(0, 1.65, 0);
        group.add(roof);


        // front orange door
        const door = new T.Mesh(box, doorMat);
        door.scale.set(0.42, 0.75, 0.08);
        door.position.set(0, 0.38, -0.83);
        group.add(door);

        // small door knob
        const knob = new T.Mesh(new T.SphereGeometry(0.04, 12, 12), trimMat);
        knob.position.set(-0.18, 0.38, -0.89);
        group.add(knob);

        // front window
        const frontWindow1 = new T.Mesh(box, windowMat);
        frontWindow1.scale.set(0.48, 0.36, 0.07);
        frontWindow1.position.set(0.6, 1.2, -0.84);
        group.add(frontWindow1);

        const frontWindow2 = new T.Mesh(box, windowMat);
        frontWindow2.scale.set(0.48, 0.36, 0.07);
        frontWindow2.position.set(-0.6, 1.2, -0.84);
        group.add(frontWindow2);

        const frontWindow3 = new T.Mesh(box, windowMat);
        frontWindow3.scale.set(0.48, 0.36, 0.07);
        frontWindow3.position.set(0, 1.2, -0.84);
        group.add(frontWindow3);

        // yellow awning
        const awning = new T.Mesh(box, awningMat);
        awning.scale.set(0.75, 0.07, 0.5);
        awning.position.set(0, 0.75, -1);
        awning.rotation.x = -Math.PI/16;
        group.add(awning);

        // brown base trim
        const baseTrim = new T.Mesh(box, trimMat);
        baseTrim.scale.set(2.35, 0.12, 1.75);
        baseTrim.position.set(0, 0.08, 0);
        group.add(baseTrim);

        // bushes in front
        const bushGeom = new T.SphereGeometry(0.23, 16, 8);

        const bush1 = new T.Mesh(bushGeom, bushMat);
        bush1.scale.set(1, 0.75, 1);
        bush1.position.set(-1.25, 0.15, -0.78);
        group.add(bush1);

        group.position.set(x, y, z);
        group.scale.set(scale, scale, scale);
        group.rotation.y = rotateY;
    }
}

// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";

let pokecenterCtr = 0;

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

    // Rotate so that extrusion becomes vertical Y.
    geom.rotateX(Math.PI / 2);

    const mesh = new T.Mesh(geom, material);

    mesh.position.y = height;

    return mesh;
}

function trapezoidShape(bottomWidth, topWidth, height) {
    const bw = bottomWidth / 2;
    const tw = topWidth / 2;

    const s = new T.Shape();
    s.moveTo(-bw, 0);
    s.lineTo(bw, 0);
    s.lineTo(tw, height);
    s.lineTo(-tw, height);
    s.lineTo(-bw, 0);

    return s;
}

const baseMat = new T.MeshPhongMaterial({ color: "#f1efe7" });
const windowBandMat = new T.MeshPhongMaterial({ color: "#8ed7f2", shininess: 80 });
const roofMat = new T.MeshPhongMaterial({ color: "#f05a28" });
const roofTrimMat = new T.MeshPhongMaterial({ color: "#ffffff" });
const doorMat = new T.MeshPhongMaterial({ color: "#2f8ec7" });
const darkMat = new T.MeshPhongMaterial({ color: "#555555" });

const textureLoader = new T.TextureLoader();
const pokeCenterTexture = textureLoader.load("textures/pokecenter.png");
const logoMat = new T.MeshPhongMaterial({
    map: pokeCenterTexture,
    transparent: true,
});

export class PokeCenter extends GrObject {
    /**
     * @param {Object} params
     */
    constructor(params = {}) {
        const group = new T.Group();
        super(`PokeCenter-${++pokecenterCtr}`, group);

        const x = params.x || 0;
        const y = params.y || 0;
        const z = params.z || 0;
        const scale = params.scale || 1;
        const rotateY = params.rotateY || Math.PI;

        // Main extruded base
        const base = makeCutCornerBox(3.8, 2.05, 1.0, 0.3, baseMat);
        base.position.y = 1;
        group.add(base);

        const windowBand = makeCutCornerBox(3.1, 1.78, 0.35, 0.18, windowBandMat);
        windowBand.position.y = 1.25;
        group.add(windowBand);

        const trim = makeCutCornerBox(3.85, 2.15, 0.18, 0.25, roofTrimMat);
        trim.position.y = 1.60;
        group.add(trim);

        const roof = makeCutCornerBox(3.8, 2.05, 0.55, 0.3, roofMat);
        roof.position.y = 1.75;
        group.add(roof);

        // Trapezoid blue door
        const doorShape = trapezoidShape(0.8, 0.55, 0.85);
        const doorGeom = new T.ExtrudeGeometry(doorShape, {
            depth: 0.08,
            bevelEnabled: false,
        });

        const door = new T.Mesh(doorGeom, doorMat);
        door.position.set(0, 0.03, 0);
        group.add(door);

        // Door outline / frame
        const frameShape = trapezoidShape(0.95, 0.7, 0.98);
        const frameGeom = new T.ExtrudeGeometry(frameShape, {
            depth: 0.05,
            bevelEnabled: false,
        });

        const frame = new T.Mesh(frameGeom, roofTrimMat);
        frame.position.set(0, -0.04, -1.05);
        group.add(frame);

        // Put door in front of frame
        door.position.z = -1.06;

        // Pokecenter logo on front
        const logoPanelGeom = new T.BoxGeometry(0.75, 0.75, 0.05);
        const logoPanel = new T.Mesh(logoPanelGeom, logoMat);

        // front face, centered above the door
        logoPanel.position.set(0, 1.58, -1.14);
        group.add(logoPanel);

        // optional white backing so transparent PNG reads clearly
        const logoBackingGeom = new T.BoxGeometry(0.82, 0.82, 0.035);
        const logoBacking = new T.Mesh(logoBackingGeom, roofTrimMat);
        logoBacking.position.set(0, 1.58, -1.16);
        group.add(logoBacking);

        // Make sure logo is slightly in front of backing
        logoPanel.position.z = -1.19;

        // Small side dark details
        const box = new T.BoxGeometry(1, 1, 1);

        const leftPanel = new T.Mesh(box, darkMat);
        leftPanel.scale.set(0.25, 0.6, 0.08);
        leftPanel.position.set(-1.25, 0.45, -1.08);
        group.add(leftPanel);

        const rightPanel = new T.Mesh(box, darkMat);
        rightPanel.scale.set(0.25, 0.6, 0.08);
        rightPanel.position.set(1.25, 0.45, -1.08);
        group.add(rightPanel);

        group.position.set(x, y, z);
        group.scale.set(scale, scale, scale);
        group.rotation.y = rotateY;
    }
}

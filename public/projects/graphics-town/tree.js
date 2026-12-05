// @ts-check

import * as T from "three";
import { GrObject } from "CS559-Framework/GrObject.js";

let treeObCtr = 0;
export class GrTree extends GrObject {
  constructor(params = {}) {
    let tree = new T.Group();

    let treeBaseGeom = new T.CylinderGeometry(0.2, 0.7, 7);
    let treeBaseMat = new T.MeshStandardMaterial({
      color: 'brown'
    });
    let trunk = new T.Mesh(treeBaseGeom, treeBaseMat);
    tree.add(trunk);

    let branchLength = 1;
    let branchGeom = new T.CylinderGeometry(0.1, 0.2, branchLength);
    let branchMat = new T.MeshStandardMaterial({ color: "brown" });
    let leavesGeom = new T.SphereGeometry(0.8);
    let leavesMat = new T.MeshStandardMaterial({ color: "green" });
    let numBranches = 3;
    let pivots = [];
    let topBranchPivot = new T.Group();

    topBranchPivot.position.set(0, 3, 0);
    tree.add(topBranchPivot);
    pivots.push(topBranchPivot);

    let topBranch = new T.Mesh(branchGeom, branchMat);
    topBranch.position.y = (branchLength / 2);
    topBranchPivot.add(topBranch);

    let topLeaves = new T.Mesh(leavesGeom, leavesMat);
    topLeaves.position.y = branchLength + 0.4;
    topBranchPivot.add(topLeaves);

    // now rotate the pivot, not the branch
    topBranchPivot.rotation.z = -Math.PI / 7;

    for (let i = 0; i < numBranches; i++) {
      let y = 1 + (i / (numBranches - 1)) * 1.5;
      let theta = (2 * Math.PI * i) / numBranches;
      let branchPivot = new T.Group();

      branchPivot.position.set(0, y, 0);
      tree.add(branchPivot);
      pivots.push(branchPivot);

      branchPivot.rotation.y = theta;
      branchPivot.rotation.z = - Math.PI / 4;
      let branch = new T.Mesh(branchGeom, branchMat);

      // move branch so one end touches pivot
      branch.position.y = branchLength / 2;
      branchPivot.add(branch);

      // leaves
      let leaves = new T.Mesh(leavesGeom, leavesMat);
      leaves.position.y = branchLength + 0.4;
      branchPivot.add(leaves);
    }

    super(`Tree_${treeObCtr++}`, tree);

    this.whole_ob = tree;
    this.pivots = pivots;
    this.basePivotRots = this.pivots.map(p => p.rotation.z);
    this.time = 0;

    this.whole_ob.position.x = params.x ? Number(params.x) : 0;
    this.whole_ob.position.y = params.y ? Number(params.y) : 0;
    this.whole_ob.position.z = params.z ? Number(params.z) : 0;
    let scale = params.size ? Number(params.size) : 1;
    tree.scale.set(scale, scale, scale);
  }
  stepWorld(delta, timeOfDay) {
    this.time += delta;

    let sway = 0.2 * Math.sin(this.time / 800);

    for (let i = 0; i < this.pivots.length; i++) {
      this.pivots[i].rotation.z = this.basePivotRots[i] + sway;
    }
  }
}

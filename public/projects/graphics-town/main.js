// @ts-check
// what do i need
// houses (6) - make with geometries
// pokecenter - make with geometries?
// gym - make with geometries?
// lay a path - geometries
// some trees - also geometries
// pokemon moving around! - gonna load in models for the pokemon
import { CeruleanHouse } from "./house.js";
import { PokeCenter } from "./pokecenter.js";
import { PokemonGym } from "./gym.js";
import { GrTree } from "./tree.js";
import { CeruleanPath, TrackPikachu } from "./path.js";
import { River } from "./water.js";
import { FlyingPidgey } from "./pidgey.js";
import { Shop } from "./shop.js";

export function main(world) {
    // river
    world.add(new River({ x: 0, rotateY: Math.PI / 2 }));

    // place trees
    world.add(new GrTree({ x: -3, size: 0.7}))
    world.add(new GrTree({ x: -8, z: -2, size: 0.5}))
    world.add(new GrTree({ x: -7, z: -2.5, size: 0.9}))

    world.add(new GrTree({ x: 3, z: 5, size: 0.5}))
    world.add(new GrTree({ x: 2, z: 5.5, size: 0.3}))

    // place houses
    world.add(new CeruleanHouse({ x: -1, z: -1, scale: 1}));
    world.add(new CeruleanHouse({ x: 0, z: -8, scale: 1}));
    world.add(new CeruleanHouse({ x: -4, z: -8, scale: 1}));

    world.add(new CeruleanHouse({ x: 1, z: -4, scale: 1, rotateY: Math.PI * 2}));
    world.add(new CeruleanHouse({ x: 5, z: -4, scale: 1, rotateY: Math.PI * 2}));

    world.add(new CeruleanHouse({ x: -3, z: 5, scale: 1}));

    // place a shop
    world.add(new Shop({ x: 0, z: 5}))
    world.add(new Shop({ x: 9, z: -6, rotateY: Math.PI / 2}))

    // place gym
    world.add(new PokemonGym({ x: 9.5, z: 0, scale: 1.3 }));

    // place pokecenter
    world.add(new PokeCenter({ x: 3, z: -1, scale: 1}));

    // place pokemon (moving along path)
    const path = new CeruleanPath({
        x: 0,
        z: 5,
    });

    // add path
    world.add(path);

    // add pikachu that follows the path
    world.add(
        new TrackPikachu(path, {
        scale: 0.6,
        speed: 10000,
        norm: 1,
        })
    );

    // add flying pidgey
    world.add(
    new FlyingPidgey({
        x: 0,
        z: 0,
        y: 5,
        size: 10,
    })
    );

    world.add(
    new FlyingPidgey({
        x: 0,
        z: -8,
        y: 3,
        size: 16,
        speed: 5500
    })
    );
}

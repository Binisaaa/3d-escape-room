import * as THREE from "three";
import { registerInteractable } from "../core/interactions";

export function createRoom(scene) {

  // ================
  // texture loader
  // ================

  const loader = new THREE.TextureLoader();

  const floorTexture = loader.load("/textures/wood.jpg");
  const wallTexture  = loader.load("/textures/brick.jpg");

  // repeat textures so they don’t stretch
  floorTexture.wrapS = floorTexture.wrapT = THREE.RepeatWrapping;
  floorTexture.repeat.set(4, 4);

  wallTexture.wrapS = wallTexture.wrapT = THREE.RepeatWrapping;
  wallTexture.repeat.set(4, 2);

  // ================
  // floor
  // ================

  const floorGeo = new THREE.PlaneGeometry(20, 20);

  const floorMat = new THREE.MeshStandardMaterial({
    map: floorTexture
  });

  const floor = new THREE.Mesh(floorGeo, floorMat);

  floor.rotation.x = -Math.PI / 2;
  floor.receiveShadow = true;

  scene.add(floor);


  // ================
  // wall
  // ================

  function createWall(width, height, depth, x, y, z) {

    const geo = new THREE.BoxGeometry(width, height, depth);

    const mat = new THREE.MeshStandardMaterial({
      map: wallTexture
    });

    const wall = new THREE.Mesh(geo, mat);

    wall.position.set(x, y, z);

    wall.castShadow = true;
    wall.receiveShadow = true;

    scene.add(wall);
  }


  // ================
  // 4 walls
  // ================

  createWall(20, 10, 0.5, 0, 2.5, -10);      // back- door wala
  createWall(20, 10, 0.5, 0, 2.5, 10);       // front
  createWall(0.5, 10, 20, -10, 2.5, 0);      // left
  createWall(0.5, 10, 20, 10, 2.5, 0);       // right


  // ================
  // key
  // ================

  const keyGeo = new THREE.BoxGeometry(0.4, 0.2, 0.1);      //make key look like key later

  const keyMat = new THREE.MeshStandardMaterial({
    color: 0xffd700
  });

  const key = new THREE.Mesh(keyGeo, keyMat);

  key.position.set(0, 1, 0);
  key.castShadow = true;

  // what happens when clicked
  key.userData.onInteract = () => {
    scene.remove(key);
    window.hasKey = true;
    console.log("✅ Key collected!");
  };

  scene.add(key);
  registerInteractable(key);


  // ================
  // door mechanism
  // ================

  const doorGeo = new THREE.BoxGeometry(2, 4, 0.3);

  const doorMat = new THREE.MeshStandardMaterial({
    color: 0x552200
  });

  const door = new THREE.Mesh(doorGeo, doorMat);

  door.position.set(0, 2, -9.8);
  door.castShadow = true;
  door.receiveShadow = true;

  door.userData.onInteract = () => {

    if (window.hasKey) {
      door.rotation.y = -Math.PI / 2; // open
      console.log("🚪 Door opened!");
    } else {
      console.log("🔒 Door is locked. Find the key.");
    }
  };

  scene.add(door);
  registerInteractable(door);
}
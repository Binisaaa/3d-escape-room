import { PointerLockControls } from "three/examples/jsm/controls/PointerLockControls.js";
import { PLAYER_SPEED } from "../config";

let controls;
const keys = {};

export function setupControls(camera, renderer, scene) {

  controls = new PointerLockControls(camera, renderer.domElement);

  scene.add(camera);

  // click to lock mouse (hide mouse and make rotation smooth)
  document.addEventListener("click", () => {
    controls.lock();
  });

  // key listeners
  document.addEventListener("keydown", (e) => (keys[e.code] = true));
  document.addEventListener("keyup", (e) => (keys[e.code] = false));
}

export function updateControls() {
  const speed = PLAYER_SPEED;

  if (keys["KeyW"]) controls.moveForward(speed);
  if (keys["KeyS"]) controls.moveForward(-speed);
  if (keys["KeyA"]) controls.moveRight(-speed);
  if (keys["KeyD"]) controls.moveRight(speed);
}

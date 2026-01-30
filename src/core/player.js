let playerHeight = 3;
let roomHalfSize = 9; // slightly smaller than walls - 10

export function applyPlayerConstraints(camera) {

  // lock height (no flying)
  camera.position.y = playerHeight;

  // keep player inside room
  camera.position.x = Math.max(-roomHalfSize, Math.min(roomHalfSize, camera.position.x));
  camera.position.z = Math.max(-roomHalfSize, Math.min(roomHalfSize, camera.position.z));
}
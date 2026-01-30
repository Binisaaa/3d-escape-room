import * as THREE from "three";

const raycaster = new THREE.Raycaster();          //laser points from camera
const mouse = new THREE.Vector2();

// to store clickable objects
let interactables = [];                                

export function registerInteractable(object) {
  interactables.push(object);
}

// click detection
export function setupInteractions(camera, renderer) {

  renderer.domElement.addEventListener("click", () => {

    // center of screen for FPS  shoots from crosshair + ; FPS style shooting
    mouse.x = 0;
    mouse.y = 0;

    raycaster.setFromCamera(mouse, camera);

    const hits = raycaster.intersectObjects(interactables);    //checks objects touched by ray

    //if something hits get the nearest object
    if (hits.length > 0) {  
      const obj = hits[0].object;

      if (obj.userData.onInteract) {
        obj.userData.onInteract();
      }
    }
  });
}
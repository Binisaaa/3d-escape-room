import { updateControls } from "./controls";
import { applyPlayerConstraints } from "./player";

export function startAnimation(scene, camera, renderer) {

  function animate() {
    requestAnimationFrame(animate);

    updateControls();   
    applyPlayerConstraints(camera); 
    renderer.render(scene, camera);
  }

  animate();
}

import { setupScene } from "./core/scene";
import { startAnimation } from "./core/animate";
import { createRoom } from "./world/room";
import { addLights } from "./world/lights";



const { scene, camera, renderer } = setupScene();



addLights(scene);
createRoom(scene);

startAnimation(scene, camera, renderer);

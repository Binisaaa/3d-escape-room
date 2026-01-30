import * as THREE from "three";
import { setupControls, updateControls } from "./controls";
import { setupInteractions } from "./interactions";


export function setupScene() {

  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x202025);

  const camera = new THREE.PerspectiveCamera(
    75,                                           // how wide player sees
    window.innerWidth / window.innerHeight,       // aspect ratio
    0.1,                                          // closest visible distance
    1000                                          // furthest visible distance
  );

  camera.position.set(0, 3, 10);

  const renderer = new THREE.WebGLRenderer({ antialias: true });   //antialias for smooth edges and renderer renders everything to screen
  renderer.setSize(window.innerWidth, window.innerHeight);
  renderer.shadowMap.enabled = true;


  document.body.appendChild(renderer.domElement);         //created canvas internally
  
  setupControls(camera, renderer, scene);

  setupInteractions(camera, renderer);
  
  //if user resizes window
  window.addEventListener("resize", () => {              
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
  });

  return { scene, camera, renderer };
}

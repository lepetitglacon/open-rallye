import { Engine, Scene, ArcRotateCamera, Vector3, HemisphericLight, MeshBuilder } from '@babylonjs/core';

// Récupérer le canvas
const canvas = document.getElementById('renderCanvas') as HTMLCanvasElement;

// Créer le moteur Babylon.js
const engine = new Engine(canvas, true);

// Créer une scène
const createScene = (): Scene => {
  const scene = new Scene(engine);

  // Créer une caméra ArcRotate (caméra orbitale)
  const camera = new ArcRotateCamera(
    'camera',
    -Math.PI / 2,
    Math.PI / 2.5,
    10,
    Vector3.Zero(),
    scene
  );
  camera.attachControl(canvas, true);

  // Ajouter une lumière hémisphérique
  const light = new HemisphericLight('light', new Vector3(0, 1, 0), scene);
  light.intensity = 0.7;

  // Créer une sphère
  const sphere = MeshBuilder.CreateSphere('sphere', { diameter: 2 }, scene);
  sphere.position.y = 1;

  // Créer un sol
  const ground = MeshBuilder.CreateGround('ground', { width: 6, height: 6 }, scene);

  return scene;
};

// Créer la scène
const scene = createScene();

// Lancer la boucle de rendu
engine.runRenderLoop(() => {
  scene.render();
});

// Gérer le redimensionnement de la fenêtre
window.addEventListener('resize', () => {
  engine.resize();
});

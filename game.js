// SCENE
const scene = new THREE.Scene();
scene.background = new THREE.Color(0x87ceeb);

// CAMERA
const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000
);

// RENDERER
const renderer = new THREE.WebGLRenderer({ antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);
document.body.appendChild(renderer.domElement);

// LIGHT
const light = new THREE.DirectionalLight(0xffffff, 1);
light.position.set(10, 20, 10);
scene.add(light);

// GROUND
const ground = new THREE.Mesh(
  new THREE.PlaneGeometry(200, 200),
  new THREE.MeshStandardMaterial({ color: 0x2ecc71 })
);
ground.rotation.x = -Math.PI / 2;
scene.add(ground);

// PLAYER
const player = new THREE.Mesh(
  new THREE.BoxGeometry(1, 2, 1),
  new THREE.MeshStandardMaterial({ color: 0x3498db })
);
player.position.y = 1;
scene.add(player);

// CAMERA POSITION
camera.position.set(0, 4, 6);

// CONTROLS
const keys = {};
document.addEventListener("keydown", e => keys[e.code] = true);
document.addEventListener("keyup", e => keys[e.code] = false);

// BULLETS
const bullets = [];

// SHOOT
document.addEventListener("mousedown", () => {
  const bullet = new THREE.Mesh(
    new THREE.SphereGeometry(0.1),
    new THREE.MeshStandardMaterial({ color: 0xe74c3c })
  );

  bullet.position.copy(player.position);
  bullet.velocity = new THREE.Vector3(0, 0, -1)
    .applyQuaternion(camera.quaternion)
    .multiplyScalar(0.6);

  bullets.push(bullet);
  scene.add(bullet);
});

// ENEMY
const enemy = new THREE.Mesh(
  new THREE.BoxGeometry(1, 2, 1),
  new THREE.MeshStandardMaterial({ color: 0xc0392b })
);
enemy.position.set(0, 1, -12);
scene.add(enemy);

// GAME LOOP
function animate() {
  requestAnimationFrame(animate);

  // MOVEMENT
  if (keys["KeyW"]) player.position.z -= 0.1;
  if (keys["KeyS"]) player.position.z += 0.1;
  if (keys["KeyA"]) player.position.x -= 0.1;
  if (keys["KeyD"]) player.position.x += 0.1;

  camera.position.x = player.position.x;
  camera.position.z = player.position.z + 6;

  // BULLET UPDATE
  bullets.forEach((b, i) => {
    b.position.add(b.velocity);

    if (b.position.distanceTo(enemy.position) < 1) {
      scene.remove(enemy);
      scene.remove(b);
      bullets.splice(i, 1);
      alert("Eliminated!");
    }
  });

  renderer.render(scene, camera);
}

animate();

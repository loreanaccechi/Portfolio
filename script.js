import * as THREE from "https://cdn.jsdelivr.net/npm/three@0.161.0/build/three.module.js";

const canvas = document.querySelector("#three-bg");

const scene = new THREE.Scene();

const camera = new THREE.PerspectiveCamera(
  75,
  window.innerWidth / window.innerHeight,
  0.1,
  1000,
);

camera.position.z = 7;

const renderer = new THREE.WebGLRenderer({
  canvas: canvas,
  alpha: true,
  antialias: true,
});

renderer.setSize(window.innerWidth, window.innerHeight);

renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));

const particlesCount = 130;

const positions = new Float32Array(particlesCount * 3);

for (let i = 0; i < particlesCount * 3; i++) {
  positions[i] = (Math.random() - 0.5) * 14;
}

const particlesGeometry = new THREE.BufferGeometry();

particlesGeometry.setAttribute(
  "position",
  new THREE.BufferAttribute(positions, 3),
);

const particlesMaterial = new THREE.PointsMaterial({
  color: "#e75480",
  size: 0.055,
  transparent: true,
  opacity: 0.85,
});

const particles = new THREE.Points(particlesGeometry, particlesMaterial);

scene.add(particles);

const linesMaterial = new THREE.LineBasicMaterial({
  color: "#e75480",
  transparent: true,
  opacity: 0.16,
});

const linesGeometry = new THREE.BufferGeometry();

const linesPositions = [];

for (let i = 0; i < particlesCount; i++) {
  for (let j = i + 1; j < particlesCount; j++) {
    const ix = positions[i * 3];
    const iy = positions[i * 3 + 1];
    const iz = positions[i * 3 + 2];

    const jx = positions[j * 3];
    const jy = positions[j * 3 + 1];
    const jz = positions[j * 3 + 2];

    const distance = Math.sqrt(
      (ix - jx) ** 2 + (iy - jy) ** 2 + (iz - jz) ** 2,
    );

    if (distance < 2.1) {
      linesPositions.push(ix, iy, iz);

      linesPositions.push(jx, jy, jz);
    }
  }
}

linesGeometry.setAttribute(
  "position",
  new THREE.Float32BufferAttribute(linesPositions, 3),
);

const lines = new THREE.LineSegments(linesGeometry, linesMaterial);

scene.add(lines);

let mouseX = 0;
let mouseY = 0;

document.addEventListener("mousemove", (event) => {
  mouseX = (event.clientX / window.innerWidth - 0.5) * 0.6;

  mouseY = (event.clientY / window.innerHeight - 0.5) * 0.6;
});

function animate() {
  requestAnimationFrame(animate);

  particles.rotation.y += 0.0012;
  particles.rotation.x += 0.0005;

  lines.rotation.y = particles.rotation.y;

  lines.rotation.x = particles.rotation.x;

  scene.rotation.x += (mouseY - scene.rotation.x) * 0.025;

  scene.rotation.y += (mouseX - scene.rotation.y) * 0.025;

  renderer.render(scene, camera);
}

animate();

window.addEventListener("resize", () => {
  camera.aspect = window.innerWidth / window.innerHeight;

  camera.updateProjectionMatrix();

  renderer.setSize(window.innerWidth, window.innerHeight);

  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
});

/* EMAILJS */

emailjs.init("7UzugQWixUyxICOyu");

const form = document.getElementById("contact-form");

if (form) {
form.addEventListener("submit", function (event) {
event.preventDefault();

const button = form.querySelector("button");

button.textContent = "Sending...";
button.disabled = true;

const params = {
name: document.getElementById("name").value,
email: document.getElementById("email").value,
message: document.getElementById("message").value,
};

emailjs.send(
"service_15azv8g",
"template_1te3o5i",
params
)
.then(function () {
alert("Message sent successfully!");
form.reset();
})
.catch(function (error) {
alert("Error: " + JSON.stringify(error));
console.error("EMAILJS ERROR:", error);
})
.finally(function () {
button.textContent = "Send message";
button.disabled = false;
});
});
}
const canvas = document.getElementById('gameCanvas');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true });
renderer.setSize(window.innerWidth, window.innerHeight);

const scene = new THREE.Scene();
scene.background = new THREE.Color(0x050510);
scene.fog = new THREE.Fog(0x050510, 20, 60);

const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
camera.position.set(0, 8, 15);
camera.lookAt(0, 0, 0);

const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
scene.add(ambientLight);

const dirLight = new THREE.DirectionalLight(0x00f3ff, 1);
dirLight.position.set(5, 10, 5);
scene.add(dirLight);

const pointLight = new THREE.PointLight(0xff00ea, 1, 50);
pointLight.position.set(0, 5, 0);
scene.add(pointLight);

const groundGeo = new THREE.PlaneGeometry(100, 200);
const groundMat = new THREE.MeshStandardMaterial({ color: 0x0a0a1a, roughness: 0.8 });
const ground = new THREE.Mesh(groundGeo, groundMat);
ground.rotation.x = -Math.PI / 2;
ground.position.z = -50;
scene.add(ground);

const lines = [];
for (let i = 0; i < 20; i++) {
    const lineGeo = new THREE.PlaneGeometry(0.2, 4);
    const lineMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
    const line = new THREE.Mesh(lineGeo, lineMat);
    line.rotation.x = -Math.PI / 2;
    line.position.set(0, 0.1, -i * 10);
    scene.add(line);
    lines.push(line);
}

const borderGeo = new THREE.BoxGeometry(0.5, 0.2, 200);
const borderMat = new THREE.MeshStandardMaterial({ color: 0xff00ea, emissive: 0xff00ea });
const leftBorder = new THREE.Mesh(borderGeo, borderMat);
leftBorder.position.set(-10, 0.1, -50);
scene.add(leftBorder);
const rightBorder = new THREE.Mesh(borderGeo, borderMat);
rightBorder.position.set(10, 0.1, -50);
scene.add(rightBorder);

const carGroup = new THREE.Group();
const bodyMat = new THREE.MeshStandardMaterial({ color: 0x111122, metalness: 0.9, roughness: 0.1 });
const body = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 4), bodyMat);
body.position.y = 0.5;
carGroup.add(body);

const glowMat = new THREE.MeshBasicMaterial({ color: 0x00f3ff });
const glow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.5), glowMat);
glow.rotation.x = -Math.PI / 2;
glow.position.y = 0.26;
carGroup.add(glow);

const cabin = new THREE.Mesh(new THREE.BoxGeometry(1.5, 0.6, 2), new THREE.MeshStandardMaterial({ color: 0x000000 }));
cabin.position.set(0, 1, -0.5);
carGroup.add(cabin);

const wheelGeo = new THREE.CylinderGeometry(0.4, 0.4, 0.3, 16);
const wheelMat = new THREE.MeshStandardMaterial({ color: 0x333333 });
const wPos = [[-1, 0.4, 1.2], [1, 0.4, 1.2], [-1, 0.4, -1.2], [1, 0.4, -1.2]];
wPos.forEach(p => {
    const w = new THREE.Mesh(wheelGeo, wheelMat);
    w.rotation.z = Math.PI / 2;
    w.position.set(...p);
    carGroup.add(w);
});

scene.add(carGroup);

let isPlaying = false;
let score = 0;
let speed = 0.5;
let maxSpeed = 2.5;

let targetX = 0;
let currentX = 0;

let enemies = [];

function spawnEnemy() {
    if (!isPlaying) return;
    
    const eGroup = new THREE.Group();
    const eBodyMat = new THREE.MeshStandardMaterial({ color: 0xff0055, metalness: 0.8, roughness: 0.2 });
    const eBody = new THREE.Mesh(new THREE.BoxGeometry(2, 0.5, 4), eBodyMat);
    eBody.position.y = 0.5;
    eGroup.add(eBody);
    
    const eGlow = new THREE.Mesh(new THREE.PlaneGeometry(2.5, 4.5), new THREE.MeshBasicMaterial({ color: 0xff0055 }));
    eGlow.rotation.x = -Math.PI / 2;
    eGlow.position.y = 0.26;
    eGroup.add(eGlow);

    const lanes = [-6, 0, 6];
    const lane = lanes[Math.floor(Math.random() * lanes.length)];
    
    eGroup.position.set(lane, 0, -100);
    scene.add(eGroup);
    enemies.push(eGroup);

    setTimeout(spawnEnemy, Math.max(400, 1200 - (score * 20)));
}

const keys = { ArrowLeft: false, ArrowRight: false };
document.addEventListener('keydown', e => { if (keys.hasOwnProperty(e.key)) keys[e.key] = true; });
document.addEventListener('keyup', e => { if (keys.hasOwnProperty(e.key)) keys[e.key] = false; });

const mLeft = document.getElementById('mLeft');
const mRight = document.getElementById('mRight');

mLeft.addEventListener('touchstart', () => keys.ArrowLeft = true);
mLeft.addEventListener('touchend', () => keys.ArrowLeft = false);
mLeft.addEventListener('mousedown', () => keys.ArrowLeft = true);
mLeft.addEventListener('mouseup', () => keys.ArrowLeft = false);

mRight.addEventListener('touchstart', () => keys.ArrowRight = true);
mRight.addEventListener('touchend', () => keys.ArrowRight = false);
mRight.addEventListener('mousedown', () => keys.ArrowRight = true);
mRight.addEventListener('mouseup', () => keys.ArrowRight = false);

const clock = new THREE.Clock();

function animate() {
    requestAnimationFrame(animate);
    const delta = clock.getDelta();

    if (isPlaying) {
        speed += 0.0005;
        if (speed > maxSpeed) speed = maxSpeed;
        score += Math.floor(speed * 10);
        document.getElementById('scoreVal').innerText = score;
        document.getElementById('speedVal').innerText = Math.floor(speed * 120);

        if (keys.ArrowLeft) targetX -= 0.2;
        if (keys.ArrowRight) targetX += 0.2;
        
        targetX = Math.max(-8, Math.min(8, targetX));
        
        currentX += (targetX - currentX) * 0.15;
        
        carGroup.position.x = currentX;
        carGroup.rotation.z = (targetX - currentX) * -0.5;

        lines.forEach(line => {
            line.position.z += speed * 2;
            if (line.position.z > 10) line.position.z = -190;
        });

        for (let i = enemies.length - 1; i >= 0; i--) {
            let e = enemies[i];
            e.position.z += speed * 2;

            if (Math.abs(e.position.z - carGroup.position.z) < 3 && Math.abs(e.position.x - carGroup.position.x) < 2) {
                gameOver();
            }

            if (e.position.z > 20) {
                scene.remove(e);
                enemies.splice(i, 1);
            }
        }
    }

    renderer.render(scene, camera);
}
animate();

function startGame() {
    enemies.forEach(e => scene.remove(e));
    enemies = [];
    score = 0;
    speed = 0.5;
    targetX = 0;
    currentX = 0;
    carGroup.position.x = 0;

    document.getElementById('startScreen').style.display = 'none';
    document.getElementById('gameOverScreen').style.display = 'none';
    isPlaying = true;

    spawnEnemy();
}

function gameOver() {
    isPlaying = false;
    document.getElementById('finalScore').innerText = score;
    document.getElementById('gameOverScreen').style.display = 'flex';
    
    document.body.style.animation = 'shake 0.3s';
    setTimeout(() => document.body.style.animation = '', 300);
}

document.getElementById('startBtn').addEventListener('click', startGame);
document.getElementById('restartBtn').addEventListener('click', startGame);

window.addEventListener('resize', () => {
    camera.aspect = window.innerWidth / window.innerHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(window.innerWidth, window.innerHeight);
});

/* ============================================
   EVALUTSIYA - THREE.JS 3D SCENE
   3D visualization for hero section
   ============================================ */

class EvalutsiyaScene {
    constructor() {
        this.container = document.getElementById('threeCanvas');
        
        if (!this.container) {
            console.warn('Three.js container not found');
            return;
        }

        // Scene setup
        this.scene = new THREE.Scene();
        this.camera = null;
        this.renderer = null;
        this.objects = [];
        this.particles = null;
        this.animationId = null;

        // Configuration
        this.config = {
            width: this.container.clientWidth,
            height: this.container.clientHeight,
            fov: 75,
            near: 0.1,
            far: 1000
        };

        this.init();
    }

    init() {
        try {
            this.setupCamera();
            this.setupRenderer();
            this.setupLights();
            this.createObjects();
            this.createParticles();
            this.addEventListeners();
            this.animate();
        } catch (error) {
            console.error('Error initializing Three.js scene:', error);
        }
    }

    setupCamera() {
        const aspect = this.config.width / this.config.height;
        this.camera = new THREE.PerspectiveCamera(
            this.config.fov,
            aspect,
            this.config.near,
            this.config.far
        );
        this.camera.position.z = 50;
    }

    setupRenderer() {
        this.renderer = new THREE.WebGLRenderer({
            canvas: this.container,
            antialias: true,
            alpha: true,
            precision: 'lowp'
        });

        this.renderer.setSize(this.config.width, this.config.height);
        this.renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
        this.renderer.setClearColor(0x050816, 0);
    }

    setupLights() {
        // Ambient light
        const ambientLight = new THREE.AmbientLight(0x00D9FF, 0.3);
        this.scene.add(ambientLight);

        // Point light 1
        const pointLight1 = new THREE.PointLight(0x00D9FF, 0.8, 100);
        pointLight1.position.set(30, 30, 40);
        this.scene.add(pointLight1);

        // Point light 2
        const pointLight2 = new THREE.PointLight(0x7C3AED, 0.6, 100);
        pointLight2.position.set(-30, -30, 40);
        this.scene.add(pointLight2);

        // Directional light
        const directionalLight = new THREE.DirectionalLight(0xFFFFFF, 0.4);
        directionalLight.position.set(10, 20, 30);
        this.scene.add(directionalLight);
    }

    createObjects() {
        // Central Sphere with glow
        const sphereGeometry = new THREE.IcosahedronGeometry(15, 4);
        const sphereMaterial = new THREE.MeshPhongMaterial({
            color: 0x00D9FF,
            emissive: 0x00D9FF,
            emissiveIntensity: 0.5,
            wireframe: false,
            flatShading: true
        });
        const sphere = new THREE.Mesh(sphereGeometry, sphereMaterial);
        sphere.rotation.x = Math.random() * Math.PI;
        sphere.rotation.y = Math.random() * Math.PI;
        this.scene.add(sphere);
        this.objects.push({
            mesh: sphere,
            rotationSpeed: { x: 0.001, y: 0.002 },
            name: 'sphere'
        });

        // Rotating rings
        const ringGroup = new THREE.Group();
        this.createRings(ringGroup);
        this.scene.add(ringGroup);
        this.objects.push({
            mesh: ringGroup,
            rotationSpeed: { x: 0, y: 0.003, z: 0.001 },
            name: 'ringGroup'
        });

        // Floating cubes
        const cubesGroup = new THREE.Group();
        this.createFloatingCubes(cubesGroup);
        this.scene.add(cubesGroup);
        this.objects.push({
            mesh: cubesGroup,
            rotationSpeed: { x: 0.001, y: 0.001, z: 0.002 },
            name: 'cubes'
        });

        // Octahedron
        const octahedronGeometry = new THREE.OctahedronGeometry(8, 2);
        const octahedronMaterial = new THREE.MeshPhongMaterial({
            color: 0x7C3AED,
            emissive: 0x7C3AED,
            emissiveIntensity: 0.3,
            wireframe: false
        });
        const octahedron = new THREE.Mesh(octahedronGeometry, octahedronMaterial);
        octahedron.position.set(25, -15, -20);
        this.scene.add(octahedron);
        this.objects.push({
            mesh: octahedron,
            rotationSpeed: { x: 0.002, y: 0.001, z: 0 },
            name: 'octahedron',
            orbit: { radius: 25, speed: 0.001, axis: 'y' }
        });
    }

    createRings(parent) {
        const ringColors = [0x00D9FF, 0x7C3AED, 0x00FFB2];
        
        for (let i = 0; i < 3; i++) {
            const ringGeometry = new THREE.TorusGeometry(20 + i * 10, 1, 32, 100);
            const ringMaterial = new THREE.MeshPhongMaterial({
                color: ringColors[i],
                emissive: ringColors[i],
                emissiveIntensity: 0.4
            });
            const ring = new THREE.Mesh(ringGeometry, ringMaterial);

            // Random rotations
            ring.rotation.x = Math.random() * Math.PI;
            ring.rotation.y = Math.random() * Math.PI;
            ring.rotation.z = Math.random() * Math.PI;

            parent.add(ring);
        }
    }

    createFloatingCubes(parent) {
        const cubeColors = [0x00D9FF, 0x7C3AED, 0x00FFB2];
        const positions = [
            [-20, 20, 0],
            [20, -20, 0],
            [0, 0, 30],
            [-15, -15, 20]
        ];

        positions.forEach((pos, index) => {
            const cubeGeometry = new THREE.BoxGeometry(4, 4, 4);
            const cubeMaterial = new THREE.MeshPhongMaterial({
                color: cubeColors[index % 3],
                emissive: cubeColors[index % 3],
                emissiveIntensity: 0.3
            });
            const cube = new THREE.Mesh(cubeGeometry, cubeMaterial);
            cube.position.set(pos[0], pos[1], pos[2]);
            cube.rotation.x = Math.random() * Math.PI;
            cube.rotation.y = Math.random() * Math.PI;
            parent.add(cube);
        });
    }

    createParticles() {
        const particleCount = 100;
        const particleGeometry = new THREE.BufferGeometry();
        const positions = new Float32Array(particleCount * 3);
        const colors = new Float32Array(particleCount * 3);

        for (let i = 0; i < particleCount * 3; i += 3) {
            positions[i] = (Math.random() - 0.5) * 200;
            positions[i + 1] = (Math.random() - 0.5) * 200;
            positions[i + 2] = (Math.random() - 0.5) * 200;

            const colorChoice = Math.random();
            if (colorChoice < 0.33) {
                colors[i] = 0;
                colors[i + 1] = 0.85;
                colors[i + 2] = 1;
            } else if (colorChoice < 0.66) {
                colors[i] = 0.49;
                colors[i + 1] = 0.22;
                colors[i + 2] = 0.93;
            } else {
                colors[i] = 0;
                colors[i + 1] = 1;
                colors[i + 2] = 0.71;
            }
        }

        particleGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));
        particleGeometry.setAttribute('color', new THREE.BufferAttribute(colors, 3));

        const particleMaterial = new THREE.PointsMaterial({
            size: 1,
            sizeAttenuation: true,
            vertexColors: true,
            transparent: true,
            opacity: 0.6
        });

        this.particles = new THREE.Points(particleGeometry, particleMaterial);
        this.scene.add(this.particles);
    }

    addEventListeners() {
        window.addEventListener('resize', () => this.onWindowResize());
        document.addEventListener('mousemove', (e) => this.onMouseMove(e));
    }

    onWindowResize() {
        const width = this.container.clientWidth;
        const height = this.container.clientHeight;

        this.config.width = width;
        this.config.height = height;

        this.camera.aspect = width / height;
        this.camera.updateProjectionMatrix();

        this.renderer.setSize(width, height);
    }

    onMouseMove(event) {
        if (!this.camera) return;

        const x = (event.clientX / window.innerWidth) * 2 - 1;
        const y = -(event.clientY / window.innerHeight) * 2 + 1;

        // Apply subtle camera movement
        this.camera.position.x += (x * 10 - this.camera.position.x) * 0.05;
        this.camera.position.y += (y * 10 - this.camera.position.y) * 0.05;
        this.camera.lookAt(this.scene.position);
    }

    animate = () => {
        this.animationId = requestAnimationFrame(this.animate);

        // Rotate objects
        this.objects.forEach(obj => {
            if (obj.rotationSpeed) {
                obj.mesh.rotation.x += obj.rotationSpeed.x;
                obj.mesh.rotation.y += obj.rotationSpeed.y;
                if (obj.rotationSpeed.z) {
                    obj.mesh.rotation.z += obj.rotationSpeed.z;
                }
            }

            // Orbital motion
            if (obj.orbit) {
                const time = Date.now() * obj.orbit.speed;
                if (obj.orbit.axis === 'y') {
                    obj.mesh.position.x = Math.cos(time) * obj.orbit.radius;
                    obj.mesh.position.z = Math.sin(time) * obj.orbit.radius;
                }
            }
        });

        // Rotate particles
        if (this.particles) {
            this.particles.rotation.x += 0.0001;
            this.particles.rotation.y += 0.0002;
        }

        this.renderer.render(this.scene, this.camera);
    }

    dispose() {
        if (this.animationId) {
            cancelAnimationFrame(this.animationId);
        }
        if (this.renderer) {
            this.renderer.dispose();
        }
    }
}

// Initialize scene when DOM is ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
        window.evalutsiyaScene = new EvalutsiyaScene();
    });
} else {
    window.evalutsiyaScene = new EvalutsiyaScene();
}

// Cleanup on page unload
window.addEventListener('beforeunload', () => {
    if (window.evalutsiyaScene) {
        window.evalutsiyaScene.dispose();
    }
});

console.log('%cEvalutsiya - Three.js Scene Loaded', 'color: #00D9FF; font-size: 14px; font-weight: bold;');

// hero-3d.js

document.addEventListener('DOMContentLoaded', () => {
    // Get the canvas element
    const canvas = document.getElementById('bg-canvas');
    if (!canvas) {
        console.error("3D Canvas not found!");
        return;
    }

    // 1. Scene, Camera, Renderer Setup
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({
        canvas: canvas,
        alpha: true, // Makes the canvas background transparent
        antialias: true // Smoothens the edges of objects
    });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2)); // Optimize for high-res screens

    // Move camera back a bit so we can see the scene
    camera.position.z = 5;

    // 2. Lighting
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x007bff, 1);
    directionalLight.position.set(5, 5, 5);
    scene.add(directionalLight);

    // 3. The 3D Objects
    const group = new THREE.Group();

    // Central Object: A complex, techy-looking shape (Icosahedron)
    const icosahedronGeometry = new THREE.IcosahedronGeometry(1, 0);
    const icosahedronMaterial = new THREE.MeshStandardMaterial({
        color: 0x007bff,
        wireframe: true,
        metalness: 0.5,
        roughness: 0.5
    });
    const centralObject = new THREE.Mesh(icosahedronGeometry, icosahedronMaterial);
    group.add(centralObject);

    // Surrounding Particles: Small spheres orbiting the center
    const particleGeometry = new THREE.SphereGeometry(0.05, 16, 16);
    const particleMaterial = new THREE.MeshStandardMaterial({
        color: 0x6c757d,
        metalness: 0.8,
        roughness: 0.2
    });

    for (let i = 0; i < 150; i++) {
        const particle = new THREE.Mesh(particleGeometry, particleMaterial);
        const [x, y, z] = Array(3).fill().map(() => THREE.MathUtils.randFloatSpread(4));
        particle.position.set(x, y, z);
        group.add(particle);
    }

    scene.add(group);

    // 4. Mouse Interaction
    const mouse = { x: 0, y: 0 };
    document.addEventListener('mousemove', (event) => {
        mouse.x = (event.clientX / window.innerWidth) * 2 - 1;
        mouse.y = -(event.clientY / window.innerHeight) * 2 + 1;
    });

    // 5. The Animation Loop
    const clock = new THREE.Clock();
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Animate the central object
        centralObject.rotation.x = elapsedTime * 0.2;
        centralObject.rotation.y = elapsedTime * 0.2;

        // Animate the group based on mouse position for a subtle parallax effect
        group.rotation.y = THREE.MathUtils.lerp(group.rotation.y, mouse.x * Math.PI * 0.1, 0.05);
        group.rotation.x = THREE.MathUtils.lerp(group.rotation.x, mouse.y * Math.PI * 0.1, 0.05);

        renderer.render(scene, camera);
        window.requestAnimationFrame(animate);
    };

    // 6. Handling Window Resizing
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    animate();
});
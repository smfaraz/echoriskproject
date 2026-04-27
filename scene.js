document.addEventListener('DOMContentLoaded', () => {
    // Basic setup
    const canvas = document.getElementById('three-canvas');
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(75, window.innerWidth / window.innerHeight, 0.1, 1000);
    const renderer = new THREE.WebGLRenderer({ canvas: canvas, antialias: true, alpha: true });

    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    
    // --- 3D Objects ---

    // Torus Knot for Hero
    const torusKnotGeometry = new THREE.TorusKnotGeometry(1, 0.3, 100, 16);
    const torusKnotMaterial = new THREE.MeshStandardMaterial({
        color: 0x007bff,
        metalness: 0.8,
        roughness: 0.3,
    });
    const torusKnot = new THREE.Mesh(torusKnotGeometry, torusKnotMaterial);
    torusKnot.position.set(2, 0, 0);
    scene.add(torusKnot);

    // Object 2: Icosahedron for Features
    const icosahedronGeometry = new THREE.IcosahedronGeometry(1.5, 0);
    const icosahedronMaterial = new THREE.MeshStandardMaterial({
        color: 0x28a745, // Accent color
        wireframe: true,
    });
    const icosahedron = new THREE.Mesh(icosahedronGeometry, icosahedronMaterial);
    icosahedron.position.set(-5, -12, -5); // Positioned further down the 'scroll path'
    scene.add(icosahedron);
    
    // Starfield
    const starGeometry = new THREE.BufferGeometry();
    const starCount = 5000;
    const posArray = new Float32Array(starCount * 3);
    for (let i = 0; i < starCount * 3; i++) {
        posArray[i] = (Math.random() - 0.5) * 30; // Spread stars out
    }
    starGeometry.setAttribute('position', new THREE.BufferAttribute(posArray, 3));
    const starMaterial = new THREE.PointsMaterial({ size: 0.015, color: 0xffffff });
    const starField = new THREE.Points(starGeometry, starMaterial);
    scene.add(starField);

    // --- Lighting ---
    const ambientLight = new THREE.AmbientLight(0xffffff, 0.5);
    scene.add(ambientLight);
    const pointLight = new THREE.PointLight(0xffffff, 1);
    pointLight.position.set(5, 5, 5);
    scene.add(pointLight);

    // --- GSAP Scroll-based Animation ---
    gsap.registerPlugin(ScrollTrigger);
    const tl = gsap.timeline({
        scrollTrigger: {
            trigger: "#content-container",
            start: "top top",
            end: "bottom bottom",
            scrub: 1, // Smooth scrubbing
        }
    });

    // Animate camera and objects based on scroll
    tl.to(camera.position, { z: 2, y: -4 })
      .to(camera.rotation, { x: -0.2 })
      .to(torusKnot.rotation, { x: 4, y: 4, z: 2 }, 0) // Rotate knot at the start (position 0)
      .to(camera.position, { x: -2, y: -10, z: 4 })
      .to(camera.rotation, { x: 0.1, y: -0.5 })
      .to(icosahedron.rotation, { x: 4, y: 4 }, 1); // Rotate icosahedron later in the timeline (position 1)

    // --- Mouse Parallax Effect ---
    let mouseX = 0, mouseY = 0;
    document.addEventListener('mousemove', (e) => {
        mouseX = (e.clientX / window.innerWidth) * 2 - 1;
        mouseY = -(e.clientY / window.innerHeight) * 2 + 1;
    });

    // --- Animation Loop ---
    const clock = new THREE.Clock();
    const animate = () => {
        const elapsedTime = clock.getElapsedTime();

        // Starfield animation
        starField.rotation.y = elapsedTime * 0.05;

        // Mouse parallax
        camera.position.x += (mouseX * 0.1 - camera.position.x) * 0.02;
        camera.position.y += (mouseY * 0.1 - camera.position.y) * 0.02;
        
        renderer.render(scene, camera);
        window.requestAnimationFrame(animate);
    };

    // --- Window Resize Handling ---
    window.addEventListener('resize', () => {
        camera.aspect = window.innerWidth / window.innerHeight;
        camera.updateProjectionMatrix();
        renderer.setSize(window.innerWidth, window.innerHeight);
        renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    });

    animate();
});
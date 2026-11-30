/* ==========================================
   BREW & BLOOM
   Premium 3D Coffee Pouring Experience
   Stage 1: Kettle and Ceramic Cup
========================================== */

const container = document.getElementById("brewing-animation");

if (container && typeof THREE !== "undefined") {

    // SCENE
    const scene = new THREE.Scene();

    const camera = new THREE.PerspectiveCamera(
        38,
        container.clientWidth / container.clientHeight,
        0.1,
        100
    );

    camera.position.set(0, 2.7, 10);
    camera.lookAt(0, 0.1, 0);

    const renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true
    });

    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.setSize(container.clientWidth, container.clientHeight);

    renderer.outputEncoding = THREE.sRGBEncoding;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.15;

    container.appendChild(renderer.domElement);

    // LIGHTING
    scene.add(new THREE.HemisphereLight(0xfff4e8, 0x463024, 2));

    const keyLight = new THREE.DirectionalLight(0xffffff, 3);
    keyLight.position.set(-3, 6, 5);
    scene.add(keyLight);

    const warmLight = new THREE.PointLight(0xe6a45f, 35, 15);
    warmLight.position.set(3, 3, 3);
    scene.add(warmLight);

    const rimLight = new THREE.DirectionalLight(0xffd8a8, 2);
    rimLight.position.set(4, 2, -4);
    scene.add(rimLight);

    // MATERIALS
    const steelMaterial = new THREE.MeshStandardMaterial({
        color: 0xc4c5c3,
        metalness: 0.88,
        roughness: 0.2
    });

    const darkMaterial = new THREE.MeshStandardMaterial({
        color: 0x29231e,
        metalness: 0.35,
        roughness: 0.3
    });

    const brassMaterial = new THREE.MeshStandardMaterial({
        color: 0xb88748,
        metalness: 0.8,
        roughness: 0.23
    });

    const ceramicMaterial = new THREE.MeshStandardMaterial({
        color: 0xf6ead8,
        metalness: 0.02,
        roughness: 0.22,
        side: THREE.DoubleSide
    });

    // ======================================
    // GOOSENECK KETTLE
    // ======================================

    const kettleGroup = new THREE.Group();
    scene.add(kettleGroup);

    kettleGroup.position.set(-1.45, 1.25, 0);
    kettleGroup.rotation.z = -0.16;

    // KETTLE BODY PROFILE
    const kettlePoints = [
        new THREE.Vector2(0, -0.75),
        new THREE.Vector2(0.35, -0.75),
        new THREE.Vector2(0.58, -0.65),
        new THREE.Vector2(0.72, -0.42),
        new THREE.Vector2(0.78, -0.12),
        new THREE.Vector2(0.76, 0.22),
        new THREE.Vector2(0.66, 0.48),
        new THREE.Vector2(0.48, 0.65),
        new THREE.Vector2(0.25, 0.72),
        new THREE.Vector2(0, 0.72)
    ];

    const kettleBody = new THREE.Mesh(
        new THREE.LatheGeometry(kettlePoints, 96),
        steelMaterial
    );

    kettleGroup.add(kettleBody);

    // KETTLE BASE
    const base = new THREE.Mesh(
        new THREE.CylinderGeometry(0.57, 0.62, 0.12, 64),
        darkMaterial
    );

    base.position.y = -0.72;
    kettleGroup.add(base);

    // BASE METAL TRIM
    const baseTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.59, 0.035, 12, 64),
        brassMaterial
    );

    baseTrim.rotation.x = Math.PI / 2;
    baseTrim.position.y = -0.65;
    kettleGroup.add(baseTrim);

    // KETTLE LID
    const lid = new THREE.Mesh(
        new THREE.SphereGeometry(
            0.49, 48, 24, 0, Math.PI * 2, 0, Math.PI / 2
        ),
        steelMaterial
    );

    lid.position.y = 0.67;
    kettleGroup.add(lid);

    // LID KNOB
    const knob = new THREE.Mesh(
        new THREE.SphereGeometry(0.13, 32, 24),
        darkMaterial
    );

    knob.scale.set(1, 0.7, 1);
    knob.position.y = 1.04;
    kettleGroup.add(knob);

    const knobTrim = new THREE.Mesh(
        new THREE.TorusGeometry(0.13, 0.025, 12, 32),
        brassMaterial
    );

    knobTrim.position.y = 0.98;
    kettleGroup.add(knobTrim);

    // GOOSE-NECK SPOUT
    const spoutCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.58, 0.25, 0),
        new THREE.Vector3(0.85, 0.35, 0),
        new THREE.Vector3(1.05, 0.58, 0),
        new THREE.Vector3(1.22, 0.72, 0),
        new THREE.Vector3(1.45, 0.68, 0),
        new THREE.Vector3(1.62, 0.48, 0),
        new THREE.Vector3(1.70, 0.25, 0)
    ]);

    const spout = new THREE.Mesh(
        new THREE.TubeGeometry(spoutCurve, 100, 0.105, 20, false),
        steelMaterial
    );

    kettleGroup.add(spout);

    // SPOUT TIP
    const spoutTip = new THREE.Mesh(
        new THREE.TorusGeometry(0.105, 0.025, 12, 32),
        brassMaterial
    );

    spoutTip.position.set(1.70, 0.25, 0);
    spoutTip.rotation.z = Math.PI / 2;
    kettleGroup.add(spoutTip);

    // KETTLE HANDLE
    const handleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(-0.48, 0.55, 0),
        new THREE.Vector3(-0.95, 0.75, 0),
        new THREE.Vector3(-1.15, 0.45, 0),
        new THREE.Vector3(-1.18, -0.05, 0),
        new THREE.Vector3(-0.95, -0.52, 0),
        new THREE.Vector3(-0.48, -0.55, 0)
    ]);

    const kettleHandle = new THREE.Mesh(
        new THREE.TubeGeometry(handleCurve, 80, 0.105, 20, false),
        darkMaterial
    );

    kettleGroup.add(kettleHandle);

    // HANDLE BRACKETS
    const bracketGeometry = new THREE.SphereGeometry(0.11, 24, 16);

    const upperBracket = new THREE.Mesh(bracketGeometry, brassMaterial);
    upperBracket.position.set(-0.52, 0.48, 0);
    kettleGroup.add(upperBracket);

    const lowerBracket = new THREE.Mesh(bracketGeometry, brassMaterial);
    lowerBracket.position.set(-0.52, -0.48, 0);
    kettleGroup.add(lowerBracket);

    // ======================================
    // CERAMIC COFFEE CUP
    // ======================================

    const cupGroup = new THREE.Group();
    scene.add(cupGroup);

    cupGroup.position.set(1.25, -0.72, 0);

    const cupPoints = [
        new THREE.Vector2(0, -0.68),
        new THREE.Vector2(0.42, -0.68),
        new THREE.Vector2(0.56, -0.62),
        new THREE.Vector2(0.64, -0.45),
        new THREE.Vector2(0.73, 0.05),
        new THREE.Vector2(0.81, 0.55),
        new THREE.Vector2(0.83, 0.65),
        new THREE.Vector2(0.72, 0.65),
        new THREE.Vector2(0.69, 0.52),
        new THREE.Vector2(0.62, 0.05),
        new THREE.Vector2(0.54, -0.42),
        new THREE.Vector2(0.45, -0.55),
        new THREE.Vector2(0, -0.55)
    ];

    const cup = new THREE.Mesh(
        new THREE.LatheGeometry(cupPoints, 96),
        ceramicMaterial
    );

    cupGroup.add(cup);

    // CUP RIM
    const cupRim = new THREE.Mesh(
        new THREE.TorusGeometry(0.775, 0.045, 16, 96),
        ceramicMaterial
    );

    cupRim.rotation.x = Math.PI / 2;
    cupRim.position.y = 0.63;
    cupGroup.add(cupRim);

    // CUP HANDLE
    const cupHandleCurve = new THREE.CatmullRomCurve3([
        new THREE.Vector3(0.72, 0.38, 0),
        new THREE.Vector3(1.05, 0.38, 0),
        new THREE.Vector3(1.25, 0.15, 0),
        new THREE.Vector3(1.25, -0.15, 0),
        new THREE.Vector3(1.05, -0.42, 0),
        new THREE.Vector3(0.67, -0.42, 0)
    ]);

    const cupHandle = new THREE.Mesh(
        new THREE.TubeGeometry(cupHandleCurve, 64, 0.09, 16, false),
        ceramicMaterial
    );

    cupGroup.add(cupHandle);

    // CUP FOOT
    const cupFoot = new THREE.Mesh(
        new THREE.TorusGeometry(0.43, 0.045, 12, 64),
        ceramicMaterial
    );

    cupFoot.rotation.x = Math.PI / 2;
    cupFoot.position.y = -0.65;
    cupGroup.add(cupFoot);

    // ======================================
    // ANIMATION
    // ======================================

    const clock = new THREE.Clock();

    function animate() {
        requestAnimationFrame(animate);

        const time = clock.getElapsedTime();

        // Subtle movement, not exaggerated spinning
        kettleGroup.position.y = 1.25 + Math.sin(time * 0.7) * 0.015;
        cupGroup.position.y = -0.72 + Math.sin(time * 0.7) * 0.008;

        renderer.render(scene, camera);
    }

    animate();

    // RESPONSIVE RESIZING
    window.addEventListener("resize", () => {
        const width = container.clientWidth;
        const height = container.clientHeight;

        if (!width || !height) return;

        camera.aspect = width / height;
        camera.updateProjectionMatrix();

        renderer.setSize(width, height);
    });
}
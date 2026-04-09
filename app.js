let scene, camera, renderer, controls;
let companyBuilding = {};
let departments = {};
let quantumElements = {};
let isRotating = true;
let animationId;
let neuralConnections = [];
let energyFields = [];

const departmentColors = {
    dev: 0x00ff88,
    design: 0x00d4ff,
    arte: 0xff00ff,
    marketing: 0xffa500
};

window.addEventListener('load', function() {
    setTimeout(() => {
        document.getElementById('loadingScreen').style.opacity = '0';
        setTimeout(() => {
            document.getElementById('loadingScreen').style.display = 'none';
        }, 500);
    }, 1000);
    
    init3D();
    initParticles();
    animateStats();
    initQuantumEffects();
    animate();
});

function init3D() {
    scene = new THREE.Scene();
    scene.fog = new THREE.Fog(0x0f0c29, 10, 100);

    camera = new THREE.PerspectiveCamera(
        75,
        window.innerWidth / window.innerHeight,
        0.1,
        1000
    );
    camera.position.set(15, 10, 15);

    renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true });
    renderer.setSize(window.innerWidth, window.innerHeight);
    renderer.setPixelRatio(window.devicePixelRatio);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.setClearColor(0x0f0c29, 1);
    document.getElementById('canvas-container').appendChild(renderer.domElement);

    controls = new THREE.OrbitControls(camera, renderer.domElement);
    controls.enableDamping = true;
    controls.dampingFactor = 0.05;
    controls.minDistance = 5;
    controls.maxDistance = 50;

    setupLighting();

    createRealCompanyStructure();

    window.addEventListener('resize', onWindowResize);
}

function setupLighting() {
    const ambientLight = new THREE.AmbientLight(0x404040, 0.6);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0xffffff, 1);
    directionalLight.position.set(10, 20, 10);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -20;
    directionalLight.shadow.camera.right = 20;
    directionalLight.shadow.camera.top = 20;
    directionalLight.shadow.camera.bottom = -20;
    scene.add(directionalLight);

    const coloredLights = [
        { color: 0x00ff88, position: [-10, 5, -10] },
        { color: 0x00d4ff, position: [10, 5, -10] },
        { color: 0xff00ff, position: [-10, 5, 10] },
        { color: 0xffd700, position: [10, 5, 10] }
    ];

    coloredLights.forEach(lightConfig => {
        const light = new THREE.PointLight(lightConfig.color, 0.5, 20);
        light.position.set(...lightConfig.position);
        light.castShadow = true;
        scene.add(light);
    });

    const spotLights = [
        { position: [0, 15, 0], target: [0, 0, 0] },
        { position: [15, 10, 15], target: [0, 0, 0] },
        { position: [-15, 10, -15], target: [0, 0, 0] }
    ];

    spotLights.forEach(spotConfig => {
        const spotLight = new THREE.SpotLight(0xffffff, 0.3, 30, Math.PI / 6, 0.5);
        spotLight.position.set(...spotConfig.position);
        spotLight.target.position.set(...spotConfig.target);
        spotLight.castShadow = true;
        scene.add(spotLight);
        scene.add(spotLight.target);
    });
}

function createCompanyStructure() {
    const baseGeometry = new THREE.BoxGeometry(30, 1, 30);
    const baseMaterial = new THREE.MeshPhongMaterial({ 
        color: 0x0a0e27,
        emissive: 0x00ff88,
        emissiveIntensity: 0.1,
        transparent: true,
        opacity: 0.8
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = -0.5;
    base.receiveShadow = true;
    scene.add(base);

    const platformGeometry = new THREE.CylinderGeometry(4, 4, 0.5, 32);
    const platformMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a1a2e,
        emissive: 0x00ff88,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.6
    });
    const platform = new THREE.Mesh(platformGeometry, platformMaterial);
    platform.position.set(0, 0.25, 0);
    platform.receiveShadow = true;
    scene.add(platform);
    createHolographicGrid();

    createQuantumDepartment('dev', -6, 0, -6, 'Desenvolvimento Quântico');
    createQuantumDepartment('design', 6, 0, -6, 'Design Holográfico');
    createQuantumDepartment('arte', -6, 0, 6, 'Arte Neural');
    createQuantumDepartment('marketing', 6, 0, 6, 'Marketing Digital');
    createQuantumDepartment('ia', 0, 0, -8, 'IA Central');
    createQuantumDepartment('vr', 0, 0, 8, 'Realidade Mista');

    createQuantumCentralTower();

    createNeuralConnections();

    createEnergyFields();

    addAdvancedDecorativeElements();

    createQuantumPortal();
}

function createQuantumDepartment(type, x, y, z, name) {
    const group = new THREE.Group();

    const coreGeometry = new THREE.IcosahedronGeometry(2, 1);
    const coreMaterial = new THREE.MeshPhongMaterial({
        color: departmentColors[type],
        emissive: departmentColors[type],
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.9,
        wireframe: false
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    core.position.set(x, 3, z);
    core.castShadow = true;
    group.add(core);

    const ringGeometry = new THREE.TorusGeometry(3, 0.3, 16, 100);
    const ringMaterial = new THREE.MeshPhongMaterial({
        color: departmentColors[type],
        emissive: departmentColors[type],
        emissiveIntensity: 0.5,
        transparent: true,
        opacity: 0.7
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.set(x, 3, z);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    const platformGeometry = new THREE.CylinderGeometry(4, 4, 0.5, 32);
    const platformMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a1a2e,
        emissive: departmentColors[type],
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.6
    });
    const platform = new THREE.Mesh(platformGeometry, platformMaterial);
    platform.position.set(x, 0.25, z);
    platform.receiveShadow = true;
    group.add(platform);

    for (let i = 0; i < 4; i++) {
        const angle = (i / 4) * Math.PI * 2;
        const columnGeometry = new THREE.CylinderGeometry(0.2, 0.2, 6, 8);
        const columnMaterial = new THREE.MeshPhongMaterial({
            color: departmentColors[type],
            emissive: departmentColors[type],
            emissiveIntensity: 0.8
        });
        const column = new THREE.Mesh(columnGeometry, columnMaterial);
        column.position.set(
            x + Math.cos(angle) * 3.5,
            3,
            z + Math.sin(angle) * 3.5
        );
        group.add(column);
    }

    const dataGeometry = new THREE.SphereGeometry(0.8, 16, 16);
    const dataMaterial = new THREE.MeshPhongMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.8,
        wireframe: true
    });
    const dataSphere = new THREE.Mesh(dataGeometry, dataMaterial);
    dataSphere.position.set(x, 6, z);
    group.add(dataSphere);

    createQuantumParticles(group, departmentColors[type], x, z);

    departments[type] = group;
    quantumElements[type] = { core, ring, dataSphere };
    scene.add(group);

    createHolographicText(name, x, 8, z);
}

function createQuantumCentralTower() {
    const group = new THREE.Group();

    const baseGeometry = new THREE.CylinderGeometry(5, 5, 2, 16);
    const baseMaterial = new THREE.MeshPhongMaterial({
        color: 0x0a0e27,
        emissive: 0xffd700,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.8
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 1;
    base.castShadow = true;
    group.add(base);

    const coreGeometry = new THREE.DodecahedronGeometry(3, 0);
    const coreMaterial = new THREE.MeshPhongMaterial({
        color: 0xff00ff,
        emissive: 0xff00ff,
        emissiveIntensity: 0.6,
        transparent: true,
        opacity: 0.9,
        wireframe: false
    });
    const core = new THREE.Mesh(coreGeometry, coreMaterial);
    core.position.y = 5;
    group.add(core);

    for (let i = 0; i < 3; i++) {
        const ringGeometry = new THREE.TorusGeometry(4 + i * 0.5, 0.2, 16, 100);
        const ringMaterial = new THREE.MeshPhongMaterial({
            color: i === 0 ? 0x00ff88 : i === 1 ? 0x00d4ff : 0xff00ff,
            emissive: i === 0 ? 0x00ff88 : i === 1 ? 0x00d4ff : 0xff00ff,
            emissiveIntensity: 0.8,
            transparent: true,
            opacity: 0.7
        });
        const ring = new THREE.Mesh(ringGeometry, ringMaterial);
        ring.position.set(0, 5 + i * 0.5, 0);
        ring.rotation.x = Math.PI / 2;
        group.add(ring);
    }

    const crystalGeometry = new THREE.OctahedronGeometry(2, 0);
    const crystalMaterial = new THREE.MeshPhongMaterial({
        color: 0x00ffff,
        emissive: 0x00ffff,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.8,
        refractioRatio: 0.98
    });
    const crystal = new THREE.Mesh(crystalGeometry, crystalMaterial);
    crystal.position.y = 10;
    group.add(crystal);

    const beamGeometry = new THREE.CylinderGeometry(0.1, 0.1, 15, 8);
    const beamMaterial = new THREE.MeshPhongMaterial({
        color: 0xffffff,
        emissive: 0xffffff,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.6
    });
    const beam = new THREE.Mesh(beamGeometry, beamMaterial);
    beam.position.y = 7.5;
    group.add(beam);

    companyBuilding.centralTower = group;
    quantumElements.centralTower = { core, crystal, beam };
    scene.add(group);
}

function createConnections() {
    const connectionMaterial = new THREE.MeshPhongMaterial({
        color: 0x00ff88,
        emissive: 0x00ff88,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.6
    });

        const connections = [
        { start: [-4, 1, 0], end: [4, 1, 0] }, 
        { start: [-4, 1, 0], end: [-4, 1, 0] },
        { start: [4, 1, 0], end: [4, 1, 0] },   
        { start: [-4, 1, 0], end: [4, 1, 0] }  
    ];

    connections.forEach(conn => {
        const points = [];
        points.push(new THREE.Vector3(conn.start[0], conn.start[1], conn.start[2]));
        points.push(new THREE.Vector3(conn.end[0], conn.end[1], conn.end[2]));
        
        const geometry = new THREE.TubeGeometry(
            new THREE.CatmullRomCurve3(points),
            20,
            0.2,
            8,
            false
        );
        const mesh = new THREE.Mesh(geometry, connectionMaterial);
        scene.add(mesh);
    });
}

function addDecorativeElements() {
    for (let i = 0; i < 8; i++) {
        const angle = (i / 8) * Math.PI * 2;
        const radius = 10;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        createTechTree(x, 0, z);
    }

    createGrid();
}

function createTechTree(x, y, z) {
    const group = new THREE.Group();

    const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 2);
    const trunkMaterial = new THREE.MeshPhongMaterial({ color: 0x4a4a4a });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, 1, z);
    group.add(trunk);

    const leavesGeometry = new THREE.IcosahedronGeometry(1, 0);
    const leavesMaterial = new THREE.MeshPhongMaterial({
        color: 0x00ff88,
        emissive: 0x00ff88,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.7
    });
    const leaves = new THREE.Mesh(leavesGeometry, leavesMaterial);
    leaves.position.set(x, 2.5, z);
    group.add(leaves);

    scene.add(group);
}

function createGrid() {
    const gridHelper = new THREE.GridHelper(30, 30, 0x00ff88, 0x004444);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);
}

function createDepartmentParticles(group, color, x, z) {
    const particleCount = 20;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = x + (Math.random() - 0.5) * 4;
        positions[i + 1] = Math.random() * 3;
        positions[i + 2] = z + (Math.random() - 0.5) * 4;
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        color: color,
        size: 0.1,
        transparent: true,
        opacity: 0.8
    });
    
    const particleSystem = new THREE.Points(particles, particleMaterial);
    group.add(particleSystem);
}

function createHolographicText(text, x, y, z) {
    const canvas = document.createElement('canvas');
    const context = canvas.getContext('2d');
    canvas.width = 512;
    canvas.height = 128;
    
    const gradient = context.createLinearGradient(0, 0, 512, 128);
    gradient.addColorStop(0, 'rgba(0, 255, 136, 0.1)');
    gradient.addColorStop(0.5, 'rgba(0, 212, 255, 0.2)');
    gradient.addColorStop(1, 'rgba(255, 0, 255, 0.1)');
    context.fillStyle = gradient;
    context.fillRect(0, 0, 512, 128);
    
    context.fillStyle = '#00ff88';
    context.font = 'bold 32px Orbitron';
    context.textAlign = 'center';
    context.shadowBlur = 20;
    context.shadowColor = '#00ff88';
    context.fillText(text, 256, 70);
    context.shadowBlur = 0;
    
    const texture = new THREE.CanvasTexture(canvas);
    const spriteMaterial = new THREE.SpriteMaterial({ 
        map: texture,
        transparent: true,
        opacity: 0.9,
        emissive: 0x00ff88,
        emissiveIntensity: 0.5
    });
    const sprite = new THREE.Sprite(spriteMaterial);
    sprite.position.set(x, y, z);
    sprite.scale.set(6, 1.5, 1);
    
    scene.add(sprite);
}

function createHolographicGrid() {
    const gridSize = 50;
    const gridDivisions = 20;
    
    const gridHelper = new THREE.GridHelper(gridSize, gridDivisions, 0x00ff88, 0x004444);
    gridHelper.position.y = 0.01;
    scene.add(gridHelper);
    
    const animatedGrid = new THREE.GridHelper(gridSize, gridDivisions, 0x00d4ff, 0x002244);
    animatedGrid.position.y = 0.02;
    animatedGrid.material.opacity = 0.5;
    animatedGrid.material.transparent = true;
    scene.add(animatedGrid);
}

function createQuantumParticles(group, color, x, z) {
    const particleCount = 50;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    const c = new THREE.Color(color);
    
    for (let i = 0; i < particleCount * 3; i += 3) {
        positions[i] = x + (Math.random() - 0.5) * 8;
        positions[i + 1] = Math.random() * 8;
        positions[i + 2] = z + (Math.random() - 0.5) * 8;
        
        colors[i] = c.r;
        colors[i + 1] = c.g;
        colors[i + 2] = c.b;
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.2,
        vertexColors: true,
        transparent: true,
        opacity: 0.8,
        blending: THREE.AdditiveBlending
    });
    
    const particleSystem = new THREE.Points(particles, particleMaterial);
    group.add(particleSystem);
}

function createNeuralConnections() {
    const departmentPositions = [
        { x: -6, z: -6 },
        { x: 6, z: -6 },
        { x: -6, z: 6 },
        { x: 6, z: 6 },
        { x: 0, z: -8 },
        { x: 0, z: 8 }
    ];
    
    departmentPositions.forEach((pos1, i) => {
        departmentPositions.forEach((pos2, j) => {
            if (i < j) {
                const connection = createNeuralConnection(pos1, pos2);
                neuralConnections.push(connection);
                scene.add(connection);
            }
        });
    });
}

function createNeuralConnection(pos1, pos2) {
    const points = [];
    const segments = 50;
    
    for (let i = 0; i <= segments; i++) {
        const t = i / segments;
        const x = pos1.x + (pos2.x - pos1.x) * t;
        const z = pos1.z + (pos2.z - pos1.z) * t;
        const y = Math.sin(t * Math.PI * 2) * 2 + 3;
        points.push(new THREE.Vector3(x, y, z));
    }
    
    const geometry = new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3(points),
        segments,
        0.1,
        8,
        false
    );
    
    const material = new THREE.MeshPhongMaterial({
        color: 0x00ff88,
        emissive: 0x00ff88,
        emissiveIntensity: 0.3,
        transparent: true,
        opacity: 0.6
    });
    
    return new THREE.Mesh(geometry, material);
}

function createEnergyFields() {
    const fieldPositions = [
        { x: 0, z: 0, radius: 8, color: 0x00ff88 },
        { x: -10, z: -10, radius: 5, color: 0x00d4ff },
        { x: 10, z: -10, radius: 5, color: 0xff00ff },
        { x: -10, z: 10, radius: 5, color: 0xffd700 },
        { x: 10, z: 10, radius: 5, color: 0xff6b6b }
    ];
    
    fieldPositions.forEach(fieldPos => {
        const field = createEnergyField(fieldPos);
        energyFields.push(field);
        scene.add(field);
    });
}

function createEnergyField(config) {
    const geometry = new THREE.SphereGeometry(config.radius, 32, 32);
    const material = new THREE.MeshPhongMaterial({
        color: config.color,
        emissive: config.color,
        emissiveIntensity: 0.2,
        transparent: true,
        opacity: 0.1,
        wireframe: true
    });
    
    const field = new THREE.Mesh(geometry, material);
    field.position.set(config.x, 3, config.z);
    
    return field;
}

function addAdvancedDecorativeElements() {
    for (let i = 0; i < 12; i++) {
        const angle = (i / 12) * Math.PI * 2;
        const radius = 15;
        const x = Math.cos(angle) * radius;
        const z = Math.sin(angle) * radius;
        
        createQuantumDataTree(x, 0, z);
    }
    
    for (let i = 0; i < 6; i++) {
        createOrbitalSatellite(i);
    }
}

function createQuantumDataTree(x, y, z) {
    const group = new THREE.Group();
    
    const trunkGeometry = new THREE.CylinderGeometry(0.3, 0.5, 4, 8);
    const trunkMaterial = new THREE.MeshPhongMaterial({
        color: 0x4a4a4a,
        emissive: 0x00ff88,
        emissiveIntensity: 0.1
    });
    const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial);
    trunk.position.set(x, 2, z);
    group.add(trunk);
    
    for (let i = 0; i < 3; i++) {
        const leafGeometry = new THREE.IcosahedronGeometry(1.5, 0);
        const leafMaterial = new THREE.MeshPhongMaterial({
            color: i === 0 ? 0x00ff88 : i === 1 ? 0x00d4ff : 0xff00ff,
            emissive: i === 0 ? 0x00ff88 : i === 1 ? 0x00d4ff : 0xff00ff,
            emissiveIntensity: 0.4,
            transparent: true,
            opacity: 0.8
        });
        const leaf = new THREE.Mesh(leafGeometry, leafMaterial);
        leaf.position.set(
            x + (Math.random() - 0.5) * 3,
            4 + Math.random() * 2,
            z + (Math.random() - 0.5) * 3
        );
        group.add(leaf);
    }
    
    scene.add(group);
}

function createOrbitalSatellite(index) {
    const group = new THREE.Group();
    
    const bodyGeometry = new THREE.BoxGeometry(1, 0.5, 1);
    const bodyMaterial = new THREE.MeshPhongMaterial({
        color: 0x00d4ff,
        emissive: 0x00d4ff,
        emissiveIntensity: 0.5
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    group.add(body);
    
    const panelGeometry = new THREE.BoxGeometry(3, 0.1, 1);
    const panelMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a1a2e,
        emissive: 0x00ff88,
        emissiveIntensity: 0.3
    });
    
    const panel1 = new THREE.Mesh(panelGeometry, panelMaterial);
    panel1.position.set(2, 0, 0);
    group.add(panel1);
    
    const panel2 = new THREE.Mesh(panelGeometry, panelMaterial);
    panel2.position.set(-2, 0, 0);
    group.add(panel2);
    
    const radius = 20;
    const angle = (index / 6) * Math.PI * 2;
    group.position.set(
        Math.cos(angle) * radius,
        8 + Math.random() * 4,
        Math.sin(angle) * radius
    );
    
    scene.add(group);
    quantumElements[`satellite${index}`] = group;
}

function createQuantumPortal() {
    const group = new THREE.Group();

    const ringGeometry = new THREE.TorusGeometry(3, 0.5, 16, 100);
    const ringMaterial = new THREE.MeshPhongMaterial({
        color: 0xff00ff,
        emissive: 0xff00ff,
        emissiveIntensity: 0.8,
        transparent: true,
        opacity: 0.7
    });
    const ring = new THREE.Mesh(ringGeometry, ringMaterial);
    ring.position.set(0, 5, -15);
    ring.rotation.x = Math.PI / 2;
    group.add(ring);

    const vortexGeometry = new THREE.ConeGeometry(2.5, 8, 8);
    const vortexMaterial = new THREE.MeshPhongMaterial({
        color: 0x00ffff,
        emissive: 0x00ffff,
        emissiveIntensity: 1.0,
        transparent: true,
        opacity: 0.6,
        side: THREE.DoubleSide
    });
    const vortex = new THREE.Mesh(vortexGeometry, vortexMaterial);
    vortex.position.set(0, 1, -15);
    vortex.rotation.x = Math.PI;
    group.add(vortex);

    quantumElements.portal = { ring, vortex };
    scene.add(group);
}

function createRealCompanyStructure() {
    const companyGroup = new THREE.Group();

    const baseGeometry = new THREE.BoxGeometry(40, 1, 30);
    const baseMaterial = new THREE.MeshPhongMaterial({
        color: 0x2a2a2a,
        emissive: 0x1a1a1a,
        emissiveIntensity: 0.1
    });
    const base = new THREE.Mesh(baseGeometry, baseMaterial);
    base.position.y = 0.5;
    base.receiveShadow = true;
    companyGroup.add(base);

    const buildingGeometry = new THREE.BoxGeometry(30, 50, 20);
    const buildingMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a1a2e,
        emissive: 0x0f0c29,
        emissiveIntensity: 0.05
    });
    const building = new THREE.Mesh(buildingGeometry, buildingMaterial);
    building.position.set(0, 25, 0);
    building.castShadow = true;
    building.receiveShadow = true;
    companyGroup.add(building);

    const glassGeometry = new THREE.BoxGeometry(29.5, 49.5, 0.5);
    const glassMaterial = new THREE.MeshPhongMaterial({
        color: 0x000033,
        emissive: 0x00ffff,
        emissiveIntensity: 0.4,
        transparent: true,
        opacity: 0.6
    });
    const glassFacade = new THREE.Mesh(glassGeometry, glassMaterial);
    glassFacade.position.set(0, 25, 10.25);
    companyGroup.add(glassFacade);

    for (let floor = 0; floor < 8; floor++) {
        for (let window = 0; window < 4; window++) {
            const windowGeometry = new THREE.BoxGeometry(2, 3, 0.3);
            const windowMaterial = new THREE.MeshPhongMaterial({
                color: 0x00ffff,
                emissive: 0x00ffff,
                emissiveIntensity: 0.8
            });
            const windowMesh = new THREE.Mesh(windowGeometry, windowMaterial);
            windowMesh.position.set(
                -6 + window * 4,
                8 + floor * 5,
                10.3
            );
            companyGroup.add(windowMesh);
        }
    }

    const signGroup = new THREE.Group();
    
    const signBackGeometry = new THREE.BoxGeometry(20, 4, 1);
    const signBackMaterial = new THREE.MeshPhongMaterial({
        color: 0x000000,
        emissive: 0x1a0033,
        emissiveIntensity: 0.5
    });
    const signBack = new THREE.Mesh(signBackGeometry, signBackMaterial);
    signBack.position.set(0, 48, 10.5);
    signGroup.add(signBack);

    const createTextSprite = (text, color, size) => {
        const canvas = document.createElement('canvas');
        const context = canvas.getContext('2d');
        canvas.width = 512;
        canvas.height = 128;
        
        context.fillStyle = 'rgba(0, 0, 0, 0.8)';
        context.fillRect(0, 0, 512, 128);
        
        context.fillStyle = color;
        context.font = 'bold 60px Arial';
        context.textAlign = 'center';
        context.textBaseline = 'middle';
        context.shadowBlur = 20;
        context.shadowColor = color;
        context.fillText(text, 256, 64);
        
        const texture = new THREE.CanvasTexture(canvas);
        const spriteMaterial = new THREE.SpriteMaterial({
            map: texture,
            emissive: color,
            emissiveIntensity: 1.0
        });
        const sprite = new THREE.Sprite(spriteMaterial);
        sprite.scale.set(size, size * 0.25, 1);
        return sprite;
    };

    const gameTechText = createTextSprite('GAME TECH', '#00ffff', 12);
    gameTechText.position.set(0, 48, 11);
    signGroup.add(gameTechText);

    companyGroup.add(signGroup);

    const logoGeometry = new THREE.BoxGeometry(3, 3, 0.5);
    const logoMaterial = new THREE.MeshPhongMaterial({
        color: 0xff00ff,
        emissive: 0xff00ff,
        emissiveIntensity: 1.0
    });
    const logo = new THREE.Mesh(logoGeometry, logoMaterial);
    logo.position.set(12, 48, 11);
    signGroup.add(logo);

    const doorGeometry = new THREE.BoxGeometry(4, 8, 1);
    const doorMaterial = new THREE.MeshPhongMaterial({
        color: 0x1a0033,
        emissive: 0x330066,
        emissiveIntensity: 0.3
    });
    const door = new THREE.Mesh(doorGeometry, doorMaterial);
    door.position.set(0, 4, 10.5);
    companyGroup.add(door);

    const neonLights = [];
    for (let i = 0; i < 6; i++) {
        const lightGeometry = new THREE.CylinderGeometry(0.1, 0.1, 50, 8);
        const lightMaterial = new THREE.MeshPhongMaterial({
            color: 0x00ffff,
            emissive: 0x00ffff,
            emissiveIntensity: 1.0,
            transparent: true,
            opacity: 0.8
        });
        const neonLight = new THREE.Mesh(lightGeometry, lightMaterial);
        neonLight.position.set(
            i < 3 ? -16 : 16,
            25,
            (i % 3) * 8 - 8
        );
        companyGroup.add(neonLight);
        neonLights.push(neonLight);
    }

    for (let i = 0; i < 8; i++) {
        const bushGeometry = new THREE.SphereGeometry(1.5, 8, 6);
        const bushMaterial = new THREE.MeshPhongMaterial({
            color: 0x003300,
            emissive: 0x00ff00,
            emissiveIntensity: 0.3
        });
        const bush = new THREE.Mesh(bushGeometry, bushMaterial);
        bush.position.set(
            (i % 4) * 10 - 15,
            1.5,
            Math.floor(i / 4) * 25 - 12.5
        );
        bush.scale.y = 0.8;
        companyGroup.add(bush);
    }

    for (let i = 0; i < 4; i++) {
        const personGroup = new THREE.Group();
        
        const bodyGeometry = new THREE.CylinderGeometry(0.3, 0.5, 2, 8);
        const bodyMaterial = new THREE.MeshPhongMaterial({
            color: 0x333333,
            emissive: 0x111111,
            emissiveIntensity: 0.1
        });
        const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
        body.position.y = 1;
        personGroup.add(body);
        
        const headGeometry = new THREE.SphereGeometry(0.3, 8, 6);
        const headMaterial = new THREE.MeshPhongMaterial({
            color: 0xffdbac,
            emissive: 0x442200,
            emissiveIntensity: 0.1
        });
        const head = new THREE.Mesh(headGeometry, headMaterial);
        head.position.y = 2.5;
        personGroup.add(head);
        
        personGroup.position.set(
            (i % 2) * 2 - 1,
            0,
            8 + i * 1.5
        );
        personGroup.rotation.y = Math.PI / 2;
        companyGroup.add(personGroup);
    }

    for (let i = 0; i < 5; i++) {
        const ceilingLightGeometry = new THREE.SphereGeometry(0.5, 8, 6);
        const ceilingLightMaterial = new THREE.MeshPhongMaterial({
            color: 0xffffff,
            emissive: 0xffffff,
            emissiveIntensity: 0.8
        });
        const ceilingLight = new THREE.Mesh(ceilingLightGeometry, ceilingLightMaterial);
        ceilingLight.position.set(
            -6 + i * 3,
            48,
            10.1
        );
        companyGroup.add(ceilingLight);
    }

    scene.add(companyGroup);
    
    companyBuilding.realCompany = companyGroup;
    quantumElements.neonLights = neonLights;
    quantumElements.signGroup = signGroup;
}

function initQuantumEffects() {
    createAmbientParticles();
    initAmbientAudio();
}

function createAmbientParticles() {
    const particleCount = 200;
    const particles = new THREE.BufferGeometry();
    const positions = new Float32Array(particleCount * 3);
    const colors = new Float32Array(particleCount * 3);
    
    for (let i = 0; i < particleCount; i++) {
        positions[i * 3] = (Math.random() - 0.5) * 50;
        positions[i * 3 + 1] = Math.random() * 20;
        positions[i * 3 + 2] = (Math.random() - 0.5) * 50;
        
        const color = new THREE.Color();
        color.setHSL(Math.random(), 1.0, 0.5);
        colors[i * 3] = color.r;
        colors[i * 3 + 1] = color.g;
        colors[i * 3 + 2] = color.b;
    }
    
    particles.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    particles.setAttribute('color', new THREE.BufferAttribute(colors, 3));
    
    const particleMaterial = new THREE.PointsMaterial({
        size: 0.1,
        vertexColors: true,
        transparent: true,
        opacity: 0.6,
        blending: THREE.AdditiveBlending
    });
    
    const particleSystem = new THREE.Points(particles, particleMaterial);
    scene.add(particleSystem);
    quantumElements.ambientParticles = particleSystem;
}

function initAmbientAudio() {
    console.log('Sistema de áudio quântico inicializado');
}

function initParticles() {
    const canvas = document.getElementById('particlesCanvas');
    const ctx = canvas.getContext('2d');
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;

    const particles = [];
    const particleCount = 50;

    for (let i = 0; i < particleCount; i++) {
        particles.push({
            x: Math.random() * canvas.width,
            y: Math.random() * canvas.height,
            size: Math.random() * 3 + 1,
            speedX: (Math.random() - 0.5) * 2,
            speedY: (Math.random() - 0.5) * 2,
            color: `hsl(${Math.random() * 360}, 100%, 50%)`,
            opacity: Math.random() * 0.5 + 0.5
        });
    }

    function animateParticles() {
        ctx.fillStyle = 'rgba(15, 12, 41, 0.1)';
        ctx.fillRect(0, 0, canvas.width, canvas.height);

        particles.forEach(particle => {
            particle.x += particle.speedX;
            particle.y += particle.speedY;

            if (particle.x < 0) particle.x = canvas.width;
            if (particle.x > canvas.width) particle.x = 0;
            if (particle.y < 0) particle.y = canvas.height;
            if (particle.y > canvas.height) particle.y = 0;

            ctx.beginPath();
            ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
            ctx.fillStyle = particle.color;
            ctx.globalAlpha = particle.opacity;
            ctx.fill();
            ctx.globalAlpha = 1;
        });

        requestAnimationFrame(animateParticles);
    }

    animateParticles();
}

function animateStats() {
    const statNumbers = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = entry.target;
                const finalValue = parseInt(target.getAttribute('data-value'));
                const duration = 2000;
                const increment = finalValue / (duration / 16);
                let currentValue = 0;
                
                const updateCounter = () => {
                    currentValue += increment;
                    if (currentValue < finalValue) {
                        target.textContent = Math.floor(currentValue).toLocaleString();
                        requestAnimationFrame(updateCounter);
                    } else {
                        target.textContent = finalValue.toLocaleString();
                    }
                };
                
                updateCounter();
                observer.unobserve(entry.target);
            }
        });
    });
    
    statNumbers.forEach(stat => observer.observe(stat));
}

function animate() {
    animationId = requestAnimationFrame(animate);
    
    if (isRotating) {
        scene.rotation.y += 0.001;
    }
    
    animateQuantumElements();
    animateDepartments();
    animateCentralTower();
    animateEnergyFields();
    animateSatellites();
    animatePortal();
    animateAmbientParticles();
    animateRealCompany();
    
    controls.update();
    renderer.render(scene, camera);
}

function animateQuantumElements() {
    Object.keys(quantumElements).forEach(key => {
        const element = quantumElements[key];
        
        if (element.core) {
            element.core.rotation.y += 0.01;
            element.core.rotation.x += 0.005;
        }
        
        if (element.ring) {
            element.ring.rotation.z += 0.02;
            element.ring.rotation.y += 0.01;
        }
        
        if (element.dataSphere) {
            element.dataSphere.position.y = 6 + Math.sin(Date.now() * 0.001) * 0.5;
            element.dataSphere.rotation.x += 0.02;
            element.dataSphere.rotation.y += 0.03;
        }
    });
}

function animateDepartments() {
    Object.values(departments).forEach((dept, index) => {
        const scale = 1 + Math.sin(Date.now() * 0.001 + index) * 0.02;
        dept.scale.set(scale, scale, scale);
        
        if (dept.children[1]) {
            dept.children[1].rotation.z += 0.02;
        }
    });
}

function animateCentralTower() {
    if (quantumElements.centralTower) {
        const { core, crystal, beam } = quantumElements.centralTower;
        
        if (core) {
            core.rotation.y += 0.005;
            core.rotation.x += 0.003;
        }
        
        if (crystal) {
            crystal.rotation.y += 0.02;
            crystal.rotation.x += 0.01;
            crystal.position.y = 10 + Math.sin(Date.now() * 0.002) * 0.3;
        }
        
        if (beam) {
            beam.material.opacity = 0.6 + Math.sin(Date.now() * 0.003) * 0.2;
        }
    }
}

function animateEnergyFields() {
    energyFields.forEach((field, index) => {
        field.rotation.y += 0.001 * (index + 1);
        field.material.opacity = 0.1 + Math.sin(Date.now() * 0.001 + index) * 0.05;
    });
}

function animateSatellites() {
    Object.keys(quantumElements).forEach(key => {
        if (key.startsWith('satellite')) {
            const satellite = quantumElements[key];
            const time = Date.now() * 0.0001;
            const radius = 20;
            const index = parseInt(key.replace('satellite', ''));
            const angle = (index / 6) * Math.PI * 2 + time;
            
            satellite.position.x = Math.cos(angle) * radius;
            satellite.position.z = Math.sin(angle) * radius;
            satellite.rotation.y += 0.01;
        }
    });
}

function animatePortal() {
    if (quantumElements.portal) {
        const { ring, vortex } = quantumElements.portal;
        
        if (ring) {
            ring.rotation.z += 0.02;
            ring.material.opacity = 0.7 + Math.sin(Date.now() * 0.002) * 0.2;
        }
        
        if (vortex) {
            vortex.rotation.y += 0.05;
            vortex.rotation.z += 0.02;
            vortex.scale.y = 1 + Math.sin(Date.now() * 0.003) * 0.1;
        }
    }
}

function animateAmbientParticles() {
    if (quantumElements.ambientParticles) {
        quantumElements.ambientParticles.rotation.y += 0.0005;
        
        const positions = quantumElements.ambientParticles.geometry.attributes.position.array;
        for (let i = 0; i < positions.length; i += 3) {
            positions[i + 1] += Math.sin(Date.now() * 0.001 + i) * 0.01;
        }
        quantumElements.ambientParticles.geometry.attributes.position.needsUpdate = true;
    }
}

function animateRealCompany() {
    if (quantumElements.neonLights) {
        quantumElements.neonLights.forEach((light, index) => {
            const intensity = 0.8 + Math.sin(Date.now() * 0.002 + index * 0.5) * 0.2;
            if (light.material) {
                light.material.opacity = intensity;
            }
        });
    }
    
    if (quantumElements.signGroup) {
        const signIntensity = 0.8 + Math.sin(Date.now() * 0.001) * 0.2;
        quantumElements.signGroup.children.forEach(child => {
            if (child.material && child.material.emissiveIntensity !== undefined) {
                child.material.emissiveIntensity = signIntensity;
            }
        });
    }
    
    if (companyBuilding.realCompany) {
        const windows = companyBuilding.realCompany.children.filter(child => 
            child.geometry && child.geometry.type === 'BoxGeometry' && 
            child.position.z > 10 && child.position.y < 45
        );
        
        windows.forEach((window, index) => {
            if (Math.random() < 0.001) {
                if (window.material) {
                    window.material.emissiveIntensity = window.material.emissiveIntensity > 0.5 ? 0.3 : 0.8;
                }
            }
        });
    }
}

function resetCamera() {
    camera.position.set(15, 10, 15);
    controls.reset();
}

function toggleRotation() {
    isRotating = !isRotating;
}

function changeView(view) {
    switch(view) {
        case 'front':
            camera.position.set(0, 5, 20);
            break;
        case 'top':
            camera.position.set(0, 25, 0);
            break;
        case 'side':
            camera.position.set(20, 5, 0);
            break;
    }
    controls.update();
}

function toggleDepartment(dept) {
    if (departments[dept]) {
        departments[dept].visible = !departments[dept].visible;
    }
}

function onWindowResize() {
    const container = document.getElementById('canvas-container');
    camera.aspect = container.clientWidth / container.clientHeight;
    camera.updateProjectionMatrix();
    renderer.setSize(container.clientWidth, container.clientHeight);
    
    const particlesCanvas = document.getElementById('particlesCanvas');
    particlesCanvas.width = window.innerWidth;
    particlesCanvas.height = window.innerHeight;
}

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

//TEXTURES
const textureLoader = new THREE.TextureLoader()

const doorColorTexture = textureLoader.load('/textures/door/color.jpg')
const doorAlphaTexture = textureLoader.load('/textures/door/alpha.jpg')
const doorAmbientOcclusionTexture = textureLoader.load('/textures/door/ambientOcclusion.jpg')
const doorHeightTexture = textureLoader.load('/textures/door/height.jpg')
const doorNormalTexture = textureLoader.load('/textures/door/normal.jpg')
const doorMetalnessTexture =textureLoader.load('/textures/door/metalness.jpg')
const doorRoughnessTexture =textureLoader.load('/textures/door/roughness.jpg')

//BRICKS TEXTURES
const bricksColorTexture = textureLoader.load('/textures/bricks/color.jpg')
const bricksAmbientOcclusionTexture =
textureLoader.load('/textures/bricks/ambientOcclusion.jpg')
const bricksNormalTexture =
textureLoader.load('/textures/bricks/normal.jpg')
const bricksRoughnessTexture =
textureLoader.load('/textures/bricks/roughness.jpg')

//FLOOR TEXTURES
const grassColorTexture = textureLoader.load('/textures/grass/color.jpg')
const grassAmbientOcclusionTexture =
textureLoader.load('/textures/grass/ambientOcclusion.jpg')
const grassNormalTexture = textureLoader.load('/textures/grass/normal.jpg')
const grassRoughnessTexture =
textureLoader.load('/textures/grass/roughness.jpg')

//TRUNK TEXTURE
const trunkMetallicTexture = textureLoader.load('/textures/trunk/trunk_metallic_map.png')
const trunkNormalTexture = textureLoader.load('/textures/trunk/trunk_normal_map.png')
const trunkRoughnessTexture = textureLoader.load('/textures/trunk/trunk_roughness_map.png')

//PINE LEAF TEXTURES
const pineleafMetallicTexture = textureLoader.load('/textures/pine leaf/pineleaf_metallic_map.png')
const pineleafNormalTexture = textureLoader.load('/textures/pine leaf/pineleaf_normal_map.png')
const pineleafRoughnessTexture = textureLoader.load('/textures/pine leaf/pineleaf_roughness_map.png')

//ROOF TEXTURE
const roofMetallicTexture = textureLoader.load('/textures/roof/rooff_metallic_map.png')
const roofNormalTexture = textureLoader.load('/textures/roof/roof_normal_map.png')
const roofRoughnessTexture = textureLoader.load('/textures/roof/roof_roughness_map.png')


//HOUSE CONTAINER
const house = new THREE.Group()
scene.add(house)

const walls = new THREE.Mesh(
    new THREE.BoxGeometry(4, 2.5, 4),
    new THREE.MeshStandardMaterial({
    map: bricksColorTexture,
    aoMap: bricksAmbientOcclusionTexture,
    normalMap: bricksNormalTexture,
    roughnessMap: bricksRoughnessTexture
    })
)
walls.geometry.setAttribute('uv2', new
THREE.Float32BufferAttribute(walls.geometry.attributes.uv.array, 2))
walls.position.y = 1.25
house.add(walls)

// Roof
const roofTexture = textureLoader.load('./roof.jpg')
const roof = new THREE.Mesh(
new THREE.ConeGeometry(3.5, 1, 4, 14),
new THREE.MeshStandardMaterial({ 
    map:roofTexture,
    normalMap: roofNormalTexture,
    roughnessMap: roofRoughnessTexture,
    metalnessMap: roofMetallicTexture,
    color: '#b35f45' })
)
roof.rotation.y = Math.PI * 0.25
roof.position.y = 2.5 + 0.5
house.add(roof)
roof.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(roof.geometry.attributes.uv.array, 2))


roof.geometry.setAttribute('uv2', new
THREE.Float32BufferAttribute(roof.geometry.attributes.uv.array, 2))

// Door
const door = new THREE.Mesh(
    new THREE.PlaneGeometry(2.2, 2.2, 100, 100),
    new THREE.MeshStandardMaterial({
    map: doorColorTexture,
    transparent: true,
    alphaMap: doorAlphaTexture,
    aoMap: doorAmbientOcclusionTexture,
    displacementMap: doorHeightTexture,
    displacementScale: 0.1,
    normalMap: doorNormalTexture,
    metalnessMap: doorMetalnessTexture,
    roughnessMap: doorRoughnessTexture
    })
)
door.geometry.setAttribute('uv2', new
THREE.Float32BufferAttribute(door.geometry.attributes.uv.array, 2))
door.position.y = 1
door.position.z = 2 + 0.01
house.add(door)

// Bushes
const bushGeometry = new THREE.SphereGeometry(1, 16, 16)

const bushTexture = textureLoader.load('./bush.jpg')
const bushMaterial = new THREE.MeshStandardMaterial({ 
    map: bushTexture
 })

const bush1 = new THREE.Mesh(bushGeometry, bushMaterial)
bush1.scale.set(0.5, 0.5, 0.5)
bush1.position.set(0.8, 0.2, 2.2)
const bush2 = new THREE.Mesh(bushGeometry, bushMaterial)
bush2.scale.set(0.25, 0.25, 0.25)
bush2.position.set(1.4, 0.1, 2.1)
const bush3 = new THREE.Mesh(bushGeometry, bushMaterial)
bush3.scale.set(0.4, 0.4, 0.4)
bush3.position.set(- 0.8, 0.1, 2.2)
const bush4 = new THREE.Mesh(bushGeometry, bushMaterial)
bush4.scale.set(0.15, 0.15, 0.15)
bush4.position.set(- 1, 0.05, 2.6)
house.add(bush1, bush2, bush3, bush4)

    walls.castShadow = true
    bush1.castShadow = true
    bush2.castShadow = true
    bush3.castShadow = true
    bush4.castShadow = true
// Graves
// Graves
const graves = new THREE.Group()
scene.add(graves)

const graveGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.2)
const graveMaterial = new THREE.MeshStandardMaterial({ color: '#b2b6b1' })

for (let i = 0; i < 50; i++) {
    const angle = Math.random() * Math.PI * 2 // Random angle
    const radius = 3 + Math.random() * 6 // Random radius

    // Calculate positions
    const x = Math.cos(angle) * radius
    const z = Math.sin(angle) * radius

    // Create grave mesh
    const grave = new THREE.Mesh(graveGeometry, graveMaterial)

    // Position and rotation
    grave.position.set(x, 0.3, z)
    grave.rotation.z = (Math.random() - 0.5) * 0.4
    grave.rotation.y = (Math.random() - 0.5) * 0.4

    // Enable shadows if needed
    grave.castShadow = true
    grave.receiveShadow = true

    // Add to the group
    graves.add(grave)
}

const floor = new THREE.Mesh(
    new THREE.PlaneGeometry(20, 20),
    new THREE.MeshStandardMaterial({
    map: grassColorTexture,
    aoMap: grassAmbientOcclusionTexture,
    normalMap: grassNormalTexture,
    roughnessMap: grassRoughnessTexture
    })
)
floor.geometry.setAttribute('uv2', new
THREE.Float32BufferAttribute(floor.geometry.attributes.uv.array, 2))
floor.rotation.x = - Math.PI * 0.5
floor.position.y = 0

grassColorTexture.repeat.set(8, 8)
grassAmbientOcclusionTexture.repeat.set(8, 8)
grassNormalTexture.repeat.set(8, 8)
grassRoughnessTexture.repeat.set(8, 8)

grassColorTexture.wrapS = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapS = THREE.RepeatWrapping
grassNormalTexture.wrapS = THREE.RepeatWrapping
grassRoughnessTexture.wrapS = THREE.RepeatWrapping
grassColorTexture.wrapT = THREE.RepeatWrapping
grassAmbientOcclusionTexture.wrapT = THREE.RepeatWrapping
grassNormalTexture.wrapT = THREE.RepeatWrapping
grassRoughnessTexture.wrapT = THREE.RepeatWrapping

scene.add(floor)


/**
* Ghosts
*/
const ghost1 = new THREE.PointLight('#ff00ff', 2, 3)
scene.add(ghost1)
const ghost2 = new THREE.PointLight('#00ffff', 2, 3)
scene.add(ghost2)
const ghost3 = new THREE.PointLight('#ffff00', 2, 3)
scene.add(ghost3)
/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight('#B9D5FF', 0.25)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light
const moonLight = new THREE.DirectionalLight('#B9D5FF', 0.3)
moonLight.position.set(4, 5, - 2)
gui.add(moonLight, 'intensity').min(0).max(1).step(0.001)
gui.add(moonLight.position, 'x').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'y').min(- 5).max(5).step(0.001)
gui.add(moonLight.position, 'z').min(- 5).max(5).step(0.001)
scene.add(moonLight)

// Door light
const doorLight = new THREE.PointLight('#ff7d46', 1, 7)
doorLight.position.set(0, 2.2, 2.7)
house.add(doorLight)

moonLight.castShadow = true
moonLight.shadow.mapSize.width = 1024
moonLight.shadow.mapSize.height = 1024
moonLight.shadow.camera.far = 15

doorLight.castShadow = true
doorLight.shadow.mapSize.width = 1024
doorLight.shadow.mapSize.height = 1024
doorLight.shadow.camera.far = 7

ghost1.castShadow = true
ghost1.shadow.mapSize.width = 1024
ghost1.shadow.mapSize.height = 1024
ghost1.shadow.camera.far = 7

ghost2.castShadow = true
ghost2.shadow.mapSize.width = 1024
ghost2.shadow.mapSize.height = 1024
ghost2.shadow.camera.far = 7

ghost3.castShadow = true
ghost3.shadow.mapSize.width = 1024 //256 before
ghost3.shadow.mapSize.height = 1024
ghost3.shadow.camera.far = 7


//OBJECTS
// --- Tree trunk --- //TEXTURE
const tree = new THREE.Group()
const trunkTexture = textureLoader.load('./trunk texture.jpg')

const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 4, 16)
const trunkMaterial = new THREE.MeshStandardMaterial({ 
    color: 0x8b4513, 
    map: trunkTexture,
    normalMap: trunkNormalTexture,
    roughnessMap: trunkRoughnessTexture,
    metalnessMap: trunkMetallicTexture,
    roughness: 0.6,
    metalness: 0.2
 })

const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
trunk.geometry.setAttribute('uv2', new
THREE.Float32BufferAttribute(trunk.geometry.attributes.uv.array, 2))
trunk.position.y = 1.5
tree.add(trunk)

trunk.castShadow = true
trunk.receiveShadow = false

//LEAF GROUP
const leafGroup = new THREE.Group()

//LEAF TEXTURE
const leafTexture = textureLoader.load('./pine tree.png')
const leafMaterial = new THREE.MeshStandardMaterial({ 
    map: leafTexture,
    normalMap: pineleafNormalTexture,
    roughnessMap: pineleafRoughnessTexture,
    metalnessMap: pineleafMetallicTexture,
    color: 0x228b22,
    roughness:5
})
//Tree leaves layer 1 (bottom)
const cone1 = new THREE.Mesh(
  new THREE.ConeGeometry(2, 2.5, 7),
  leafMaterial
)
cone1.position.y = 2.3
cone1.castShadow = true
leafGroup.add(cone1)

//Tree leaves layer 2 (middle)
const cone2 = new THREE.Mesh(
  new THREE.ConeGeometry(1.6, 1.5, 7),
  leafMaterial
)
cone2.position.y = 3.1
cone2.castShadow = true
leafGroup.add(cone2)

//Tree leaves layer 3 (top)
const cone3 = new THREE.Mesh(
  new THREE.ConeGeometry(1.2, 1.2,7),
  leafMaterial
)
cone3.position.y = 3.7
cone3.castShadow = true
leafGroup.add(cone3)



leafGroup.position.y = 1.8
tree.add(leafGroup)
cone1.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(cone1.geometry.attributes.uv.array, 2))
cone2.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(cone2.geometry.attributes.uv.array, 2))
cone3.geometry.setAttribute('uv2', new THREE.Float32BufferAttribute(cone3.geometry.attributes.uv.array, 2))
scene.add(tree)
tree.position.set(-7,0,-10)
tree.castShadow = true


const treePositions = [
  { x: -3, z: -2, scale: 1 },
  { x: 2, z: -2, scale: 0.9 },
  { x: 9, z: 9, scale: 1.2 },
  { x: 5, z: -5, scale: 0.8 },
  { x: -5, z: 7, scale: 0.8},
  { x: -7, z: 4, scale: 1}, 
  { x: -9, z: 8, scale: 0.8},
  { x: 8, z: 7, scale: 0.7},
  { x: 2, z: -8, scale: 0.8},
  { x: 4, z: 4, scale: 0.8},
  {x: -3, z: -6, scale: 1.3}
]

treePositions.forEach((pos) => {
  const newTree = tree.clone()
  newTree.position.set(pos.x, 0, pos.z)
  newTree.scale.setScalar(pos.scale)
  scene.add(newTree)
})
//Rain Particles
const rainGeometry = new THREE.BufferGeometry()
const rainCount = 7000

const positions = new Float32Array(rainCount * 3)
for (let i = 0; i < rainCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 20 // X spread
    positions[i + 1] = Math.random() * 30 + 5  // Y height
    positions[i + 2] = (Math.random() - 0.5) * 20 // Z spread
}
rainGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const rainMaterial = new THREE.PointsMaterial({
    color: 0x92bad2,
    size: 0.019,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
})
rainMaterial.sizeAttenuation = true;

const rain = new THREE.Points(rainGeometry, rainMaterial)
scene.add(rain)

//FOG
const fog = new THREE.Fog('#262837', 1, 15)
scene.fog = fog

//SHADOWS


/**
 * Sizes
 */
const sizes = {
    width: window.innerWidth,
    height: window.innerHeight
}

window.addEventListener('resize', () =>
{
    // Update sizes
    sizes.width = window.innerWidth
    sizes.height = window.innerHeight

    // Update camera
    camera.aspect = sizes.width / sizes.height
    camera.updateProjectionMatrix()

    // Update renderer
    renderer.setSize(sizes.width, sizes.height)
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
})

/**
 * Camera
 */
// Base camera
const camera = new THREE.PerspectiveCamera(75, sizes.width / sizes.height, 0.1, 100)
camera.position.x = 4
camera.position.y = 2
camera.position.z = 5
scene.add(camera)

// Controls
const controls = new OrbitControls(camera, canvas)
controls.enableDamping = true

/**
 * Renderer
 */
const renderer = new THREE.WebGLRenderer({
    canvas: canvas
})
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()
     // Animate Rain
    
    const rainPositions = rain.geometry.attributes.position.array
    const wind = new THREE.Vector2(0.05, 0.03) // (xSpeed, zSpeed)

    for (let i = 0; i < rainCount * 3; i += 3) {
    rainPositions[i] += wind.x      // move sideways
    rainPositions[i + 2] += wind.y  // move forward
    rainPositions[i + 1] -= 0.2     // move down

    // reset when below ground or far away
    if (rainPositions[i + 1] < 0) {
        rainPositions[i + 1] = 30
        rainPositions[i] = (Math.random() - 0.5) * 20
        rainPositions[i + 2] = (Math.random() - 0.5) * 20
    }
    }

    rain.geometry.attributes.position.needsUpdate = true
    // Ghosts
    const ghost1Angle = elapsedTime * 0.5
    ghost1.position.x = Math.cos(ghost1Angle) * 4
    ghost1.position.z = Math.sin(ghost1Angle) * 4
    ghost1.position.y = Math.sin(elapsedTime * 3)
    const ghost2Angle = - elapsedTime * 0.32
    ghost2.position.x = Math.cos(ghost2Angle) * 5
    ghost2.position.z = Math.sin(ghost2Angle) * 5
    ghost2.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime *
    2.5)
    const ghost3Angle = - elapsedTime * 0.18
    ghost3.position.x = Math.cos(ghost3Angle) * (7 + Math.sin(elapsedTime *
    0.32))
    ghost3.position.z = Math.sin(ghost3Angle) * (7 + Math.sin(elapsedTime *
    0.5))
    ghost3.position.y = Math.sin(elapsedTime * 4) + Math.sin(elapsedTime *
    2.5)

    // Render
    renderer.render(scene, camera)
    renderer.setClearColor('#262837')

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}
renderer.shadowMap.enabled = true
renderer.shadowMap.type = THREE.PCFSoftShadowMap

tick()
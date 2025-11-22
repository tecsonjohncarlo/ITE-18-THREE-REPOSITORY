import * as THREE from 'three'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import * as dat from 'lil-gui'
import { pingpong } from 'three/src/math/MathUtils.js'

/**
 * Base
 */
// Debug
const gui = new dat.GUI()

// Canvas
const canvas = document.querySelector('canvas.webgl')

// Scene
const scene = new THREE.Scene()

/**
 * Lights
 */
// Ambient light
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)
scene.add(ambientLight)

// Directional light
const directionalLight = new THREE.DirectionalLight(0xffffff, 0.3)
directionalLight.position.set(13, 6, 20)
gui.add(directionalLight, 'intensity').min(0).max(1).step(0.001)
gui.add(directionalLight.position, 'x').min(- 5).max(20).step(0.001)
gui.add(directionalLight.position, 'y').min(- 5).max(20).step(0.001)
gui.add(directionalLight.position, 'z').min(- 5).max(20).step(0.001)
scene.add(directionalLight)

directionalLight.shadow.radius = 10
directionalLight.castShadow = true
directionalLight.shadow.mapSize.width = 1024
directionalLight.shadow.mapSize.height = 2024
//HELPER 
const directionalLightCameraHelper = new THREE.CameraHelper(directionalLight.shadow.camera)
scene.add(directionalLightCameraHelper)
directionalLightCameraHelper.visible = false

directionalLight.shadow.camera.far = 50
directionalLight.shadow.camera.near = 6

directionalLight.shadow.camera.top = 20
directionalLight.shadow.camera.right = 20
directionalLight.shadow.camera.bottom = - 20
directionalLight.shadow.camera.left = - 20

directionalLight.shadow.radius = 20

directionalLight.castShadow = true

//SPOT LIGHT 
const spotLight = new THREE.SpotLight(0xffffff, 0.4, 10, Math.PI * 0.3)
spotLight.castShadow = true
spotLight.position.set(0, 2, 1.5)
scene.add(spotLight)
scene.add(spotLight.target)
//helper
const spotLightCameraHelper = new THREE.CameraHelper(spotLight.shadow.camera)
scene.add(spotLightCameraHelper)

spotLight.shadow.mapSize.width = 1024
spotLight.shadow.mapSize.height = 1024

spotLight.shadow.camera.fov = 30
spotLight.shadow.camera.near = 1
spotLight.shadow.camera.far = 6
spotLightCameraHelper.visible = false

spotLight.castShadow = true
spotLight.visible = false

//POINTLIGHT

const pointLight = new THREE.PointLight(0xfc6400,1)
pointLight.castShadow = true
pointLight.position.set(-1, 1,0)
gui.add(pointLight, 'intensity').min(0).max(2)
scene.add(pointLight)

pointLight.shadow.radius =  6
const pointLightCameraHelper = new THREE.CameraHelper(pointLight.shadow.camera)
scene.add(pointLightCameraHelper)

pointLight.shadow.mapSize.width = 1024
pointLight.shadow.mapSize.height = 1024

pointLight.shadow.camera.near = 0.1
pointLight.shadow.camera.far = 1.6
pointLightCameraHelper.visible = false

pointLight.castShadow = true

//MATERIALS 
const material = new THREE.MeshStandardMaterial()
material.roughness = 1
gui.add(material, 'metalness').min(0).max(1).step(0.001)
gui.add(material, 'roughness').min(0).max(1).step(0.001)

//OBJECTS
// --- Tree trunk --- //TEXTURE
const tree = new THREE.Group()
const textureLoader = new THREE.TextureLoader()
const trunkTexture = textureLoader.load('../trunk texture.jpg')

const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 4, 16)
const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, map: trunkTexture })
const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
trunk.position.y = 1.5
tree.add(trunk)

trunk.castShadow = true
trunk.receiveShadow = false
//WOOD
const wood = new THREE.Group()
const wood1 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1, 16),
    trunkMaterial
)
wood1.position.set(-0.7,-0.3,-0.45)
wood1.rotation.set(Math.PI / 3, 0,0)
wood.add(wood1)

const wood2 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1, 16),
    trunkMaterial
)
wood2.position.set(-1.1,-0.4, -0.1)
wood2.rotation.set(Math.PI / 2, -0.1,-1)
wood.add(wood2)

const wood3 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1, 16),
    trunkMaterial
)
wood3.position.set(-0.3, -0.4, -0.3)
wood3.rotation.set(0, Math.PI / 4, Math.PI / 2) 
wood.add(wood3)

const wood4 = new THREE.Mesh(
    new THREE.CylinderGeometry(0.2, 0.2, 1, 16),
    trunkMaterial
)
wood4.position.set(-1, -0.2, 0.2)
wood4.rotation.set(-Math.PI/12, Math.PI /2, -Math.PI / 3)
wood.add(wood4)

scene.add(wood)

//LEAF GROUP
const leafGroup = new THREE.Group()

const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 })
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
scene.add(tree)
tree.position.set(-7,0,-10)
tree.castShadow = true

const treePositions = [
  { x: -5, z: -8, scale: 1.0 },
  { x: 2, z: -6, scale: 0.9 },
  { x: 7, z: -10, scale: 1.2 },
  { x: -2, z: -4, scale: 0.8 },
  { x:9, z: -12, scale: 0.8},
  { x:5, z: 10, scale: 0.8}, 
  { x:-5, z: 12, scale: 0.8},
  { x:5, z: -10, scale: 0.7},
  { x:0, z: 12, scale: 0.8},
  { x:3, z: 12, scale: 0.8},
  {x: -14, z: 13, scale: 1.5}
]

treePositions.forEach((pos) => {
  const newTree = tree.clone()
  newTree.position.set(pos.x, 0, pos.z)
  newTree.scale.setScalar(pos.scale)
  scene.add(newTree)
})
//SNOWMAN
const snowman = new THREE.Group()
const snowmanLowerBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.5, 32, 32),
    material
)
snowmanLowerBody.castShadow = true

const snowmanUpperBody = new THREE.Mesh(
    new THREE.SphereGeometry(0.35, 32, 32),
    material
)
snowmanUpperBody.position.y = 0.65
snowmanUpperBody.castShadow = true

//SNOWMAN DETAILS
const detailMaterial = new THREE.MeshStandardMaterial({ color: 0x000000 })
//eyes
const eye = new THREE.SphereGeometry(0.04, 16, 16)
const leftEye = new THREE.Mesh(eye, detailMaterial)
const rightEye = new THREE.Mesh(eye, detailMaterial)

// eyes position
leftEye.position.set(-0.1, 0.75, 0.32)
rightEye.position.set(0.1, 0.75, 0.32)
snowman.add(leftEye, rightEye)

// snowman buttons
const buttonGeometry = new THREE.SphereGeometry(0.05, 16, 16)
const button1 = new THREE.Mesh(buttonGeometry, detailMaterial)
const button2 = new THREE.Mesh(buttonGeometry, detailMaterial)
const button3 = new THREE.Mesh(buttonGeometry, detailMaterial)
button1.position.set(0, 0.38, 0.35)
button2.position.set(0, 0.20, 0.48)
button3.position.set(0, -0.05, 0.5)

snowman.add(button1, button2, button3)

// Nose (carrot)
const noseGeometry = new THREE.ConeGeometry(0.05, 0.2, 16)
const noseMaterial = new THREE.MeshStandardMaterial({ color: 0xffa500 }) // orange
const nose = new THREE.Mesh(noseGeometry, noseMaterial)
nose.position.set(0, 0.7, 0.4)
nose.rotation.x = Math.PI / 2
snowman.add(nose)

scene.fog = new THREE.Fog(0xddefff, 5, 30)
scene.background = new THREE.Color(0xddefff)

//BAKED SHADOW
const shadowtextureLoader = new THREE.TextureLoader()
const bakedShadow = shadowtextureLoader.load('./textures/bakedShadow.jpg')
// const plane = new THREE.Mesh(
// new THREE.PlaneGeometry(5, 5),
// new THREE.MeshBasicMaterial({
// map: bakedShadow
// })
// )
const plane = new THREE.Mesh(
    new THREE.PlaneGeometry(30, 30),
    material
)
const simpleShadow = shadowtextureLoader.load('/textures/simpleShadow.jpg')
plane.receiveShadow = true

plane.rotation.x = - Math.PI * 0.5
plane.position.y = - 0.5

const snowmanShadow = new THREE.Mesh(
    new THREE.PlaneGeometry(1.5, 1.5),
    new THREE.MeshBasicMaterial({
        color: 0x000000,
        transparent: true,
        alphaMap: simpleShadow
    })
)
snowmanShadow.rotation.x = - Math.PI * 0.5
snowmanShadow.position.y = snowmanShadow.position.y + 0.01

snowman.add(snowmanLowerBody)
snowman.add(snowmanUpperBody)
scene.add(snowman, snowmanShadow, plane)

/**
 * Snow Particles
 */
const snowGeometry = new THREE.BufferGeometry()
const snowCount = 10000

const positions = new Float32Array(snowCount * 3)
for (let i = 0; i < snowCount * 3; i += 3) {
    positions[i] = (Math.random() - 0.5) * 60 // X spread
    positions[i + 1] = Math.random() * 30 + 5  // Y height
    positions[i + 2] = (Math.random() - 0.5) * 60 // Z spread
}
snowGeometry.setAttribute('position', new THREE.BufferAttribute(positions, 3))

const snowMaterial = new THREE.PointsMaterial({
    color: 0xffffff,
    size: 0.1,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
})

const snow = new THREE.Points(snowGeometry, snowMaterial)
scene.add(snow)

//FIRE PARTICLES 
const fireGeometry = new THREE.BufferGeometry()
const fireCount = 70

const fireSpeeds = new Float32Array(fireCount)
for (let i = 0; i < fireCount; i++) {
    fireSpeeds[i] = 0.005 + Math.random() * 0.015 // Random upward speed
}

const firepositions = new Float32Array(fireCount * 3)
for (let i = 0; i < fireCount * 3; i += 3) {
    firepositions[i] = (Math.random() - 0.1)  // X spread
    firepositions[i + 1] = -5.5 + Math.random() * 0.5 // Y height
    firepositions[i + 2] = (Math.random() - 0.5) * 2 // Z spread
}
fireGeometry.setAttribute('position', new THREE.BufferAttribute(firepositions, 3))

const fireMaterial = new THREE.PointsMaterial({
    color: 0xfc6400,
    size: 0.09,
    transparent: true,
    opacity: 0.9,
    depthWrite: false
})

const fire = new THREE.Points(fireGeometry, fireMaterial)
fire.position.set(-0.9, -0.3, -0.2)
scene.add(fire)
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
camera.position.x = 1
camera.position.y = 1
camera.position.z = 2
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
renderer.shadowMap.type = THREE.PCFSoftShadowMap
renderer.shadowMap.enabled = true //activate shadow maps


renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

//ANIMATE
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update controls
    controls.update()
    
    //Update the Snowman 
    snowman.position.set((Math.cos(elapsedTime) * 2.5),(Math.abs(Math.sin(elapsedTime * 3))),(Math.sin(elapsedTime) * 2.5) )
   
    // Make snowman face the light
    const lookAtPos = new THREE.Vector3(pointLight.position.x, snowman.position.y, pointLight.position.z)
    snowman.lookAt(lookAtPos)
    //Update Shadow
    snowmanShadow.position.x = snowman.position.x
    snowmanShadow.position.z = snowman.position.z
    snowmanShadow.material.opacity = (1 - snowmanShadow.position.y) * 0.3
    
    // Animate snow
const snowPositions = snow.geometry.attributes.position.array
for (let i = 0; i < snowCount * 3; i += 3) {
    snowPositions[i + 1] -= 0.01 // fall speed

    // Reset snowflake to the top when it hits the "ground"
    if (snowPositions[i + 1] < -2) {
        snowPositions[i + 1] = 30
    }
}
snow.geometry.attributes.position.needsUpdate = true

// Animate fire
const firePositions = fire.geometry.attributes.position.array
for (let i = 0; i < fireCount; i++) {
    const index = i * 3
    firePositions[index + 1] += fireSpeeds[i] //particle speed

    // Reset fire to the bottom when it goes too high
    if (firePositions[index + 1] > 5) {
        firePositions[index + 1] = -0.5 + Math.random() * 0.5
        firePositions[index] = (Math.random() - 0.5) * 0.3 // slight x variation
        firePositions[index + 2] = (Math.random() - 0.5) * 0.3 // slight z variation
    }
}
fire.geometry.attributes.position.needsUpdate = true

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
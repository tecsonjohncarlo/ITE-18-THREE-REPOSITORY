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

/**
 * Lights
 */
//AMBIENT LIGHT
const ambientLight = new THREE.AmbientLight(0xffffff, 0.5)
scene.add(ambientLight)

gui.add(ambientLight, 'intensity').min(0).max(1).step(0.001)

//DIRECTIONAL LIGHT
const directionalLight = new THREE.DirectionalLight(0x00fffc, 0.3)
scene.add(directionalLight)
gui.add(directionalLight, 'intensity').min(0).max(1).step(0.001)
directionalLight.position.set(1, 0.25,0)
//HELPER
const directionalLightHelper = new
THREE.DirectionalLightHelper(directionalLight, 0.2)
scene.add(directionalLightHelper)

//HEMISPHERE LIGHT 
const hemisphereLight = new THREE.HemisphereLight(0xff0000, 0x0000ff, 0.3)
scene.add(hemisphereLight)
gui.add(hemisphereLight, 'intensity').min(0).max(1).step(0.001)
//HELPER
const hemisphereLightHelper = new
THREE.HemisphereLightHelper(hemisphereLight, 0.2)
scene.add(hemisphereLightHelper)

//POINT LIGHT
const pointLight = new THREE.PointLight(0xff9000, 0.5, 10, 2)
scene.add(pointLight)
pointLight.position.set(3, 0.5, 2)
gui.add(pointLight, 'intensity').min(0).max(5).step(0.001)
//HELPER
const pointLightHelper = new THREE.PointLightHelper(pointLight, 0.2)
scene.add(pointLightHelper)

// // RECT AREA LIGHT
// const rectAreaLight = new THREE.RectAreaLight(0x4e00ff, 2, 1, 1)
// scene.add(rectAreaLight)
// rectAreaLight.position.set(-1.5, 0, 1.5)
// rectAreaLight.lookAt(new THREE.Vector3())
// gui.add(rectAreaLight, 'intensity')

//SPOT LIGHT 
// const spotLight = new THREE.SpotLight(0x78ff00, 0.5, 10, Math.PI * 0.1, 0.25, 1)
// spotLight.position.set(0, 2, 3)
// scene.add(spotLight)
// gui.add(spotLight, 'intensity')
// spotLight.target.position.x = -0.75
// scene.add(spotLight.target)
// //HELPER
// const spotLightHelper = new THREE.SpotLightHelper(spotLight)
// scene.add(spotLightHelper)
/**
 * Objects
 */
// Material
const material = new THREE.MeshStandardMaterial()
material.roughness = 0.4

// Objects
// const sphere = new THREE.Mesh(
//     new THREE.SphereGeometry(0.5, 32, 32),
//     material
// )
// sphere.position.x = - 1.5

// const cube = new THREE.Mesh(
//     new THREE.BoxGeometry(0.75, 0.75, 0.75),
//     material
// )

// const torus = new THREE.Mesh(
//     new THREE.TorusGeometry(0.3, 0.2, 32, 64),
//     material
// )
// torus.position.x = 1.5

// const plane = new THREE.Mesh(
//     new THREE.PlaneGeometry(5, 5),
//     material
// )
// plane.rotation.x = - Math.PI * 0.5
// plane.position.y = - 0.65

// scene.add(sphere, cube, torus, plane)

//Ground 
const ground = new THREE.Mesh(
    new THREE.CircleGeometry(7, 32),
    new THREE.MeshStandardMaterial({ color: 0xf2d4c2 })
)
ground.rotation.x = -Math.PI / 2
ground.position.y = 0
scene.add(ground)

// --- Tree trunk --- //TEXTURE
const textureLoader = new THREE.TextureLoader()
const trunkTexture = textureLoader.load('./trunk texture.jpg')

const trunkGeometry = new THREE.CylinderGeometry(0.2, 0.3, 5, 16)
const trunkMaterial = new THREE.MeshStandardMaterial({ color: 0x8b4513, map: trunkTexture })
const trunk = new THREE.Mesh(trunkGeometry, trunkMaterial)
trunk.position.y = 2.5
scene.add(trunk)

//LEAF GROUP
const leafGroup = new THREE.Group()

const leafMaterial = new THREE.MeshStandardMaterial({ color: 0x228b22 })
// --- Tree leaves layer 1 (bottom) ---
const cone1 = new THREE.Mesh(
  new THREE.ConeGeometry(2, 2.5, 7),
  leafMaterial
)
cone1.position.y = 2.3
leafGroup.add(cone1)

// --- Tree leaves layer 2 (middle) ---
const cone2 = new THREE.Mesh(
  new THREE.ConeGeometry(1.6, 1.5, 7),
  leafMaterial
)
cone2.position.y = 3.1
leafGroup.add(cone2)

// --- Tree leaves layer 3 (top) ---
const cone3 = new THREE.Mesh(
  new THREE.ConeGeometry(1.2, 1.2,7),
  leafMaterial
)
cone3.position.y = 3.7
leafGroup.add(cone3)

leafGroup.position.y = 1.8
scene.add(leafGroup)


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
renderer.setSize(sizes.width, sizes.height)
renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))

/**
 * Animate
 */
const clock = new THREE.Clock()

const tick = () =>
{
    const elapsedTime = clock.getElapsedTime()

    // Update objects
    // sphere.rotation.y = 0.1 * elapsedTime
    // cube.rotation.y = 0.1 * elapsedTime
    // torus.rotation.y = 0.1 * elapsedTime

    // sphere.rotation.x = 0.15 * elapsedTime
    // cube.rotation.x = 0.15 * elapsedTime
    // torus.rotation.x = 0.15 * elapsedTime

    // Update controls
    controls.update()

    // Render
    renderer.render(scene, camera)

    // Call tick again on the next frame
    window.requestAnimationFrame(tick)
}

tick()
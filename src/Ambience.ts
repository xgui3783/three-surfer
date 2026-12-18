import * as THREE from 'three'
import IAnimatable from './Animatable'

export default class Ambience implements IAnimatable{

  private direction1: THREE.DirectionalLight
  private direction2: THREE.DirectionalLight
  private ambience: THREE.AmbientLight
  private origin: THREE.Object3D

  // threejs switched to physically-correct lighting (useLegacyLights removed in
  // r165), which effectively divides direct-light contribution by ~PI compared
  // to the pre-r155 model these intensities were tuned for. Scaling by PI
  // restores the previous brightness. Tweak `intensityMultiplier` to taste.
  static intensityMultiplier = Math.PI

  constructor(_origin: THREE.Object3D){
    this.origin = _origin
    this.setupLight()
  }

  setupLight(){
    const m = Ambience.intensityMultiplier

    this.direction1 = new THREE.DirectionalLight(0xffffff, 0.7 * m)
    this.direction1.position.set(0, 0, 1)
    this.direction1.lookAt(0, 0, 0)
    this.origin.add(this.direction1)

    this.direction2 = new THREE.DirectionalLight(0xffffff, 0.3 * m)
    this.direction2.position.set(0, 0, -1)
    this.direction2.lookAt(0, 0, 0)
    this.origin.add(this.direction2)

    this.ambience = new THREE.AmbientLight(0xffffff, 0.25 * m)
    this.origin.add(this.ambience)
  }

  animate() {

  }
}
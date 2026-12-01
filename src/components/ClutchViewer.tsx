import { useEffect, useRef, useState } from 'react'
import * as THREE from 'three'
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js'
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { MeshoptDecoder } from 'three/examples/jsm/libs/meshopt_decoder.module.js'
import { Expand, Minimize, Pause, Play, RotateCcw, ZoomIn, ZoomOut } from 'lucide-react'

type ViewerAction = 'reset' | 'zoomIn' | 'zoomOut' | 'left' | 'right' | 'up' | 'down'

export function ClutchViewer() {
  const mountRef = useRef<HTMLDivElement>(null)
  const shellRef = useRef<HTMLDivElement>(null)
  const actionRef = useRef<(action: ViewerAction) => void>(() => {})
  const autoRotateRef = useRef(false)
  const readyRef = useRef(false)
  const [ready, setReady] = useState(false)
  const [error, setError] = useState(false)
  const [progress, setProgress] = useState(0)
  const [autoRotate, setAutoRotate] = useState(false)
  const [fullscreen, setFullscreen] = useState(false)

  useEffect(() => {
    autoRotateRef.current = autoRotate
  }, [autoRotate])

  useEffect(() => {
    readyRef.current = ready
  }, [ready])

  useEffect(() => {
    const onFullscreen = () => setFullscreen(Boolean(document.fullscreenElement))
    document.addEventListener('fullscreenchange', onFullscreen)
    return () => document.removeEventListener('fullscreenchange', onFullscreen)
  }, [])

  useEffect(() => {
    const mount = mountRef.current
    if (!mount) return
    let disposed = false
    let frame = 0
    let visible = true
    let renderer: THREE.WebGLRenderer

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' })
    } catch {
      setError(true)
      return
    }

    THREE.Cache.enabled = true
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, window.innerWidth < 768 ? 1.35 : 1.75))
    renderer.outputColorSpace = THREE.SRGBColorSpace
    renderer.toneMapping = THREE.ACESFilmicToneMapping
    renderer.toneMappingExposure = 1.12
    renderer.domElement.setAttribute('aria-label', 'Interactive 3D Lifting Clutch 5T. Drag to rotate, scroll or pinch to zoom. Use adjacent buttons for keyboard control.')
    renderer.domElement.setAttribute('role', 'img')
    renderer.domElement.tabIndex = 0
    mount.appendChild(renderer.domElement)

    const scene = new THREE.Scene()
    scene.background = new THREE.Color('#f2f1ed')
    const camera = new THREE.PerspectiveCamera(32, 1, 0.01, 1000)
    const controls = new OrbitControls(camera, renderer.domElement)
    controls.enableDamping = true
    controls.dampingFactor = 0.07
    controls.rotateSpeed = 0.65
    controls.zoomSpeed = 0.8
    controls.panSpeed = 0.55
    controls.autoRotateSpeed = 0.75
    controls.minPolarAngle = 0.04
    controls.maxPolarAngle = Math.PI - 0.04

    const pmrem = new THREE.PMREMGenerator(renderer)
    const room = new RoomEnvironment()
    const environment = pmrem.fromScene(room, 0.04)
    scene.environment = environment.texture
    scene.environmentIntensity = 0.9
    room.dispose()
    pmrem.dispose()
    scene.add(new THREE.HemisphereLight(0xffffff, 0x5a554d, 1.3))
    const key = new THREE.DirectionalLight(0xffffff, 3.2)
    key.position.set(4, 7, 6)
    scene.add(key)
    const rim = new THREE.DirectionalLight(0xe8d8c2, 1.8)
    rim.position.set(-5, 2, -4)
    scene.add(rim)

    let initialPosition = new THREE.Vector3(3, 2, 4)
    let initialTarget = new THREE.Vector3()
    let radius = 1

    const perform = (action: ViewerAction) => {
      if (action === 'reset') {
        camera.position.copy(initialPosition)
        controls.target.copy(initialTarget)
        controls.update()
        return
      }
      const offset = camera.position.clone().sub(controls.target)
      if (action === 'zoomIn' || action === 'zoomOut') {
        offset.multiplyScalar(action === 'zoomIn' ? 0.82 : 1.22)
      } else {
        const spherical = new THREE.Spherical().setFromVector3(offset)
        if (action === 'left') spherical.theta -= 0.24
        if (action === 'right') spherical.theta += 0.24
        if (action === 'up') spherical.phi = Math.max(0.08, spherical.phi - 0.2)
        if (action === 'down') spherical.phi = Math.min(Math.PI - 0.08, spherical.phi + 0.2)
        offset.setFromSpherical(spherical)
      }
      camera.position.copy(controls.target).add(offset)
      controls.update()
    }
    actionRef.current = perform

    const keyboard = (event: KeyboardEvent) => {
      const actions: Record<string, ViewerAction> = { ArrowLeft: 'left', ArrowRight: 'right', ArrowUp: 'up', ArrowDown: 'down', '+': 'zoomIn', '=': 'zoomIn', '-': 'zoomOut', '0': 'reset' }
      const action = actions[event.key]
      if (action && readyRef.current) {
        event.preventDefault()
        perform(action)
      }
    }
    renderer.domElement.addEventListener('keydown', keyboard)

    let needsRender = true
    controls.addEventListener('change', () => { needsRender = true })
    const loader = new GLTFLoader()
    loader.setMeshoptDecoder(MeshoptDecoder)
    loader.load('/models/lifting-clutch-5t.glb', (gltf) => {
      if (disposed) return
      const model = gltf.scene
      const bounds = new THREE.Box3().setFromObject(model)
      const center = bounds.getCenter(new THREE.Vector3())
      const size = bounds.getSize(new THREE.Vector3())
      model.position.sub(center)
      scene.add(model)
      radius = Math.max(size.length() / 2, 0.001)
      camera.near = Math.max(radius / 1000, 0.0001)
      camera.far = radius * 100
      camera.updateProjectionMatrix()
      const distance = radius / Math.sin(THREE.MathUtils.degToRad(camera.fov / 2)) * 1.0
      initialPosition = new THREE.Vector3(1.35, 0.78, 1.65).normalize().multiplyScalar(distance)
      initialTarget = new THREE.Vector3(0, 0, 0)
      camera.position.copy(initialPosition)
      controls.target.copy(initialTarget)
      controls.minDistance = radius * 0.45
      controls.maxDistance = distance * 3
      controls.update()
      needsRender = true
      setProgress(100)
      setReady(true)
    }, (event) => {
      if (!disposed && event.total) setProgress(Math.min(99, Math.round((event.loaded / event.total) * 100)))
    }, (loadError) => {
      console.error('Unable to load the supplied clutch model', loadError)
      if (!disposed) setError(true)
    })

    const resize = () => {
      const width = Math.max(mount.clientWidth, 1)
      const height = Math.max(mount.clientHeight, 1)
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      needsRender = true
    }
    const resizeObserver = new ResizeObserver(resize)
    resizeObserver.observe(mount)
    resize()
    const intersectionObserver = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; needsRender = true }, { rootMargin: '100px' })
    intersectionObserver.observe(mount)

    const animate = () => {
      frame = requestAnimationFrame(animate)
      if (!visible || disposed) return
      controls.autoRotate = autoRotateRef.current && readyRef.current
      const changed = controls.update()
      if (changed || needsRender || controls.autoRotate) {
        renderer.render(scene, camera)
        needsRender = false
      }
    }
    animate()

    return () => {
      disposed = true
      cancelAnimationFrame(frame)
      resizeObserver.disconnect()
      intersectionObserver.disconnect()
      renderer.domElement.removeEventListener('keydown', keyboard)
      controls.dispose()
      scene.traverse((object) => {
        if (object instanceof THREE.Mesh) {
          object.geometry.dispose()
          const materials = Array.isArray(object.material) ? object.material : [object.material]
          materials.forEach((material) => material.dispose())
        }
      })
      environment.dispose()
      renderer.dispose()
      renderer.domElement.remove()
    }
  }, [])

  const toggleFullscreen = async () => {
    try {
      if (document.fullscreenElement) await document.exitFullscreen()
      else await shellRef.current?.requestFullscreen()
    } catch {
      setError(false)
    }
  }

  return (
    <div className="viewer-shell" ref={shellRef} aria-label="Lifting Clutch 5T interactive product viewer">
      <div className="viewer-topbar">
        <div className="viewer-product"><strong>Lifting Clutch 5T</strong><span>Reference 38050 · 3–5T group</span></div>
        <div className="viewer-status">{error ? 'Static preview' : ready ? 'Interactive 3D' : 'Loading 3D'}</div>
      </div>
      <div className="viewer-canvas-wrap" ref={mountRef} />
      {!ready && !error && <div className="viewer-poster"><img src="/images/clutch-poster.webp" alt="Red Dragon lifting clutch and spherical head anchor" /></div>}
      {!ready && !error && (
        <div className="viewer-loading" role="status" aria-live="polite">
          Preparing the original clutch model — {progress}%
          <div className="loading-track"><div className="loading-value" style={{ width: `${progress}%` }} /></div>
        </div>
      )}
      {error && (
        <div className="viewer-error">
          <div>
            <img src="/images/clutch-poster.webp" alt="Red Dragon lifting clutch and spherical head anchor" />
            <p>Your browser could not start the 3D viewer. The actual product image is shown instead; full specifications remain available below.</p>
          </div>
        </div>
      )}
      <div className="viewer-controls">
        <p className="viewer-hint">Drag to rotate · Scroll or pinch to zoom · Arrow keys when focused</p>
        <div className="viewer-buttons" aria-label="3D viewer controls">
          <button className="icon-button" type="button" title="Zoom out" aria-label="Zoom out" disabled={!ready} onClick={() => actionRef.current('zoomOut')}><ZoomOut size={17} /></button>
          <button className="icon-button" type="button" title="Zoom in" aria-label="Zoom in" disabled={!ready} onClick={() => actionRef.current('zoomIn')}><ZoomIn size={17} /></button>
          <button className="icon-button" type="button" title="Reset view" aria-label="Reset 3D view" disabled={!ready} onClick={() => actionRef.current('reset')}><RotateCcw size={17} /></button>
          <button className="icon-button" type="button" title={autoRotate ? 'Pause rotation' : 'Auto rotate'} aria-label={autoRotate ? 'Pause automatic rotation' : 'Start automatic rotation'} aria-pressed={autoRotate} disabled={!ready} onClick={() => setAutoRotate((value) => !value)}>{autoRotate ? <Pause size={17} /> : <Play size={17} />}</button>
          <button className="icon-button" type="button" title={fullscreen ? 'Exit fullscreen' : 'Fullscreen'} aria-label={fullscreen ? 'Exit fullscreen viewer' : 'Open fullscreen viewer'} onClick={toggleFullscreen}>{fullscreen ? <Minimize size={17} /> : <Expand size={17} />}</button>
        </div>
      </div>
    </div>
  )
}

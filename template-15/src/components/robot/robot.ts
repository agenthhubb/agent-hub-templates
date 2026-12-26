import {
  CanvasTexture, CapsuleGeometry, Color, DirectionalLight, ExtrudeGeometry, Group, HemisphereLight, LinearMipmapLinearFilter, Mesh, MeshBasicMaterial,
  MeshPhongMaterial, MeshStandardMaterial, PerspectiveCamera, PlaneGeometry, Scene, Shape, SphereGeometry, SRGBColorSpace, WebGLRenderer,
} from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

/**
 * The hero's robot, modelled in code: no model file to download, and its colours follow the theme.
 * It floats, turns its head towards the pointer, opens its eyes when someone comes close and hops when clicked.
 */
export interface Robot {
  resize(width: number, height: number): void
  setColor(primary: string): void
  /** pointer relative to the robot, −1…1 on both axes */
  look(x: number, y: number): void
  /** eyes open while somebody is near; it smiles again a few seconds later */
  attend(): void
  hop(): void
  setRunning(running: boolean): void
  dispose(): void
}

type Eyes = 'happy' | 'open' | 'blink'
const COLS = 72
const ROWS = 46

function roundedRect(w: number, h: number, r: number) {
  const s = new Shape()
  const x = -w / 2
  const y = -h / 2
  s.moveTo(x + r, y)
  s.lineTo(x + w - r, y).absarc(x + w - r, y + r, r, -Math.PI / 2, 0, false)
  s.lineTo(x + w, y + h - r).absarc(x + w - r, y + h - r, r, 0, Math.PI / 2, false)
  s.lineTo(x + r, y + h).absarc(x + r, y + h - r, r, Math.PI / 2, Math.PI, false)
  s.lineTo(x, y + r).absarc(x + r, y + r, r, Math.PI, Math.PI * 1.5, false)
  return s
}

/** Is this LED of the face lit? Coordinates are relative to the centre of one eye. */
function lit(eyes: Eyes, dx: number, dy: number): boolean {
  if (eyes === 'open') return dx * dx + dy * dy * 0.86 < 53
  if (eyes === 'blink') return Math.abs(dy) < 1.2 && Math.abs(dx) < 7.5
  return Math.abs(dx) < 8.6 && Math.abs(dy - Math.abs(dx) * 0.92 + 3.6) < 2.7
}

export function createRobot(canvas: HTMLCanvasElement, options: { color: string; still: boolean }): Robot {
  const renderer = new WebGLRenderer({ canvas, alpha: true, antialias: true, powerPreference: 'low-power' })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.outputColorSpace = SRGBColorSpace

  const scene = new Scene()
  const camera = new PerspectiveCamera(26, 1.5, 0.1, 50)
  camera.position.set(0, 0, 11)

  scene.add(new HemisphereLight('#ffffff', '#9a90c9', 2.35))
  const key = new DirectionalLight('#ffffff', 1.05)
  key.position.set(-2.5, 5, 6)
  const rim = new DirectionalLight('#ffe6fb', 0.7)
  rim.position.set(5, 1.5, 2)
  scene.add(key, rim)

  const shell = new MeshStandardMaterial({ color: '#fbfaff', roughness: 0.55 })
  const tinted = new MeshStandardMaterial({ roughness: 0.42 })
  const glass = new MeshPhongMaterial({ color: '#0a0d14', specular: '#59617a', shininess: 70 })

  const robot = new Group()
  scene.add(robot)

  /* head */
  const head = new Group()
  head.position.y = 0.42
  head.add(new Mesh(new RoundedBoxGeometry(2.7, 2.12, 2.1, 10, 0.54), shell))

  const visorGeometry = new ExtrudeGeometry(roundedRect(1.84, 1.18, 0.38), {
    depth: 0.1, bevelEnabled: true, bevelThickness: 0.09, bevelSize: 0.09, bevelSegments: 8, curveSegments: 24,
  })
  const visor = new Mesh(visorGeometry, glass)
  visor.position.set(0, 0.02, 0.97)
  head.add(visor)

  for (const side of [-1, 1]) {
    const ear = new Mesh(new RoundedBoxGeometry(0.52, 0.98, 0.98, 8, 0.2), tinted)
    ear.position.set(side * 1.36, -0.06, 0.05)
    head.add(ear)
  }

  const stem = new Mesh(new CapsuleGeometry(0.05, 0.22, 6, 16), shell)
  stem.position.y = 1.18
  const bulb = new Mesh(new SphereGeometry(0.13, 32, 32), tinted)
  bulb.position.y = 1.42
  head.add(stem, bulb)
  robot.add(head)

  /* face: an LED matrix drawn on a canvas, plus the two window reflections of the glass */
  const face = document.createElement('canvas')
  const cell = 10
  face.width = COLS * cell
  face.height = ROWS * cell
  const ctx = face.getContext('2d')!
  const faceTexture = new CanvasTexture(face)
  faceTexture.colorSpace = SRGBColorSpace
  faceTexture.minFilter = LinearMipmapLinearFilter
  faceTexture.anisotropy = 8
  const facePlate = new Mesh(new PlaneGeometry(1.96, 1.25), new MeshBasicMaterial({ map: faceTexture, transparent: true }))
  facePlate.position.set(0, 0.02, 1.17)
  head.add(facePlate)

  /* neck and floating hands */
  const neck = new Mesh(new SphereGeometry(0.62, 40, 40), shell)
  neck.scale.set(1, 0.72, 0.9)
  neck.position.set(0, -0.72, 0)
  robot.add(neck)
  const hands = [-1, 1].map((side) => {
    const hand = new Mesh(new SphereGeometry(0.25, 40, 40), shell)
    hand.position.set(side * 1.32, -1.12, 0.35)
    robot.add(hand)
    return hand
  })

  let ledColor = '#b23aa5'
  let eyes: Eyes = 'happy'
  let drawn = ''

  function drawFace() {
    const id = eyes + ledColor
    if (drawn === id) return
    drawn = id
    ctx.clearRect(0, 0, face.width, face.height)
    ctx.fillStyle = ledColor
    for (let y = 0; y < ROWS; y++) {
      for (let x = 0; x < COLS; x++) {
        const dy = y + 0.5 - ROWS / 2 - 1.5
        if (lit(eyes, x + 0.5 - (COLS / 2 - 12.5), dy) || lit(eyes, x + 0.5 - (COLS / 2 + 12.5), dy)) ctx.fillRect(x * cell, y * cell, cell - 0.6, cell - 0.6)
      }
    }
    ctx.lineCap = 'round'
    const shine = ctx.createLinearGradient(0, 20, 0, 330)
    shine.addColorStop(0, 'rgba(255,255,255,.78)')
    shine.addColorStop(1, 'rgba(255,255,255,.12)')
    ctx.strokeStyle = shine
    ctx.lineWidth = 24
    ctx.beginPath()
    ctx.moveTo(38, 300)
    ctx.lineTo(38, 130)
    ctx.quadraticCurveTo(40, 72, 74, 48)
    ctx.stroke()
    ctx.lineWidth = 13
    ctx.beginPath()
    ctx.moveTo(612, 28)
    ctx.quadraticCurveTo(686, 40, 690, 118)
    ctx.lineTo(690, 330)
    ctx.stroke()
    faceTexture.needsUpdate = true
  }

  const target = { x: 0, y: 0 }
  let attentiveUntil = 0
  let nextBlink = 2.5
  let hopStart = -10
  let time = 0
  let last = 0
  let frame = 0

  function render() {
    robot.position.y = options.still ? 0 : Math.sin(time * 1.5) * 0.055
    hands.forEach((hand, i) => {
      hand.position.y = -1.12 + (options.still ? 0 : Math.sin(time * 1.5 - 0.9 - i * 0.7) * 0.07)
    })

    const hop = Math.min(1, (time - hopStart) / 0.9)
    if (hop < 1) {
      robot.position.y += Math.sin(hop * Math.PI) * 0.34
      head.rotation.z = Math.sin(hop * Math.PI * 4) * 0.09 * (1 - hop)
      hands.forEach((hand) => (hand.position.y += Math.sin(hop * Math.PI) * 0.75))
    } else head.rotation.z = 0

    const awake = time < attentiveUntil && hop >= 1
    if (awake && time > nextBlink + 0.13) nextBlink = time + 2.2 + Math.random() * 2.5
    eyes = !awake ? 'happy' : time > nextBlink ? 'blink' : 'open'
    drawFace()
    renderer.render(scene, camera)
  }

  function loop(now: number) {
    const delta = Math.min(0.05, (now - last) / 1000)
    last = now
    time += delta
    const ease = 1 - Math.exp(-delta * 6)
    head.rotation.y += (target.x * 0.62 - head.rotation.y) * ease
    head.rotation.x += (target.y * 0.42 - head.rotation.x) * ease
    neck.rotation.y = head.rotation.y * 0.4
    render()
    frame = requestAnimationFrame(loop)
  }

  const api: Robot = {
    resize(width, height) {
      if (!width || !height) return
      renderer.setSize(width, height, false)
      camera.aspect = width / height
      camera.updateProjectionMatrix()
      render()
    },
    setColor(primary) {
      const base = new Color(primary)
      tinted.color.copy(base).lerp(new Color('#ff6be6').lerp(base, 0.45), 0.36)
      const hsl = { h: 0, s: 0, l: 0 }
      base.getHSL(hsl, SRGBColorSpace)
      ledColor = `#${new Color().setHSL(hsl.h, Math.max(0.5, hsl.s * 0.88), Math.max(0.47, hsl.l), SRGBColorSpace).getHexString()}`
      render()
    },
    look(x, y) {
      target.x = x
      target.y = y
    },
    attend() {
      if (time > attentiveUntil) nextBlink = time + 1.6
      attentiveUntil = time + 4
    },
    hop() {
      if (time - hopStart > 0.9) hopStart = time
    },
    setRunning(running) {
      cancelAnimationFrame(frame)
      if (!running || options.still) return render()
      last = performance.now()
      frame = requestAnimationFrame(loop)
    },
    dispose() {
      cancelAnimationFrame(frame)
      scene.traverse((node) => {
        if (node instanceof Mesh) node.geometry.dispose()
      })
      for (const material of [shell, tinted, glass, facePlate.material]) material.dispose()
      faceTexture.dispose()
      renderer.dispose()
    },
  }
  api.setColor(options.color)
  return api
}

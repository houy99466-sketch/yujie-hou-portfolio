import * as T from 'three'
import { RoundedBoxGeometry } from 'three/examples/jsm/geometries/RoundedBoxGeometry.js'

// Original illustrative arm. The shoulder and elbow solve a planar reach in
// the rotating base frame. Wrist pitch keeps the gripper vertical.
export function mountArm(canvas, progress) {
  const renderer = new T.WebGLRenderer({
    canvas,
    alpha: true,
    antialias: true,
    preserveDrawingBuffer: true,
  })
  const scene = new T.Scene(),
    cam = new T.OrthographicCamera(-4, 4, 3.65, -3.65, 0.1, 100)
  cam.position.set(-4, 5.55, 15)
  cam.lookAt(0, 2.95, 0)
  const group = (parent, x = 0, y = 0, z = 0) => {
    const g = new T.Group()
    parent.add(g)
    g.position.set(x, y, z)
    return g
  }
  const material = (c, m = 0.42, r = 0.32) =>
    new T.MeshStandardMaterial({ color: c, metalness: m, roughness: r })
  const ceramic = material(0xe3edf9, 0.29),
    metal = material(0x8194ab, 0.78),
    black = material(0x192536),
    blue = material(0x1557ce)
  const glow = new T.MeshBasicMaterial({ color: 0x63dcff }),
    pi = Math.PI
  const mesh = (p, geo, mat, x = 0, y = 0, z = 0) => {
    const o = new T.Mesh(geo, mat)
    o.position.set(x, y, z)
    p.add(o)
    return o
  }
  const cyl = (p, m, r, h, y, top = r) => mesh(p, new T.CylinderGeometry(top, r, h, 56), m, 0, y)
  const box = (p, m, w, h, d, x, y, z, rad = 0.04) =>
    mesh(p, new RoundedBoxGeometry(w, h, d, 3, rad), m, x, y, z)
  const ring = (p, m, r, y, t = 0.008) => {
    const a = mesh(p, new T.TorusGeometry(r, t, 8, 96), m, 0, y)
    a.rotation.x = pi / 2
  }
  const cable = (p, pts, m, t) =>
    mesh(
      p,
      new T.TubeGeometry(new T.CatmullRomCurve3(pts.map((a) => new T.Vector3(...a))), 40, t, 10, false),
      m,
    )
  scene.add(new T.HemisphereLight(0xe3f1ff, 0x526690, 1.6))
  for (const [x, y, z, i, c] of [
    [-6, 7, 3, 3, 0xfff9ed],
    [3, 3, -5, 5, 0x5895ff],
    [4, 1, 2, 1, 0x99bcff],
  ]) {
    const l = new T.DirectionalLight(c, i)
    l.position.set(x, y, z)
    scene.add(l)
  }
  const root = group(scene, 1.28, 0, 0)
  cyl(root, black, 1, 0.16, 0.08)
  cyl(root, metal, 0.97, 0.06, 0.19)
  cyl(root, ceramic, 0.89, 0.47, 0.45, 0.69)
  cyl(root, black, 0.69, 0.2, 0.78)
  ring(root, glow, 0.697, 0.8, 0.017)
  cyl(root, ceramic, 0.68, 0.79, 1.27, 0.58)
  for (let i = 0; i < 10; i++) {
    const bolt = cyl(root, black, 0.049, 0.055, 0.23)
    bolt.position.x = 0.927 * Math.sin((i * pi) / 5)
    bolt.position.z = 0.927 * Math.cos((i * pi) / 5)
  }
  const joint = (p, r) => {
    const axis = group(p)
    axis.rotation.x = pi / 2
    cyl(axis, ceramic, r, r * 1.64, 0)
    for (const side of [-1, 1]) {
      const disk = group(axis)
      disk.rotation.x = side === 1 ? 0 : pi
      cyl(disk, black, 0.88 * r, 0.12 * r, 0.84 * r)
      cyl(disk, metal, 0.8 * r, 0.09 * r, 0.93 * r)
      cyl(disk, black, 0.7 * r, 0.08 * r, r)
      cyl(disk, blue, 0.48 * r, 0.09 * r, 1.05 * r)
      ring(disk, glow, 0.45 * r, 1.1 * r, 0.012)
      cyl(disk, black, 0.32 * r, 0.1 * r, 1.07 * r)
      for (let i = 0; i < 8; i++) {
        const bolt = cyl(disk, metal, r * 0.047, r * 0.045, 1.05 * r)
        bolt.position.x = 0.59 * r * Math.cos((i * pi) / 4)
        bolt.position.z = 0.59 * r * Math.sin((i * pi) / 4)
      }
    }
  }
  const link = (p, len, w) => {
    box(p, ceramic, w, len, w * 0.84, 0, len / 2, 0, w * 0.28)
    box(p, metal, w * 0.55, len - 1.14, 0.05, 0, len * 0.51, w * 0.41, 0.02)
    box(p, black, w * 0.46, len - 1.23, 0.048, 0, len * 0.51, w * 0.444, 0.02)
    for (let i = 0; i < 5; i++)
      box(p, metal, w * 0.3, 0.032, 0.02, 0, len * 0.42 + 0.075 * i, w * 0.48, 0.01)
    for (const y of [0.28, len - 0.32]) box(p, black, w + 0.013, 0.075, w * 0.84 + 0.018, 0, y, 0, 0.034)
    cable(
      p,
      [
        [0, 0.2, -0.2],
        [w * 0.58, 0.32, -0.3],
        [w * 0.59, len - 0.28, -0.25],
        [0, len, -0.24],
      ],
      black,
      0.055,
    )
  }
  const a = group(root, 0, 1.57),
    b = group(a, 0, 2.72),
    wrist = group(b, 0, 2.48)
  link(a, 2.72, 0.8)
  link(b, 2.48, 0.62)
  joint(a, 0.61)
  joint(b, 0.51)
  joint(wrist, 0.35)
  cyl(wrist, black, 0.264, 0.22, -0.35)
  cyl(wrist, metal, 0.24, 0.16, -0.51)
  ring(wrist, glow, 0.244, -0.54)
  box(wrist, black, 0.95, 0.28, 0.44, 0, -0.705, 0)
  const fingers = [-1, 1].map((s) => {
    const f = group(wrist)
    box(f, metal, 0.145, 0.55, 0.25, 0, -1.04, 0)
    box(f, black, 0.175, 0.31, 0.29, -s * 0.033, -1.33, 0)
    box(f, ceramic, 0.09, 0.29, 0.19, 0, -0.99, 0.06)
    return f
  })
  const cube = box(scene, blue, 0.5, 0.5, 0.5, -2.05, 0.27, 0, 0.04)
  cube.add(
    new T.LineSegments(
      new T.EdgesGeometry(new T.BoxGeometry(0.5, 0.5, 0.5)),
      new T.LineBasicMaterial({ color: 0x73deff }),
    ),
  )
  const guide = new T.MeshBasicMaterial({ color: 0x539afa, transparent: true, opacity: 0.36 })
  for (const r of [1.22, 1.32, 1.92]) ring(root, guide, r, 0)
  const target = group(scene, -2.05, 0, 0)
  ring(target, glow, 0.62, 0.008, 0.009)
  ring(target, guide, 0.85, 0)
  const grid = new T.GridHelper(10, 25, 0x3a7bbb, 0x4078ad)
  grid.material.transparent = true
  grid.material.opacity = 0.19
  scene.add(grid)
  const path = (t) => new T.Vector3(-2.05 + 1.37 * (1 - t) ** 2, 1.68 + 2.13 * (1 - t), 0.65 * (1 - t))
  const pts = Array.from({ length: 81 }, (_, i) => path(i / 80).add(new T.Vector3(0, -1.45, 0)))
  scene.add(new T.Line(new T.BufferGeometry().setFromPoints(pts), glow))
  pts.forEach((p, i) => {
    if (i % 10 === 0) mesh(scene, new T.SphereGeometry(0.037), glow, p.x, p.y, p.z)
  })
  const draw = () => {
    const p = progress(),
      t = Math.min(1, p / 0.72),
      lift = Math.max(0, (p - 0.82) / 0.18)
    const dest = path(t)
    dest.y += lift * 0.83
    const dx = dest.x - root.position.x,
      x = -Math.hypot(dx, dest.z),
      y = dest.y - a.position.y
    root.rotation.y = Math.atan2(dest.z, -dx)
    const elbow = Math.acos(
      T.MathUtils.clamp((x * x + y * y - 2.72 ** 2 - 2.48 ** 2) / (2 * 2.72 * 2.48), -1, 1),
    )
    const shoulder =
      Math.atan2(-x, y) - Math.atan2(2.48 * Math.sin(elbow), 2.72 + 2.48 * Math.cos(elbow))
    a.rotation.z = shoulder
    b.rotation.z = elbow
    wrist.rotation.z = -elbow - shoulder
    fingers.forEach((f, i) => {
      f.position.x = (i ? 1 : -1) * (0.49 - 0.12 * T.MathUtils.clamp((p - 0.72) / 0.1, 0, 1))
    })
    cube.position.y = 0.27 + lift * 0.83
    renderer.render(scene, cam)
  }
  const size = () => {
    const w = canvas.clientWidth,
      h = canvas.clientHeight
    if (!w || !h) return
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.8))
    renderer.setSize(w, h, false)
    cam.top = Math.max(3.42, (3.93 * h) / w)
    cam.bottom = -cam.top
    cam.right = (cam.top * w) / h
    cam.left = -cam.right
    cam.updateProjectionMatrix()
    draw()
  }
  const ro = new ResizeObserver(size)
  ro.observe(canvas)
  size()
  return {
    draw,
    dispose() {
      ro.disconnect()
      scene.traverse((o) => {
        o.geometry?.dispose()
        o.material?.dispose()
      })
      renderer.dispose()
    },
  }
}

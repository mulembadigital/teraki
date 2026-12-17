<script setup lang="ts">
const wrap = ref<HTMLElement | null>(null)
const reduced = usePrefersReducedMotion()
let dispose: (() => void) | null = null

onMounted(async () => {
  if (reduced.value || !wrap.value) return
  try {
    const THREE = await import('three')
    const el = wrap.value

  const scene = new THREE.Scene()
  const camera = new THREE.PerspectiveCamera(45, 1, 0.1, 100)
  camera.position.set(0, 0, 9)

  const renderer = new THREE.WebGLRenderer({ alpha: true, antialias: true })
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2))
  renderer.domElement.style.width = '100%'
  renderer.domElement.style.height = '100%'
  renderer.domElement.style.display = 'block'
  el.appendChild(renderer.domElement)

  const gold = new THREE.Color('#c6a046')
  const group = new THREE.Group()
  scene.add(group)

  const diamondGeo = new THREE.OctahedronGeometry(2.1, 0)
  const wire = new THREE.LineSegments(
    new THREE.EdgesGeometry(diamondGeo),
    new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.9 }),
  )
  group.add(wire)

  const shellGeo = new THREE.OctahedronGeometry(3.15, 0)
  const shell = new THREE.LineSegments(
    new THREE.EdgesGeometry(shellGeo),
    new THREE.LineBasicMaterial({ color: gold, transparent: true, opacity: 0.22 }),
  )
  group.add(shell)

  const count = 420
  const positions = new Float32Array(count * 3)
  for (let i = 0; i < count; i++) {
    positions[i * 3] = (Math.random() - 0.5) * 18
    positions[i * 3 + 1] = (Math.random() - 0.5) * 11
    positions[i * 3 + 2] = (Math.random() - 0.5) * 9
  }
  const pointsGeo = new THREE.BufferGeometry()
  pointsGeo.setAttribute('position', new THREE.BufferAttribute(positions, 3))
  const points = new THREE.Points(
    pointsGeo,
    new THREE.PointsMaterial({ color: gold, size: 0.035, transparent: true, opacity: 0.5, sizeAttenuation: true }),
  )
  scene.add(points)

  const pointer = { x: 0, y: 0 }
  const onPointer = (e: PointerEvent) => {
    pointer.x = (e.clientX / window.innerWidth) * 2 - 1
    pointer.y = (e.clientY / window.innerHeight) * 2 - 1
  }
  window.addEventListener('pointermove', onPointer, { passive: true })

  const resize = () => {
    const w = el.clientWidth || 1
    const h = el.clientHeight || 1
    renderer.setSize(w, h)
    camera.aspect = w / h
    camera.updateProjectionMatrix()
    group.position.x = w > 1024 ? 3.1 : w > 640 ? 1.6 : 0.4
  }
  resize()
  const ro = new ResizeObserver(resize)
  ro.observe(el)

  let visible = true
  const io = new IntersectionObserver(([entry]) => (visible = !!entry?.isIntersecting), { threshold: 0 })
  io.observe(el)

  const timer = new THREE.Timer()
  let raf = 0
  const tick = () => {
    raf = requestAnimationFrame(tick)
    timer.update()
    if (!visible) return
    const t = timer.getElapsed()
    group.rotation.y = t * 0.18 + pointer.x * 0.35
    group.rotation.x = Math.sin(t * 0.12) * 0.22 + pointer.y * 0.22
    group.position.y = Math.sin(t * 0.3) * 0.25
    shell.rotation.z = t * 0.1
    points.rotation.y = t * 0.02
    renderer.render(scene, camera)
  }
  tick()

  dispose = () => {
    cancelAnimationFrame(raf)
    ro.disconnect()
    io.disconnect()
    window.removeEventListener('pointermove', onPointer)
    diamondGeo.dispose()
    shellGeo.dispose()
    pointsGeo.dispose()
    wire.geometry.dispose()
    ;(wire.material as InstanceType<typeof THREE.Material>).dispose()
    ;(shell.material as InstanceType<typeof THREE.Material>).dispose()
    ;(points.material as InstanceType<typeof THREE.Material>).dispose()
    renderer.dispose()
    renderer.domElement.remove()
  }
  } catch (e) {
    console.warn('[DiamondScene] não foi possível iniciar a cena 3D:', e)
  }
})

onBeforeUnmount(() => {
  dispose?.()
  dispose = null
})
</script>

<template>
  <div ref="wrap" class="pointer-events-none absolute inset-0 opacity-80" aria-hidden="true" />
</template>

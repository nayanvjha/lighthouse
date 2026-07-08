import { useMemo, useRef } from 'react'
import { Canvas, useFrame, useThree } from '@react-three/fiber'
import { EffectComposer, Bloom } from '@react-three/postprocessing'
import * as THREE from 'three'

const PALETTE = ['#7c8bff', '#5ee9c9', '#8b5cf6'].map((c) => new THREE.Color(c))

interface MeshData {
  positions: Float32Array
  colors: Float32Array
  linePositions: Float32Array
  lineColors: Float32Array
}

function buildGraph(nodeCount: number): MeshData {
  const nodes: THREE.Vector3[] = []
  const nodeColors: THREE.Color[] = []
  const spread = 9

  for (let i = 0; i < nodeCount; i++) {
    nodes.push(
      new THREE.Vector3(
        (Math.random() - 0.5) * spread * 1.8,
        (Math.random() - 0.5) * spread,
        (Math.random() - 0.5) * spread * 0.8,
      ),
    )
    nodeColors.push(PALETTE[i % PALETTE.length].clone())
  }

  const positions = new Float32Array(nodeCount * 3)
  const colors = new Float32Array(nodeCount * 3)
  nodes.forEach((n, i) => {
    positions.set([n.x, n.y, n.z], i * 3)
    colors.set([nodeColors[i].r, nodeColors[i].g, nodeColors[i].b], i * 3)
  })

  // Connect nearby nodes, capped per node for a clean lattice
  const linePos: number[] = []
  const lineCol: number[] = []
  const threshold = 3.4
  const maxPerNode = 3
  for (let i = 0; i < nodeCount; i++) {
    let made = 0
    for (let j = i + 1; j < nodeCount && made < maxPerNode; j++) {
      if (nodes[i].distanceTo(nodes[j]) < threshold) {
        linePos.push(nodes[i].x, nodes[i].y, nodes[i].z, nodes[j].x, nodes[j].y, nodes[j].z)
        const c = nodeColors[i]
        lineCol.push(c.r, c.g, c.b, c.r, c.g, c.b)
        made++
      }
    }
  }

  return {
    positions,
    colors,
    linePositions: new Float32Array(linePos),
    lineColors: new Float32Array(lineCol),
  }
}

function circleTexture(): THREE.Texture {
  const size = 64
  const canvas = document.createElement('canvas')
  canvas.width = canvas.height = size
  const ctx = canvas.getContext('2d')!
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2)
  g.addColorStop(0, 'rgba(255,255,255,1)')
  g.addColorStop(0.35, 'rgba(255,255,255,0.85)')
  g.addColorStop(1, 'rgba(255,255,255,0)')
  ctx.fillStyle = g
  ctx.fillRect(0, 0, size, size)
  const tex = new THREE.CanvasTexture(canvas)
  tex.needsUpdate = true
  return tex
}

function Graph({ nodeCount }: { nodeCount: number }) {
  const group = useRef<THREE.Group>(null)
  const { pointer } = useThree()
  const data = useMemo(() => buildGraph(nodeCount), [nodeCount])
  const sprite = useMemo(() => circleTexture(), [])

  useFrame((_, delta) => {
    if (!group.current) return
    group.current.rotation.y += delta * 0.045
    // ease toward pointer for parallax depth
    const targetX = pointer.y * 0.18
    const targetY = pointer.x * 0.28
    group.current.rotation.x += (targetX - group.current.rotation.x) * 0.04
    group.current.position.x += (pointer.x * 0.6 - group.current.position.x) * 0.03
    group.current.position.y += (pointer.y * 0.4 - group.current.position.y) * 0.03
    group.current.rotation.z = targetY * 0.1
  })

  return (
    <group ref={group}>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[data.linePositions, 3]}
          />
          <bufferAttribute attach="attributes-color" args={[data.lineColors, 3]} />
        </bufferGeometry>
        <lineBasicMaterial
          vertexColors
          transparent
          opacity={0.16}
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </lineSegments>
      <points>
        <bufferGeometry>
          <bufferAttribute attach="attributes-position" args={[data.positions, 3]} />
          <bufferAttribute attach="attributes-color" args={[data.colors, 3]} />
        </bufferGeometry>
        <pointsMaterial
          size={0.42}
          map={sprite}
          vertexColors
          transparent
          opacity={0.95}
          sizeAttenuation
          blending={THREE.AdditiveBlending}
          depthWrite={false}
        />
      </points>
    </group>
  )
}

export function IntelligenceMesh({ nodeCount = 90 }: { nodeCount?: number }) {
  return (
    <Canvas
      camera={{ position: [0, 0, 15], fov: 55 }}
      gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
      dpr={[1, 1.75]}
      style={{ pointerEvents: 'none' }}
    >
      <Graph nodeCount={nodeCount} />
      <EffectComposer>
        <Bloom
          intensity={1.15}
          luminanceThreshold={0.15}
          luminanceSmoothing={0.4}
          mipmapBlur
          radius={0.7}
        />
      </EffectComposer>
    </Canvas>
  )
}
